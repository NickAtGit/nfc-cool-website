/* NDEF arithmetic for the free tools under /tools/: build the exact bytes a
   phone writes, say which chips they fit on, and take raw tag bytes apart
   again. Pure functions only (no DOM), so Scripts/tools/tests can pin them.

   The chip figures and the envelope rules are the ones in the Ultimate NFC
   Tag Guide ("What fits where"); the tests check that table row by row, so
   the tool and the guide can never disagree. */

const enc = new TextEncoder();

// --- URI prefixes (NFC Forum URI RTD) -------------------------------------
export const URI_PREFIXES = [
  '', 'http://www.', 'https://www.', 'http://', 'https://', 'tel:', 'mailto:',
  'ftp://anonymous:anonymous@', 'ftp://ftp.', 'ftps://', 'sftp://', 'smb://',
  'nfs://', 'ftp://', 'dav://', 'news:', 'telnet://', 'imap:', 'rtsp://',
  'urn:', 'pop:', 'sip:', 'sips:', 'tftp:', 'btspp://', 'btl2cap://',
  'btgoep://', 'tcpobex://', 'irdaobex://', 'file://', 'urn:epc:id:',
  'urn:epc:tag:', 'urn:epc:pat:', 'urn:epc:raw:', 'urn:epc:', 'urn:nfc:',
];

/** The longest prefix code that starts `uri`, and the rest of it. */
export function uriPrefix(uri) {
  let best = 0;
  for (let code = 1; code < URI_PREFIXES.length; code++) {
    const p = URI_PREFIXES[code];
    if (uri.toLowerCase().startsWith(p) && p.length > URI_PREFIXES[best].length) best = code;
  }
  return { code: best, rest: uri.slice(URI_PREFIXES[best].length) };
}

// --- Chips ------------------------------------------------------------------
// area: bytes the capability container declares for NDEF (or the NDEF file).
// lockTlv: bytes a factory Lock Control TLV already takes (NTAG212 / NTAG213).
// framing: 'tlv' for Type 2 and Type 5 (03, length, message, FE),
//          'nlen' for Type 4 (a two-byte length, then the message).
export const CHIPS = [
  { id: 'ntag210', name: 'NTAG210 / Ultralight EV1 48 B', area: 48, lockTlv: 0, framing: 'tlv', iphone: true },
  { id: 'ntag212', name: 'NTAG212', area: 128, lockTlv: 5, framing: 'tlv', iphone: true },
  { id: 'ul-ev1-128', name: 'Ultralight EV1 128 B', area: 128, lockTlv: 0, framing: 'tlv', iphone: true },
  { id: 'slix', name: 'ICODE SLIX', area: 108, lockTlv: 0, framing: 'tlv', iphone: true },
  { id: 'ntag213', name: 'NTAG213', area: 144, lockTlv: 5, framing: 'tlv', iphone: true, popular: true },
  { id: 'ntag424', name: 'NTAG 424 DNA', area: 256, lockTlv: 0, framing: 'nlen', iphone: true },
  { id: 'slix2', name: 'ICODE SLIX2', area: 312, lockTlv: 0, framing: 'tlv', iphone: true },
  { id: 'ntag215', name: 'NTAG215', area: 496, lockTlv: 0, framing: 'tlv', iphone: true, popular: true },
  { id: 'ntag216', name: 'NTAG216', area: 872, lockTlv: 0, framing: 'tlv', iphone: true, popular: true },
  { id: 'desfire-2k', name: 'DESFire EV3 2K', area: 2048, lockTlv: 0, framing: 'nlen', iphone: true },
];

/** Bytes the envelope adds around a message of `len` bytes on this chip. */
export function envelopeBytes(chip, len) {
  if (chip.framing === 'nlen') return 2;
  return chip.lockTlv + (len < 255 ? 2 : 4) + 1; // 03 + length (1 or 3 bytes) + FE
}

/** The largest NDEF message that fits on the chip. */
export function maxMessage(chip) {
  // Try the long length form first: a message that needs it is 255 bytes or more.
  const long = chip.area - envelopeBytes(chip, 255);
  if (long >= 255) return long;
  return Math.min(254, chip.area - envelopeBytes(chip, 0));
}

/** How a message of `len` bytes sits on every chip, smallest chip first. */
export function fitReport(len) {
  return CHIPS.map((chip) => {
    const need = len + envelopeBytes(chip, len);
    return { chip, need, area: chip.area, free: chip.area - need, fits: need <= chip.area };
  });
}

/**
 * The tag to buy for a message: the smallest of the common shop tags
 * (NTAG213, 215, 216) that holds it, else the smallest chip of all that does.
 * Never a security chip like the NTAG 424 DNA just because it is a few bytes
 * bigger: that is a different product at several times the price.
 */
export function recommend(len) {
  const fits = fitReport(len).filter((r) => r.fits).sort((a, b) => a.area - b.area);
  return fits.find((r) => r.chip.popular) || fits[0] || null;
}

/** Characters that fit after `https://` in a single URL record on this chip. */
export function maxUrlChars(chip) {
  const msg = maxMessage(chip);
  // header: flags, type length, payload length (1 or 4), type "U"; then the prefix byte
  const short = msg - 4 - 1;
  if (short + 1 < 256) return short;
  return msg - 7 - 1;
}

// --- Encoding ---------------------------------------------------------------
function concat(parts) {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let off = 0;
  for (const p of parts) { out.set(p, off); off += p.length; }
  return out;
}

/** One NDEF record as bytes. `tnf` 1 well-known, 2 MIME, 4 external. */
export function encodeRecord({ tnf, type, payload, id = new Uint8Array(0) }, { mb = true, me = true } = {}) {
  const typeBytes = typeof type === 'string' ? enc.encode(type) : type;
  const sr = payload.length < 256;
  const il = id.length > 0;
  const flags = (mb ? 0x80 : 0) | (me ? 0x40 : 0) | (sr ? 0x10 : 0) | (il ? 0x08 : 0) | tnf;
  const len = sr
    ? new Uint8Array([payload.length])
    : new Uint8Array([payload.length >>> 24, (payload.length >>> 16) & 0xff, (payload.length >>> 8) & 0xff, payload.length & 0xff]);
  return concat([
    new Uint8Array([flags, typeBytes.length]), len,
    il ? new Uint8Array([id.length]) : new Uint8Array(0),
    typeBytes, id, payload,
  ]);
}

export function uriRecord(uri) {
  const { code, rest } = uriPrefix(uri);
  return { tnf: 1, type: 'U', payload: concat([new Uint8Array([code]), enc.encode(rest)]) };
}

export function textRecord(text, lang = 'en') {
  const l = enc.encode(lang);
  return { tnf: 1, type: 'T', payload: concat([new Uint8Array([l.length]), l, enc.encode(text)]) };
}

/** The vCard 3.0 the online reader writes, so both tools agree on the bytes. */
export function vcard({ name, tel, email, org, url }) {
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', 'N:' + name + ';;;;', 'FN:' + name];
  if (tel) lines.push('TEL;TYPE=CELL:' + tel);
  if (email) lines.push('EMAIL:' + email);
  if (org) lines.push('ORG:' + org);
  if (url) lines.push('URL:' + url);
  lines.push('END:VCARD');
  return lines.join('\r\n');
}

export function vcardRecord(fields) {
  return { tnf: 2, type: 'text/vcard', payload: enc.encode(vcard(fields)) };
}

/** Wi-Fi Simple Config credential, built exactly as the online reader writes it. */
export function wifiPayload(ssid, password, security = 'wpa') {
  let auth = 0x0020, encr = 0x0008; // WPA2-PSK / AES
  if (security === 'wep') { auth = 0x0001; encr = 0x0002; }
  else if (security === 'open') { auth = 0x0001; encr = 0x0001; }
  const tlv = (type, value) => concat([new Uint8Array([type >> 8, type & 0xff, value.length >> 8, value.length & 0xff]), value]);
  const u16 = (n) => new Uint8Array([n >> 8, n & 0xff]);
  const cred = concat([
    tlv(0x1026, new Uint8Array([1])),
    tlv(0x1045, enc.encode(ssid)),
    tlv(0x1003, u16(auth)),
    tlv(0x100F, u16(encr)),
    tlv(0x1027, enc.encode(password || '')),
    tlv(0x1020, new Uint8Array(6)),
  ]);
  return tlv(0x100E, cred);
}

export function wifiRecord(ssid, password, security) {
  return { tnf: 2, type: 'application/vnd.wfa.wsc', payload: wifiPayload(ssid, password, security) };
}

/** A whole NDEF message from record descriptions. */
export function encodeMessage(records) {
  return concat(records.map((r, i) => encodeRecord(r, { mb: i === 0, me: i === records.length - 1 })));
}

/** The bytes a Type 2 writer puts into user memory: TLV, message, terminator. */
export function type2Tlv(message) {
  const head = message.length < 255
    ? new Uint8Array([0x03, message.length])
    : new Uint8Array([0x03, 0xff, message.length >> 8, message.length & 0xff]);
  return concat([head, message, new Uint8Array([0xfe])]);
}

// --- Hex --------------------------------------------------------------------
export function toHex(bytes, sep = ' ') {
  return Array.from(bytes, (b) => b.toString(16).toUpperCase().padStart(2, '0')).join(sep);
}

/** Bytes from pasted hex: spaces, colons, commas, 0x prefixes and line breaks are fine. */
export function parseHex(text) {
  const cleaned = String(text)
    .replace(/0x/gi, '')
    .replace(/\[[^\]]*\]/g, '') // "[00] " page labels some dump tools print
    .replace(/[\s:,;.\-|]/g, '');
  if (!cleaned) return { error: 'empty' };
  if (/[^0-9a-f]/i.test(cleaned)) return { error: 'notHex' };
  if (cleaned.length % 2) return { error: 'odd' };
  const out = new Uint8Array(cleaned.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(cleaned.substr(i * 2, 2), 16);
  return { bytes: out };
}

// --- Decoding ---------------------------------------------------------------
const dec = (bytes, label = 'utf-8') => new TextDecoder(label).decode(bytes);
export const TNF_NAMES = ['Empty', 'Well-known', 'MIME type', 'Absolute URI', 'External', 'Unknown', 'Unchanged', 'Reserved'];

/** Read NDEF records from `bytes`. Throws an Error with a `.code` on bad input. */
export function decodeMessage(bytes) {
  const records = [];
  let p = 0;
  while (p < bytes.length) {
    const start = p;
    const need = (n) => { if (p + n > bytes.length) { const e = new Error('truncated'); e.code = 'truncated'; e.at = start; throw e; } };
    need(2);
    const flags = bytes[p];
    const typeLen = bytes[p + 1];
    p += 2;
    const sr = !!(flags & 0x10), il = !!(flags & 0x08), tnf = flags & 0x07;
    let payloadLen;
    if (sr) { need(1); payloadLen = bytes[p]; p += 1; }
    else { need(4); payloadLen = ((bytes[p] << 24) >>> 0) + (bytes[p + 1] << 16) + (bytes[p + 2] << 8) + bytes[p + 3]; p += 4; }
    let idLen = 0;
    if (il) { need(1); idLen = bytes[p]; p += 1; }
    need(typeLen + idLen + payloadLen);
    const type = bytes.slice(p, p + typeLen); p += typeLen;
    const id = bytes.slice(p, p + idLen); p += idLen;
    const payload = bytes.slice(p, p + payloadLen); p += payloadLen;
    const record = {
      offset: start, size: p - start, flags,
      mb: !!(flags & 0x80), me: !!(flags & 0x40), cf: !!(flags & 0x20), sr, il, tnf,
      type, id, payload,
    };
    record.decoded = describeRecord(record);
    records.push(record);
    if (record.me) break;
  }
  return { records, size: p };
}

function printable(bytes) {
  try {
    const s = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    return /^[\P{Cc}\r\n\t]*$/u.test(s) ? s : null;
  } catch { return null; }
}

function wscFields(payload) {
  const out = {};
  const AUTH = { 0x0001: 'Open', 0x0002: 'WPA-Personal', 0x0004: 'Shared', 0x0008: 'WPA-Enterprise', 0x0010: 'WPA2-Enterprise', 0x0020: 'WPA2-Personal', 0x0022: 'WPA/WPA2-Personal' };
  const walk = (s, e) => {
    let p = s;
    while (p + 4 <= e) {
      const t = (payload[p] << 8) | payload[p + 1];
      const l = (payload[p + 2] << 8) | payload[p + 3];
      const v = p + 4;
      if (v + l > e) break;
      if (t === 0x100E) walk(v, v + l);
      else if (t === 0x1045) out.ssid = dec(payload.slice(v, v + l));
      else if (t === 0x1027) out.key = dec(payload.slice(v, v + l));
      else if (t === 0x1003) { const a = (payload[v] << 8) | payload[v + 1]; out.auth = AUTH[a] || '0x' + a.toString(16).padStart(4, '0'); }
      p = v + l;
    }
  };
  walk(0, payload.length);
  return out;
}

/** What a record means, as { kind, value, fields? }. */
export function describeRecord(r) {
  const type = dec(r.type);
  if (r.cf) return { kind: 'chunk', value: null };
  if (r.tnf === 0) return { kind: 'empty', value: null };
  if (r.tnf === 1 && type === 'U' && r.payload.length) {
    const prefix = URI_PREFIXES[r.payload[0]] ?? '';
    const uri = prefix + dec(r.payload.slice(1));
    const scheme = uri.split(':')[0].toLowerCase();
    const kind = { tel: 'phone', mailto: 'email', sms: 'sms', geo: 'location' }[scheme] || 'uri';
    return { kind, value: uri, fields: { prefixCode: r.payload[0], prefix } };
  }
  if (r.tnf === 1 && type === 'T' && r.payload.length) {
    const status = r.payload[0];
    const langLen = status & 0x3f;
    const utf16 = !!(status & 0x80);
    const lang = dec(r.payload.slice(1, 1 + langLen));
    const text = dec(r.payload.slice(1 + langLen), utf16 ? 'utf-16' : 'utf-8');
    return { kind: 'text', value: text, fields: { lang, encoding: utf16 ? 'UTF-16' : 'UTF-8' } };
  }
  if (r.tnf === 1 && type === 'Sp') {
    try {
      const inner = decodeMessage(r.payload).records;
      return { kind: 'smartPoster', value: null, records: inner };
    } catch { return { kind: 'unknown', value: null }; }
  }
  if (r.tnf === 2) {
    const mime = type.toLowerCase();
    if (mime.includes('vcard')) {
      const text = dec(r.payload);
      const fn = (text.match(/^FN[^:]*:(.*)$/m) || [])[1];
      return { kind: 'vcard', value: text, fields: { name: fn ? fn.trim() : '' } };
    }
    if (mime === 'application/vnd.wfa.wsc') return { kind: 'wifi', value: null, fields: wscFields(r.payload) };
    const text = printable(r.payload);
    return { kind: 'mime', value: text, fields: { mime: type } };
  }
  if (r.tnf === 3) return { kind: 'uri', value: type };
  if (r.tnf === 4) {
    if (type === 'android.com:pkg') return { kind: 'androidApp', value: dec(r.payload) };
    return { kind: 'external', value: printable(r.payload), fields: { type } };
  }
  return { kind: 'unknown', value: printable(r.payload) };
}

function looksLikeRecord(bytes, p) {
  if (p + 3 > bytes.length) return false;
  const f = bytes[p];
  const tnf = f & 0x07;
  return (f & 0x80) && tnf <= 6 && !(tnf === 0 && bytes[p + 1] !== 0);
}

/** Pull the NDEF message out of TLV-formatted memory starting at `p`. */
function fromTlvs(bytes, p) {
  while (p < bytes.length) {
    const t = bytes[p];
    if (t === 0x00) { p += 1; continue; }
    if (t === 0xfe) break;
    if (p + 1 >= bytes.length) break;
    let len = bytes[p + 1], head = 2;
    if (len === 0xff) { len = (bytes[p + 2] << 8) | bytes[p + 3]; head = 4; }
    if (t === 0x03) return { start: p + head, length: len };
    p += head + len; // Lock Control, Memory Control, proprietary
  }
  return null;
}

/**
 * Find the NDEF message in whatever was pasted: a bare message, a TLV block
 * (03 ...), a full Type 2 dump from page 0, a Type 5 dump starting at the
 * capability container, or a Type 4 NDEF file with its two-byte length.
 */
export function locateMessage(bytes) {
  const tryTlv = (p, source) => {
    const m = fromTlvs(bytes, p);
    return m ? { source, ...m } : null;
  };
  // A Type 2 dump starts with the UID (NXP: 04), never with a record header.
  if (bytes.length >= 16 && bytes[12] === 0xe1 && !looksLikeRecord(bytes, 0)) {
    const m = tryTlv(16, 'type2Dump');
    if (m) return m;
  }
  if (bytes[0] === 0xe1 && bytes.length > 4) {
    const ccLen = bytes[2] === 0 ? 8 : 4;
    const m = tryTlv(ccLen, 'type5Dump');
    if (m) return m;
  }
  if (bytes[0] === 0x03 || bytes[0] === 0x01 || bytes[0] === 0x02) {
    const m = tryTlv(0, 'tlv');
    if (m) return m;
  }
  if (looksLikeRecord(bytes, 0)) return { source: 'message', start: 0, length: bytes.length };
  if (bytes.length > 2) {
    const nlen = (bytes[0] << 8) | bytes[1];
    if (nlen > 0 && nlen <= bytes.length - 2 && looksLikeRecord(bytes, 2)) return { source: 'type4File', start: 2, length: nlen };
  }
  return null;
}

/** Decode pasted hex end to end: { source, message bytes, records } or { error }. */
export function decodeHex(text) {
  const parsed = parseHex(text);
  if (parsed.error) return { error: parsed.error };
  const bytes = parsed.bytes;
  const where = locateMessage(bytes);
  if (!where) return { error: 'noNdef' };
  if (where.length === 0) return { source: where.source, message: new Uint8Array(0), records: [] };
  const message = bytes.slice(where.start, where.start + where.length);
  if (message.length < where.length) return { error: 'truncated' };
  try {
    const { records } = decodeMessage(message);
    return { source: where.source, message, records };
  } catch (e) {
    return { error: e.code || 'invalid' };
  }
}
