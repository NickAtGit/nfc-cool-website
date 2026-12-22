import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { decodeGift, THEME_CODES } from '../../../Content/StaticFiles/gift/codec.mjs';
import { checkLink, comingUp, GIFT_PAGE, makeGift } from '../../../Content/StaticFiles/tools/gift.mjs';

const root = new URL('../../../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const gift = (more) => ({ theme: 'n', to: '', from: '', message: 'Hi', link: '', ...more });

test('a gift made here is read back by the gift page', () => {
  const made = gift({ theme: 'c', to: 'Änna', from: 'Nico', message: 'Frohe Weihnachten 🎄', link: 'https://example.com/a?b=c' });
  const { state, url, tags } = makeGift(made);
  assert.equal(state, 'ready');
  assert.ok(url.startsWith(GIFT_PAGE));
  assert.deepEqual(decodeGift(url.slice(GIFT_PAGE.length)), { ...made, link: 'example.com/a?b=c' });
  assert.deepEqual(tags, ['NTAG213', 'NTAG215', 'NTAG216']);
});

test('the sizes match the app: 85, 349 and 631 bytes for what the giver writes', () => {
  // Two separators stand before a message without names.
  const tags = (bytes) => makeGift(gift({ message: 'x'.repeat(bytes - 2) })).tags.length;
  for (const [room, fits] of [[85, 3], [349, 2], [631, 1]]) {
    assert.equal(tags(room), fits, `${room} bytes`);
    assert.equal(tags(room + 1), fits - 1, `${room + 1} bytes`);
  }
  assert.equal(makeGift(gift({ message: 'x'.repeat(700) })).state, 'tooLong');
});

test('there is no link to copy until the gift is right', () => {
  assert.equal(makeGift(gift({ message: '  ' })).state, 'empty');
  assert.equal(makeGift(gift({ link: 'http://example.com' })).state, 'insecure');
  assert.equal(makeGift(gift({ link: 'not a link' })).state, 'invalid');
  assert.equal(makeGift(gift({ link: 'javascript:alert(1)' })).url, '');
  for (const [link, is] of [['', 'empty'], ['example.com', 'valid'], ['https://example.com', 'valid'], ['example', 'invalid']]) assert.equal(checkLink(link), is, link);
});

test('the next festivity comes first', () => {
  const on = (y, m, d, region) => comingUp(new Date(y, m - 1, d), region);
  assert.equal(on(2026, 12, 21)[0], 'c');
  assert.equal(on(2026, 12, 26)[0], 'c', 'still on');
  assert.ok(!on(2026, 12, 27).includes('c'));
  assert.deepEqual(on(2027, 1, 25).slice(0, 3), ['l', 'r', 'v']); // 6, 8 and 14 February 2027
  assert.ok(on(2027, 3, 9).slice(0, 2).includes('e'), 'Eid al-Fitr around 9 March 2027');
  assert.equal(on(2026, 12, 5)[0], 'h', 'Hanukkah from 5 December 2026');
  assert.ok(on(2027, 5, 1, 'DE').indexOf('f') >= 0, 'Father\'s Day is Ascension Day in Germany');
  assert.ok(!on(2027, 4, 20, 'US').includes('f'));
  assert.ok(on(2027, 2, 20, 'GB').includes('m'), 'Mothering Sunday');
});

test('every language has every wrapping, its picture and every message', () => {
  const site = JSON.parse(read('SiteConfig.yaml').match(/^  languages: (\[.*\])/m)[1]).filter((l) => l !== 'en');
  const defaults = [...read('Content/StaticFiles/tools/tools.mjs').matchAll(/^  '(gift\.[a-zA-Z]+)'/gm)].map((m) => m[1]).sort();
  assert.ok(defaults.length > 5);
  for (const lang of ['', ...site.map((l) => `.${l}`)]) {
    const page = read(`Content/Pages/ToolsGiftMaker${lang}.md`);
    const codes = [...page.matchAll(/name="gift-theme" value="(.)"/g)].map((m) => m[1]);
    assert.deepEqual([...codes].sort(), [...THEME_CODES].sort(), lang);
    assert.match(page, /value="n" checked/, lang);
    if (!lang) continue;
    const strings = JSON.parse(page.match(/id="tool-i18n">(.*?)<\/script>/s)[1]);
    assert.deepEqual(Object.keys(strings).sort(), defaults, lang);
    assert.ok(strings['gift.fits'].includes('{tags}'), lang);
  }
  for (const code of THEME_CODES) assert.ok(readFileSync(new URL(`Content/Assets/images/Tools/Gift/${code}-v1.webp`, root)).length > 3000, code);
});

test('the maker opens in the browser, so a gift can move from a computer to a phone that has the app', () => {
  const { applinks } = JSON.parse(read('Content/StaticFiles/.well-known/apple-app-site-association'));
  const { paths } = applinks.details.find((d) => d.appID.endsWith('.nfcing'));
  for (const path of ['NOT /tools/nfc-gift-maker*', 'NOT /*/tools/nfc-gift-maker*']) assert.ok(paths.indexOf(path) > -1 && paths.indexOf(path) < paths.indexOf('/*'), path);
});
