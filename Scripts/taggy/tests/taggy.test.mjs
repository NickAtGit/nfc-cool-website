import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const at = p => new URL('../../../' + p, import.meta.url);
const { SHAPES, score, sound } = await import(at('Content/StaticFiles/taggy/mouth.mjs'));
const { spot, isFlat, thrownTo, readCorner, writeCorner, handleOf, OPEN_ROOM } = await import(at('Content/StaticFiles/taggy/place.mjs'));
const catalog = JSON.parse(readFileSync(at('Strings/Localizable.json'), 'utf8'));

test('he moves his mouth in every language: all letters have a sound', () => {
  for (const key of ['taggyLine', 'taggyPick']) for (const [lang, text] of Object.entries(catalog[key].localizations)) {
    const letters = [...text.toLocaleLowerCase(lang)].filter(c => /\p{L}/u.test(c) && !'ьъءئؤ'.includes(c));
    assert.deepEqual(letters.filter(c => !sound(c)), [], lang);
    const beats = score(text, lang), kinds = new Set(beats.map(b => b.shape.map(v => v.toFixed(1)).join()));
    assert.equal(beats.length, [...text].length, lang); assert.ok(kinds.size > 2, `${lang} opens and closes his mouth`);
    assert.ok(beats.end > 500 && beats.end < 4000, `${lang}: ${beats.end} ms`);
  }
});
test('closed lips close on m, b and p', () => assert.deepEqual(score('m').at(-1).shape, SHAPES.M));

test('the open circle stays on the screen in every corner', () => {
  for (const [w, h] of [[1440, 900], [1024, 768], [390, 760], [320, 568], [844, 390], [568, 320]]) for (const r of [true, false]) for (const b of [true, false]) {
    const nav = 72, p = spot({ r, b }, { w, h, nav, wide: w >= 768, open: true }), reach = 147;
    assert.ok(p.x >= reach && p.x <= w - reach && p.y >= reach && p.y <= h - reach, `${w}x${h} ${r} ${b}`);
    if (!isFlat(h, nav)) assert.ok(p.y - OPEN_ROOM - 60 >= nav, `bubble clears the header at ${w}x${h}`);
  }
});
test('a throw reaches the corner it points at, a slow drop the nearest one', () => {
  assert.deepEqual(thrownTo({ x: 900, y: 800, vx: -2000, vy: -2500 }, 1000, 900), { r: false, b: false });
  assert.deepEqual(thrownTo({ x: 600, y: 200, vx: 0, vy: 0 }, 1000, 900), { r: true, b: false });
});
test('the corner survives storage; without one he starts at the bottom, on the end side', () => {
  for (const r of [true, false]) for (const b of [true, false]) assert.deepEqual(readCorner(writeCorner({ r, b })), { r, b });
  assert.deepEqual(readCorner(null), { r: true, b: true }); assert.deepEqual(readCorner('junk', true), { r: false, b: true });
});
test('every account in the footer has a handle', () => {
  const yaml = readFileSync(at('SiteConfig.yaml'), 'utf8'), urls = [...yaml.matchAll(/- platform: "\w+"\s+url: "(https:[^"]+)"/g)].map(m => m[1]);
  assert.deepEqual([...new Set(urls)].map(handleOf), ['@nfc.cool', '@nfc.cool', '@NFC_cool', '@NFC_for_iPhone', 'NFC.cool', '@nfc.cool', '@nfc.cool', 'NFC.cool', '@NFC@indieapps.space']);
});
