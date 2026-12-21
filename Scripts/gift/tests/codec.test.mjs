import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { decodeGift, encodeGift, safeLink, THEME_CODES } from '../../../Content/StaticFiles/gift/codec.mjs';

const { valid, invalid } = JSON.parse(readFileSync(new URL('../fixtures/gifts.json', import.meta.url), 'utf8'));

for (const { name, gift, fragment } of valid) {
  test(`encodes and decodes: ${name}`, () => {
    assert.equal(encodeGift(gift), fragment);
    assert.deepEqual(decodeGift(fragment), gift);
    assert.deepEqual(decodeGift(`#${fragment}`), gift);
  });
}

for (const { name, fragment } of invalid) {
  test(`refuses: ${name}`, () => assert.equal(decodeGift(fragment), null));
}

test('18 themes, each one URL-safe character, none twice', () => {
  assert.equal(THEME_CODES.length, 18);
  assert.equal(new Set(THEME_CODES).size, 18);
  for (const code of THEME_CODES) assert.match(code, /^[A-Za-z0-9_-]$/);
});

test('an unknown theme still opens, as the neutral present', () => {
  const [{ fragment, gift }] = valid;
  assert.deepEqual(decodeGift(`1Z${fragment.slice(2)}`), { ...gift, theme: 'n' });
});

test('a separator typed into a field cannot move text into another one', () => {
  const gift = decodeGift(encodeGift({ theme: 'b', to: 'A\u001fB', from: '', message: 'Hi', link: '' }));
  assert.equal(gift.to, 'AB');
  assert.equal(gift.message, 'Hi');
});

test('a gift without a message is not a gift', () => {
  assert.throws(() => encodeGift({ theme: 'b', to: 'Anna', from: 'Tom', message: '  ', link: '' }));
});

test('only plain https links open', () => {
  assert.deepEqual(safeLink('open.spotify.com/track/1?si=2'), { href: 'https://open.spotify.com/track/1?si=2', domain: 'open.spotify.com' });
  assert.equal(safeLink('https://example.com').domain, 'example.com');
  assert.equal(safeLink('bücher.de').domain, 'xn--bcher-kva.de');
  assert.equal(safeLink('example.com:8443/a').domain, 'example.com:8443');
  for (const bad of ['', 'javascript:alert(1)', 'JavaScript:alert(1)', 'data:text/html,x', 'http://example.com', 'https://paypal.com@evil.com',
    'paypal.com@evil.com', 'tel:123', '//evil.com', 'localhost', 'not a link', 'java\nscript:alert(1)']) {
    assert.equal(safeLink(bad), null, bad);
  }
});
