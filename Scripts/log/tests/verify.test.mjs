// Signature check against the iOS engine's vectors, plus decompression and the fallback paths.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseLogURL } from '../../../Content/StaticFiles/log/record.mjs';
import { verifyRecord, decompressP256, fingerprint } from '../../../Content/StaticFiles/log/verify.mjs';

const vectors = JSON.parse(readFileSync(new URL('./vectors.json', import.meta.url), 'utf8'));
const hex = (u8) => Buffer.from(u8).toString('hex');
const unhex = (h) => new Uint8Array(Buffer.from(h, 'hex'));

for (const v of vectors.filter((x) => !x.expect.error)) {
  test(`signature of vector ${v.name}`, async () => {
    const r = await verifyRecord(parseLogURL(v.url));
    assert.equal(r.state, v.expect.signature);
    if (r.state === 'valid') {
      assert.equal(r.fingerprint, v.expect.fingerprint);
      assert.ok(r.signerName);
    } else {
      assert.equal(r.signerName, undefined, 'never show the signer of a record that is not valid');
    }
  });
}

test('decompressP256: the generator point', () => {
  const g = decompressP256(unhex('036b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'));
  assert.equal(hex(g),
    '046b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296' +
    '4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5');
});

test('decompressP256: the other parity gives the negated y', () => {
  const g = decompressP256(unhex('026b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'));
  assert.equal(hex(g.slice(33)), 'b01cbd1c01e58065711814b583f061e9d431cca994cea1313449bf97c840ae0a');
});

test('decompressP256: an x with no point throws', () => {
  // x = 5 has no square root on P-256 (checked below); x >= p is rejected too.
  const bad = new Uint8Array(33); bad[0] = 2; bad.fill(0xff, 1);
  assert.throws(() => decompressP256(bad));
  let found = false;
  for (let x = 1; x < 50 && !found; x++) {
    const k = new Uint8Array(33); k[0] = 2; k[32] = x;
    try { decompressP256(k); } catch { found = true; }
  }
  assert.ok(found, 'some small x is off the curve');
});

test('fingerprint known answer', async () => {
  const key = new Uint8Array(33).fill(0x11); key[0] = 2;
  assert.equal(await fingerprint(key), 'E157-7700-E127-F1CE');
});

const signedVector = () => parseLogURL(vectors.find((v) => v.expect.signature === 'valid').url);

test('a key off the curve is invalid, not unavailable', async () => {
  const p = signedVector();
  let off;
  for (let x = 1; x < 50; x++) {
    const k = new Uint8Array(33); k[0] = 2; k[32] = x;
    try { decompressP256(k); } catch { off = k; break; }
  }
  p.record.signature.publicKey = off;
  assert.equal((await verifyRecord(p)).state, 'invalid');
});

test('a flipped body byte, wrong signer name, wrong sizes are invalid', async () => {
  let p = signedVector(); p.bodyBytes = Uint8Array.from(p.bodyBytes); p.bodyBytes[3] ^= 1;
  assert.equal((await verifyRecord(p)).state, 'invalid');
  p = signedVector(); p.record.signature.signerName += 'x';
  assert.equal((await verifyRecord(p)).state, 'invalid');
  p = signedVector(); p.record.signature.signature = p.record.signature.signature.slice(0, 63);
  assert.equal((await verifyRecord(p)).state, 'invalid');
  p = signedVector(); p.record.signature.publicKey = p.record.signature.publicKey.slice(0, 32);
  assert.equal((await verifyRecord(p)).state, 'invalid');
});

test('without WebCrypto the state is unavailable, never valid', async () => {
  const p = signedVector();
  const original = Object.getOwnPropertyDescriptor(globalThis, 'crypto');
  Object.defineProperty(globalThis, 'crypto', { value: { subtle: undefined }, configurable: true });
  try {
    assert.equal((await verifyRecord(p)).state, 'unavailable');
  } finally {
    Object.defineProperty(globalThis, 'crypto', original);
  }
});
