import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { decodeGift, safeLink, THEME_CODES } from '../../../Content/StaticFiles/gift/codec.mjs';
import { STRINGS, stringsFor } from '../../../Content/StaticFiles/gift/strings.mjs';
import { INK, contrast, ribbonButton, THEMES } from '../../../Content/StaticFiles/gift/themes.mjs';

const root = new URL('../../../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const gift = 'Content/StaticFiles/gift/';

test('the page speaks every language of the site, with every string', () => {
  const site = JSON.parse(read('SiteConfig.yaml').match(/^  languages: (\[.*\])/m)[1]);
  assert.deepEqual(Object.keys(STRINGS).sort(), ['en', ...site].sort());
  for (const [lang, t] of Object.entries(STRINGS)) {
    assert.deepEqual(Object.keys(t), Object.keys(STRINGS.en), lang);
    for (const [key, text] of Object.entries(t)) {
      assert.ok(text.trim(), `${lang} ${key}`);
      assert.equal(text.includes('{name}'), ['forName', 'to', 'from'].includes(key), `${lang} ${key}`);
      assert.doesNotMatch(text, /[\u2013\u2014]/, `${lang} ${key} has a dash`);
    }
  }
});

test("it picks the reader's first language it knows", () => {
  assert.equal(stringsFor(['nl-NL', 'pt-BR', 'en']).lang, 'pt');
  assert.equal(stringsFor(['zh-Hant-TW']).lang, 'zh');
  assert.equal(stringsFor(['ar-EG']).dir, 'rtl');
  assert.equal(stringsFor(['nl']).lang, 'en');
  assert.equal(stringsFor(['constructor']).lang, 'en');
  assert.equal(stringsFor().lang, 'en');
});


test('every theme code has a look, and its text can be read', () => {
  assert.deepEqual(Object.keys(THEMES).sort(), [...THEME_CODES].sort());
  for (const [code, theme] of Object.entries(THEMES)) {
    assert.equal(theme.confetti.length, 4, code);
    // The words at the bottom sit on the outer colour; the large line at the top may reach into the glow.
    assert.ok(contrast(INK, theme.background) >= 4.5, `${theme.name}: ${contrast(INK, theme.background).toFixed(2)} on background`);
    assert.ok(contrast(INK, theme.glow) >= 3, `${theme.name}: ${contrast(INK, theme.glow).toFixed(2)} on glow`);
    // The card: handwriting in the outer colour on the lining, and the ribbon as its button.
    assert.ok(contrast(theme.background, theme.inside) >= 4.5, `${theme.name}: ${contrast(theme.background, theme.inside).toFixed(2)} on the card`);
    const { band, words } = ribbonButton(theme);
    assert.ok(contrast(band, words) >= 4.5, `${theme.name}: ${band}`);
  }
});

test('nothing stands between a person and their present', () => {
  const html = read(`${gift}index.html`);
  assert.doesNotMatch(html, /<head>/, 'a bare head tag lets the post-build processors in');
  assert.match(html, /<meta name="robots" content="noindex/);
  assert.match(html, /<meta name="referrer" content="no-referrer">/);
  assert.doesNotMatch(html, /(?:src|href)="https?:/, 'loads something from another host');
  for (const file of ['gift.mjs', 'present.mjs', 'codec.mjs']) {
    assert.doesNotMatch(read(gift + file), /innerHTML|insertAdjacentHTML|document\.write|fetch\(|sendBeacon|console\./, file);
  }
});

test('as a demo in a post it lets the post scroll, speaks its language and opens links outside the frame', () => {
  assert.match(read(`${gift}gift.css`), /\.embedded #stage \{ touch-action: pan-y/);
  assert.match(read(`${gift}gift.mjs`), /if \(embedded\) \$\('link'\)\.target = '_blank'/);
  for (const lang of Object.keys(STRINGS)) {
    const post = read(`Content/Blog/2026-12-22-nfc-gift${lang === 'en' ? '' : `.${lang}`}.md`);
    const [, asked, written] = post.match(/src="\/gift\/\?lang=(\w+)#([^"]+)"/);
    assert.equal(asked, lang);
    const demo = decodeGift(written);
    assert.equal(demo.from, 'NFC.cool', lang);
    assert.equal(safeLink(demo.link).href, `https://nfc.cool${lang === 'en' ? '' : `/${lang}`}/tools/nfc-gift-maker/`);
  }
});

test('the handwriting font comes with the page, Cyrillic apart', () => {
  const css = read(`${gift}gift.css`);
  for (const file of ['latin', 'cyrillic']) {
    assert.match(css, new RegExp(`url\\("\\./fonts/Caveat-${file}\\.woff2"\\)`));
    assert.ok(statSync(new URL(`${gift}fonts/Caveat-${file}.woff2`, root)).size < 70_000, file);
  }
  assert.doesNotMatch(css, /theme\/fonts\/Caveat/, "the site's Caveat has no accented letters");
});

test('the download stays small', () => {
  const bytes = ['index.html', 'gift.css', 'gift.mjs', 'present.mjs', 'ribbon.mjs', 'themes.mjs', 'strings.mjs', 'codec.mjs', 'nfc-cool-logo-black.webp', 'vendor/three.gift.min.mjs']
    .reduce((sum, file) => sum + statSync(new URL(gift + file, root)).size, 0);
  assert.ok(bytes < 700_000, `${bytes} bytes before compression`);
});

test('the reveal runs on the same clock in both files', () => {
  const [, line, card, again] = read(`${gift}present.mjs`).match(/TIMES = \{ line: ([\d.]+), card: ([\d.]+), again: ([\d.]+) \}/);
  const page = read(`${gift}gift.mjs`).match(/LINE = ([\d.]+), CARD = ([\d.]+), AGAIN = ([\d.]+)/);
  assert.deepEqual([line, card, again].map(Number), page.slice(1).map(Number));
});

test('a tapped gift opens in the browser, also on phones that have the app', () => {
  const { applinks } = JSON.parse(read('Content/StaticFiles/.well-known/apple-app-site-association'));
  const { paths } = applinks.details.find((d) => d.appID.endsWith('.nfcing'));
  for (const path of ['NOT /gift', 'NOT /gift/*']) assert.ok(paths.indexOf(path) > -1 && paths.indexOf(path) < paths.indexOf('/*'), path);
});

test('a shared gift link shows a present, and never loses the gift', () => {
  const html = read(`${gift}index.html`);
  const image = /property="og:image" content="https:\/\/nfc\.cool\/assets\/([^"]+)"/.exec(html);
  assert.ok(image, 'og:image is an absolute address');
  assert.ok(read(`Content/Assets/${image[1]}`).length > 10000);
  assert.doesNotMatch(html, /property="og:url"|rel="canonical"/);
});
