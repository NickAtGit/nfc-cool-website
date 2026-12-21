// The Tag Log decoder against the iOS engine's own vectors, plus the due-date rules and a fuzz run.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { decodeCBOR, CBORError } from '../../../Content/StaticFiles/log/cbor.mjs';
import {
  parseLogURL, bytesFromBase64url, dayToDate, dateToDay, nextDue, status, LogError,
} from '../../../Content/StaticFiles/log/record.mjs';

const vectors = JSON.parse(readFileSync(new URL('./vectors.json', import.meta.url), 'utf8'));
const hex = (u8) => Buffer.from(u8).toString('hex');
const day = (y, m, d) => dateToDay(new Date(Date.UTC(y, m - 1, d)));

test('vectors: 31 of them', () => assert.equal(vectors.length, 31));

for (const v of vectors) {
  test(`vector ${v.name}`, () => {
    if (v.expect.error) {
      assert.throws(() => parseLogURL(v.url), (e) => e instanceof LogError && e.code === v.expect.error);
      return;
    }
    const { record, bodyBytes } = parseLogURL(v.url);
    const { bodyHex, signature: state, signerName, fingerprint, ...expected } = v.expect;
    assert.equal(hex(bodyBytes), bodyHex);
    const { signature, ...rest } = record;
    assert.deepEqual(rest, expected);
    // The signature state itself (valid, invalid...) is checked by the verifier; here only that it decodes.
    if (state === 'unsigned') assert.equal(signature, null);
    if (signerName !== undefined) {
      assert.equal(signature.signerName, signerName);
      assert.ok(signature.publicKey instanceof Uint8Array && signature.signature instanceof Uint8Array);
    }
  });
}

test('the SUN query of a 424 is flagged, and ignored otherwise', () => {
  const v = vectors.find((x) => x.name === 'ntag424-sun-query');
  assert.equal(parseLogURL(v.url).sun, true);
  assert.equal(parseLogURL(vectors[0].url).sun, false);
});

test('unknown item type and outcome decode (shown as Other by the page)', () => {
  // inspection, item type 99, one entry with outcome 77
  const body = Uint8Array.from([0x85, 1, 0, 0xa2, 1, 0x61, 0x41, 2, 0x18, 99, 0x81, 0x83, 0x01, 0x61, 0x42, 0x18, 77, 0xf6]);
  const tag = Uint8Array.from([0x83, 1, 0x58, body.length, ...body, 0xf6]);
  const url = `https://nfc.cool/log/#${Buffer.from(tag).toString('base64url')}`;
  const { record } = parseLogURL(url);
  assert.equal(record.item.type, 99);
  assert.equal(record.entries[0].outcome, 77);
});

test('nextDue clamps a month end: 2026-01-31 plus one month is 2026-02-28', () => {
  const record = {
    template: 'inspection', item: { intervalMonths: 1 }, summary: null,
    entries: [{ day: day(2026, 1, 31), outcome: 0 }],
  };
  assert.equal(nextDue(record), day(2026, 2, 28));
  assert.equal(dayToDate(nextDue(record)).toISOString().slice(0, 10), '2026-02-28');
  assert.equal(nextDue({ ...record, item: { intervalMonths: 0 } }), day(2026, 1, 31));
  assert.equal(nextDue({ ...record, item: { intervalMonths: null } }), null);
  assert.equal(nextDue({ ...record, item: { intervalMonths: 12 }, entries: [{ day: day(2024, 2, 29), outcome: 0 }] }), day(2025, 2, 28));
});

test('nextDue falls back to the summary end, and is null for an empty record', () => {
  const rolled = { template: 'inspection', item: { intervalMonths: 12 }, entries: [], summary: { from: 1, to: day(2026, 3, 15), count: 5, outcomeCounts: [5] } };
  assert.equal(nextDue(rolled), day(2027, 3, 15));
  assert.equal(nextDue({ ...rolled, summary: null }), null);
});

test('status: ok, dueSoon (14 days), overdue, outOfService, empty', () => {
  const rec = (outcome, template = 'inspection') => ({
    template, item: { intervalMonths: 12 }, summary: null, entries: [{ day: day(2026, 1, 10), outcome }],
  });
  const due = day(2027, 1, 10);
  assert.equal(status(rec(0), due - 15), 'ok');
  assert.equal(status(rec(0), due - 14), 'dueSoon');
  assert.equal(status(rec(0), due), 'dueSoon');
  assert.equal(status(rec(0), due + 1), 'overdue');
  assert.equal(status(rec(2), day(2026, 1, 11)), 'outOfService');
  assert.equal(status(rec(2, 'service'), day(2026, 1, 11)), 'ok');
  assert.equal(status({ ...rec(0), entries: [] }, 0), 'empty');
  assert.equal(status({ ...rec(0), item: { intervalMonths: null } }, due + 999), 'ok');
});

test('cbor: refuses what the subset does not allow', () => {
  for (const hexString of ['20', 'c000', 'f5', 'f4', 'f7', 'f90000', '9f00ff', '5f4100ff', '1c', '0000', '5a'])
    assert.throws(() => decodeCBOR(Buffer.from(hexString, 'hex')), CBORError, hexString);
  assert.equal(decodeCBOR(Buffer.from('1801', 'hex')), 1);
  assert.throws(() => decodeCBOR(Buffer.from('62c328', 'hex')), CBORError); // invalid UTF-8
});

test('base64url: strict alphabet and length', () => {
  assert.deepEqual([...bytesFromBase64url('AQID')], [1, 2, 3]);
  assert.deepEqual([...bytesFromBase64url('')], []);
  for (const s of ['A', 'AQID=', 'AQ+/', 'AQ ID'])
    assert.throws(() => bytesFromBase64url(s), (e) => e.code === 'badBase64', s);
});

// A seeded generator, so a failure reproduces.
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

test('fuzz: hostile input only ever throws LogError', () => {
  const random = rng(0x7a9106);
  const link = (b) => `https://nfc.cool/log/#${Buffer.from(b).toString('base64url')}`;
  let cases = 0;
  let decoded = 0;
  const attempt = (url) => {
    cases += 1;
    try {
      parseLogURL(url);
      decoded += 1;
    } catch (e) {
      assert.ok(e instanceof LogError, `${e?.name}: ${e?.message} for ${url}`);
    }
  };
  for (let i = 0; i < 2000; i++) {
    const b = Uint8Array.from({ length: Math.floor(random() * 80) }, () => Math.floor(random() * 256));
    attempt(link(b));
    // Random bytes inside a well-formed outer array, to reach the body parser too.
    attempt(link([0x83, 1, 0x40 + b.length, ...b, 0xf6].slice(0, 90)));
  }
  for (const v of vectors) {
    if (v.expect.error) continue;
    const full = Uint8Array.from(Buffer.from(v.url.split('#')[1], 'base64url'));
    for (let n = 0; n <= full.length; n++) attempt(link(full.subarray(0, n)));
    for (let i = 0; i < 150; i++) {
      const mutated = Uint8Array.from(full);
      mutated[Math.floor(random() * mutated.length)] = Math.floor(random() * 256);
      attempt(link(mutated));
    }
  }
  assert.ok(cases > 3000, `ran ${cases} cases`);
  assert.ok(decoded > 0);
});

const b64 = (u8) => Buffer.from(u8).toString('base64url');
const tagLink = (body, sig = 0xf6) => `https://nfc.cool/log/#${b64([0x83, 1, 0x40 + body.length, ...body, sig])}`;
const codeOf = (url) => { try { parseLogURL(url); } catch (e) { return e.code; } return 'none'; };

test('a leading BOM in text is kept (the signer name is signed byte for byte)', () => {
  assert.equal(decodeCBOR(Uint8Array.from([0x64, 0xef, 0xbb, 0xbf, 0x41])), '\ufeffA');
});

test('flags are read uncapped; a reading unit above 255 is badCBOR', () => {
  const body = (flags, extra = []) => [0x85, 1, ...flags, 0xa2, 1, 0x61, 0x41, 2, 1, ...extra, 0x80, 0xf6];
  // flags 0x1000 (private bit clear, unknown bits set) decodes
  assert.equal(parseLogURL(tagLink(body([0x19, 0x10, 0x00]))).record.private, false);
  assert.equal(parseLogURL(tagLink(body([0x19, 0x10, 0x01]))).record.private, true);
  const withUnit = (unit) => [0x85, 1, 0, 0xa3, 1, 0x61, 0x41, 2, 1, 7, ...unit, 0x80, 0xf6];
  assert.equal(parseLogURL(tagLink(withUnit([9]))).record.item.readingUnit, 9);
  assert.equal(codeOf(tagLink(withUnit([0x19, 0x01, 0x00]))), 'badCBOR');
});

test('a mistyped name plus a missing type is badCBOR, as in Swift', () => {
  // item {1: 5} lacks a type and its name is not text
  assert.equal(codeOf(tagLink([0x85, 1, 0, 0xa1, 1, 5, 0x80, 0xf6])), 'badCBOR');
  // item {} : missing name
  assert.equal(codeOf(tagLink([0x85, 1, 0, 0xa0, 0x80, 0xf6])), 'missingField');
  // a bad entry is reported before a missing item field
  assert.equal(codeOf(tagLink([0x85, 1, 0, 0xa0, 0x81, 0x80, 0xf6])), 'badCBOR');
});

test('path and fragment are percent-decoded like URLComponents', () => {
  const frag = vectors[0].url.split('#')[1];
  assert.equal(parseLogURL(`https://nfc.cool/%6Cog/#${frag}`).record.item.name, 'Ladder 3');
  assert.equal(parseLogURL(`https://nfc.cool/log/#${frag.replace(/^g/, '%67')}`).record.item.name, 'Ladder 3');
  assert.equal(codeOf('https://nfc.cool/%zz/#AAAA'), 'notATagLogURL');
  assert.equal(codeOf('https://nfc.cool/log/#AB%4'), 'badBase64');
  assert.equal(codeOf('https://nfc.cool/log/#%41%'), 'badBase64');
  assert.equal(codeOf('https://nfc.cool/log/#%21%21%21'), 'badBase64');
  assert.equal(codeOf('https://nfc.cool/log/#%E2%82'), 'notATagLogURL');
});
