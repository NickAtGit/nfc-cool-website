// A strict decoder for the CBOR subset a Tag Log uses (see the "Decoder rules" of the Tag Logs spec).
// Allowed: unsigned ints (0), byte strings (2), UTF-8 text (3), arrays (4), maps with unsigned-int keys (5)
// and null (7, 0xF6). Negative ints, tags, floats, booleans, undefined and indefinite lengths are refused.
// Heads need not be minimal. Whatever the input, the only thing this module throws is CBORError.

export class CBORError extends Error {
  constructor(message) {
    super(message);
    this.name = 'CBORError';
  }
}

const MAX_DEPTH = 8;
// ignoreBOM: true keeps a leading U+FEFF in the text, as Swift does (the signer name is signed byte for byte).
const TEXT = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });

class Reader {
  constructor(bytes) {
    this.bytes = bytes;
    this.pos = 0;
    this.depth = 0;
  }

  byte() {
    if (this.pos >= this.bytes.length) throw new CBORError('truncated');
    return this.bytes[this.pos++];
  }

  // The head's argument as a Number. An 8-byte argument above 2^53 loses precision, which only matters
  // to callers that range-check it (every field that has a limit is far below 2^53).
  argument(info) {
    if (info < 24) return info;
    if (info > 27) throw new CBORError('indefinite or reserved length');
    const count = 2 ** (info - 24);
    let n = 0;
    for (let i = 0; i < count; i++) n = n * 256 + this.byte();
    return n;
  }

  take(n) {
    if (n > this.bytes.length - this.pos) throw new CBORError('truncated');
    const slice = this.bytes.subarray(this.pos, this.pos + n);
    this.pos += n;
    return slice;
  }

  value() {
    this.depth += 1;
    try {
      if (this.depth > MAX_DEPTH) throw new CBORError('nested too deeply');
      const initial = this.byte();
      const major = initial >> 5;
      const info = initial & 0x1f;
      if (major === 7) {
        if (info === 22) return null;
        throw new CBORError('unsupported simple value');
      }
      if (major === 1 || major === 6) throw new CBORError('unsupported major type');
      const n = this.argument(info);
      switch (major) {
        case 0:
          return n;
        case 2:
          // A copy, so the result does not keep the whole input alive or change when it does.
          return Uint8Array.from(this.take(n));
        case 3:
          try {
            return TEXT.decode(this.take(n));
          } catch (e) {
            if (e instanceof CBORError) throw e;
            throw new CBORError('invalid UTF-8');
          }
        case 4: {
          // Every element takes at least one byte, so a larger count is a lie (and would loop for ages).
          if (n > this.bytes.length - this.pos) throw new CBORError('count exceeds input');
          const items = [];
          for (let i = 0; i < n; i++) items.push(this.value());
          return items;
        }
        case 5: {
          if (n > this.bytes.length - this.pos) throw new CBORError('count exceeds input');
          const map = new Map();
          for (let i = 0; i < n; i++) {
            const key = this.value();
            if (typeof key !== 'number') throw new CBORError('map key is not an unsigned int');
            if (map.has(key)) throw new CBORError('duplicate map key');
            map.set(key, this.value());
          }
          return map;
        }
        default:
          throw new CBORError('unsupported major type');
      }
    } finally {
      this.depth -= 1;
    }
  }
}

// Decodes one value from the start of `bytes`. Returns it with the offset just past it.
export function decodeCBORPrefix(bytes) {
  const reader = new Reader(bytes);
  const value = reader.value();
  return { value, end: reader.pos };
}

// Decodes `bytes` as exactly one value; a byte after it is an error.
export function decodeCBOR(bytes) {
  const { value, end } = decodeCBORPrefix(bytes);
  if (end !== bytes.length) throw new CBORError('trailing bytes');
  return value;
}
