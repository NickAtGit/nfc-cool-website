// Checks a Tag Log record's ECDSA P-256 signature, matching the iOS engine's TagLogSigning.verify.
// Order of checks: public record => open; private without signature => unsigned; sizes; the signature.

const P = (1n << 256n) - (1n << 224n) + (1n << 192n) + (1n << 96n) - 1n;
const B = 0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604bn;
const PREFIX = new TextEncoder().encode('nfc.cool/log v1');
const MAX_SIGNER_NAME_BYTES = 24;

function modPow(base, exp, mod) {
  let result = 1n;
  base %= mod;
  while (exp > 0n) {
    if (exp & 1n) result = (result * base) % mod;
    base = (base * base) % mod;
    exp >>= 1n;
  }
  return result;
}

function bigToBytes(n, length) {
  const out = new Uint8Array(length);
  for (let i = length - 1; i >= 0; i--) { out[i] = Number(n & 0xffn); n >>= 8n; }
  return out;
}

/// 33-byte compressed P-256 point to 65-byte 0x04||x||y. Throws when it is not a point on the curve.
export function decompressP256(compressed) {
  if (compressed.length !== 33 || (compressed[0] !== 2 && compressed[0] !== 3)) throw new Error('not a compressed P-256 key');
  let x = 0n;
  for (let i = 1; i < 33; i++) x = (x << 8n) | BigInt(compressed[i]);
  if (x >= P) throw new Error('x out of range');
  const rhs = (((x * x % P) * x) - 3n * x + B) % P;
  const y2 = (rhs + P) % P;
  let y = modPow(y2, (P + 1n) / 4n, P);
  if ((y * y) % P !== y2) throw new Error('no square root');
  if (Number(y & 1n) !== (compressed[0] & 1)) y = P - y;
  const out = new Uint8Array(65);
  out[0] = 4;
  out.set(bigToBytes(x, 32), 1);
  out.set(bigToBytes(y, 32), 33);
  return out;
}

function subtle() {
  const s = globalThis.crypto && globalThis.crypto.subtle;
  return s && typeof BigInt === 'function' ? s : null;
}

/// First 8 bytes of SHA-256 of the compressed key, as ABCD-EF01-2345-6789.
export async function fingerprint(publicKey) {
  const s = subtle();
  if (!s) throw new Error('unavailable');
  const digest = new Uint8Array(await s.digest('SHA-256', publicKey));
  const hex = Array.from(digest.slice(0, 8), (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  return hex.match(/.{4}/g).join('-');
}

export async function verifyRecord(parsed) {
  try {
    const { record, bodyBytes } = parsed;
    if (!record.private) return { state: 'open' };
    const sig = record.signature;
    if (!sig) return { state: 'unsigned' };
    const nameBytes = new TextEncoder().encode(sig.signerName);
    if (nameBytes.length > MAX_SIGNER_NAME_BYTES || sig.publicKey.length !== 33 || sig.signature.length !== 64) {
      return { state: 'invalid' };
    }
    const s = subtle();
    if (!s) return { state: 'unavailable' };
    let key;
    try {
      key = await s.importKey('raw', decompressP256(sig.publicKey), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    } catch {
      return { state: 'invalid' };
    }
    const message = new Uint8Array(PREFIX.length + bodyBytes.length + nameBytes.length);
    message.set(PREFIX, 0);
    message.set(bodyBytes, PREFIX.length);
    message.set(nameBytes, PREFIX.length + bodyBytes.length);
    const ok = await s.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, sig.signature, message);
    if (!ok) return { state: 'invalid' };
    return { state: 'valid', signerName: sig.signerName, fingerprint: await fingerprint(sig.publicKey) };
  } catch {
    return { state: 'unavailable' };
  }
}
