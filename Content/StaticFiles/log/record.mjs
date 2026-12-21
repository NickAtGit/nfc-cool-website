// Reads a Tag Log link (https://nfc.cool/log/#<base64url CBOR>) into a record, and answers the questions
// the page asks of one: when is it next due, what is its status. The wire format and every rule here are
// pinned by Scripts/log/tests/vectors.json, which the iOS engine produced. Whatever the input, the only
// thing parseLogURL throws is a LogError.

import { CBORError, decodeCBOR } from './cbor.mjs';

export class LogError extends Error {
  // code: notATagLogURL | badBase64 | badCBOR | unsupportedVersion | missingField
  constructor(code) {
    super(code);
    this.name = 'LogError';
    this.code = code;
  }
}

const MAX_BYTE = 255;
const MAX_U32 = 2 ** 32 - 1;
const EPOCH_MS = Date.UTC(2020, 0, 1);
const DAY_MS = 86400000;
const DUE_SOON_DAYS = 14;

const bad = () => new LogError('badCBOR');

export function bytesFromBase64url(s) {
  if (!/^[A-Za-z0-9_-]*$/.test(s) || s.length % 4 === 1) throw new LogError('badBase64');
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const out = new Uint8Array(Math.floor((s.length * 3) / 4));
  let acc = 0;
  let bits = 0;
  let o = 0;
  for (const ch of s) {
    acc = (acc << 6) | alphabet.indexOf(ch);
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out[o++] = (acc >> bits) & 0xff;
      acc &= (1 << bits) - 1; // unused trailing bits are not checked
    }
  }
  return out;
}

// Typed readers. Each throws badCBOR for the wrong type, so a malformed array never reaches a TypeError.
const isUint = (v, max = Infinity) => typeof v === 'number' && Number.isSafeInteger(v) && v >= 0 && v <= max;
const uint = (v, max = MAX_U32) => {
  if (!isUint(v, max)) throw bad();
  return v;
};
const text = (v) => {
  if (typeof v !== 'string') throw bad();
  return v;
};
const bytes = (v) => {
  if (!(v instanceof Uint8Array)) throw bad();
  return v;
};
const array = (v) => {
  if (!Array.isArray(v)) throw bad();
  return v;
};
const optional = (map, key, read) => (map.has(key) ? read(map.get(key)) : null);

// Fields are read in the order the Swift reference reads them, so a record with several defects gives
// the same error code on both sides: a missing or mistyped name, then type, then the optional keys.
function parseItem(v) {
  if (!(v instanceof Map)) throw bad();
  const required = (key, read) => {
    if (!v.has(key)) throw new LogError('missingField');
    return read(v.get(key));
  };
  const name = required(1, text);
  const type = required(2, (x) => uint(x, MAX_BYTE));
  return {
    name,
    type,
    serial: optional(v, 3, text),
    company: optional(v, 4, text),
    intervalMonths: optional(v, 5, (x) => uint(x, MAX_BYTE)),
    makeModel: optional(v, 6, text),
    // An unknown unit (written by a newer app) is kept as its raw number (a byte, like the app's own);
    // the page shows no unit for it.
    readingUnit: optional(v, 7, (x) => uint(x, MAX_BYTE)),
  };
}

function parseEntry(v, template) {
  const e = array(v);
  const arity = template === 'service' ? [4, 5] : [3, 4];
  if (!arity.includes(e.length)) throw bad();
  const entry = {
    day: uint(e[0]),
    by: text(e[1]),
    outcome: uint(e[2], MAX_BYTE),
    reading: null,
    note: null,
  };
  if (template === 'service') {
    entry.reading = e[3] === null ? null : uint(e[3]);
    if (e.length === 5) entry.note = text(e[4]);
  } else if (e.length === 4) {
    entry.note = text(e[3]);
  }
  return entry;
}

function parseSummary(v) {
  if (v === null) return null;
  const s = array(v);
  if (s.length !== 4) throw bad();
  return {
    from: uint(s[0]),
    to: uint(s[1]),
    count: uint(s[2]),
    outcomeCounts: array(s[3]).map((n) => uint(n)),
  };
}

function parseBody(bodyBytes, signature) {
  const body = array(decodeCBOR(bodyBytes));
  if (body.length !== 5) throw bad();
  const templateNumber = uint(body[0], MAX_BYTE);
  if (templateNumber !== 1 && templateNumber !== 2) throw bad();
  const template = templateNumber === 1 ? 'inspection' : 'service';
  // Flags are read uncapped, like Swift (a value above 2^53 loses precision here and is badCBOR instead).
  const flags = uint(body[1], Number.MAX_SAFE_INTEGER);
  const entries = array(body[3]).map((e) => parseEntry(e, template));
  const summary = parseSummary(body[4]);
  const item = parseItem(body[2]); // last, as in the Swift reader
  return {
    template,
    private: (flags % 2) === 1,
    fullPolicy: Math.floor(flags / 2) % 2 === 1 ? 'drop' : 'rollUp',
    item,
    entries,
    summary,
    signature,
  };
}

function parseSignature(v) {
  if (v === null) return null;
  const s = array(v);
  if (s.length !== 3) throw bad();
  // The sizes (33, 64) and the name length (24 bytes) are checked when verifying, not here.
  return { signerName: text(s[0]), publicKey: bytes(s[1]), signature: bytes(s[2]) };
}

// The tag bytes: [1, body bstr, signature|null]. Version is read before the arity is checked.
function parseTag(tagBytes) {
  const tag = decodeCBOR(tagBytes);
  if (!Array.isArray(tag) || tag.length === 0) throw bad();
  if (!isUint(tag[0])) throw bad();
  if (tag[0] !== 1) throw new LogError('unsupportedVersion');
  if (tag.length !== 3) throw bad();
  const bodyBytes = bytes(tag[1]);
  const signature = parseSignature(tag[2]);
  return { bodyBytes, record: parseBody(bodyBytes, signature) };
}

// Swift's URLComponents hands back the path and fragment percent-decoded, so the link is read the same
// way. One malformed escape (a % not followed by two hex digits) leaves the whole text as written, and
// escapes that do not decode to UTF-8 give null (Swift has no fragment then).
function percentDecode(s) {
  if (!s.includes('%') || /%(?![0-9A-Fa-f]{2})/.test(s)) return s;
  try {
    return decodeURIComponent(s);
  } catch {
    return null;
  }
}

function linkParts(href) {
  let url;
  try {
    url = new URL(href);
  } catch {
    throw new LogError('notATagLogURL');
  }
  const path = percentDecode(url.pathname);
  if (url.protocol !== 'https:' || url.hostname.toLowerCase() !== 'nfc.cool') throw new LogError('notATagLogURL');
  if (path === null || (path !== '/log' && path !== '/log/')) throw new LogError('notATagLogURL');
  const fragment = percentDecode(url.hash.slice(1));
  if (fragment === null || fragment === '') throw new LogError('notATagLogURL');
  // On an NTAG 424 DNA the query carries the SUN (picc_data, cmac). It is ignored apart from this flag.
  return { fragment, sun: url.searchParams.has('picc_data') };
}

export function parseLogURL(href) {
  const { fragment, sun } = linkParts(String(href));
  const tagBytes = bytesFromBase64url(fragment);
  try {
    const { record, bodyBytes } = parseTag(tagBytes);
    return { record, bodyBytes, sun };
  } catch (e) {
    if (e instanceof CBORError) throw bad();
    throw e;
  }
}

// ---- Days, due dates, status ----

// A day is a number of days since 2020-01-01, a calendar date (not an instant). Date is UTC midnight.
export function dayToDate(day) {
  return new Date(EPOCH_MS + day * DAY_MS);
}

export function dateToDay(date) {
  return Math.floor((date.getTime() - EPOCH_MS) / DAY_MS);
}

// The day a Date falls on in the visitor's own calendar (what "today" means for overdue).
export function todayDay(now = new Date()) {
  return Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - EPOCH_MS) / DAY_MS);
}

// False for the few days past the year 275000 that a JS Date cannot hold; the page shows such a date as unknown.
export function isDisplayableDay(day) {
  return Number.isFinite(dayToDate(day).getTime());
}

function lastDay(record) {
  const last = record.entries[record.entries.length - 1];
  if (last) return last.day;
  return record.summary ? record.summary.to : null;
}

// The last entry's day (or the summary's end) plus the item's interval in UTC calendar months, a month
// end clamping (January 31 plus one month is the last day of February). null without an interval.
export function nextDue(record) {
  const months = record.item.intervalMonths;
  const from = lastDay(record);
  if (months === null || from === null) return null;
  const start = dayToDate(from);
  if (!Number.isFinite(start.getTime())) return null;
  const index = start.getUTCFullYear() * 12 + start.getUTCMonth() + months;
  const year = Math.floor(index / 12);
  const month = index % 12;
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const due = Date.UTC(year, month, Math.min(start.getUTCDate(), daysInMonth));
  if (!Number.isFinite(due)) return null;
  return Math.floor((due - EPOCH_MS) / DAY_MS);
}

export function status(record, today) {
  const last = record.entries[record.entries.length - 1];
  if (record.template === 'inspection' && last && last.outcome === 2) return 'outOfService';
  if (!last && !record.summary) return 'empty';
  const due = nextDue(record);
  if (due === null) return 'ok';
  if (today > due) return 'overdue';
  if (due - today <= DUE_SOON_DAYS) return 'dueSoon';
  return 'ok';
}
