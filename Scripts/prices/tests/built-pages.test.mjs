import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { formatPrice } from '../../../Content/StaticFiles/prices/prices.mjs';

// Checks the built site (run `swift run Site build` first); skips when _Site/ is missing.
const site = fileURLToPath(new URL('../../../_Site/', import.meta.url));
const built = existsSync(site);
const data = JSON.parse(readFileSync(
  new URL('../../../Content/StaticFiles/prices/prices.json', import.meta.url), 'utf8'));
const read = path => readFileSync(join(site, path), 'utf8');

function htmlFiles(dir = site, out = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) htmlFiles(path, out);
    else if (name.endsWith('.html')) out.push(path);
  }
  return out;
}

const SPAN = /<span class="price" data-price="([a-z_]+)" data-interval="(month|year|saving)"(?: data-quantity="(\d+)")?>([^<]*)<\/span>/g;

test('the Teams page carries region-aware seat prices in English and German', { skip: !built }, () => {
  for (const [path, lang] of [['business-card/teams/index.html', 'en'], ['de/business-card/teams/index.html', 'de']]) {
    const html = read(path);
    assert.match(html, /data-price="seat"/, `${path} has no seat price span`);
    assert.equal(html.split('/prices/prices.mjs').length - 1, 1, `${path} must load prices.mjs once`);
    // The built default is exactly what prices.mjs prints for a visitor of unknown country.
    for (const [, product, interval, quantity, text] of html.matchAll(SPAN)) {
      const a = data.amounts[product].A;
      const cents = interval === 'saving' ? Math.round(a.month * 1200) - Math.round(a.year * 100) : Math.round(a[interval] * 100);
      const amount = (cents * Number(quantity || 1)) / 100;
      assert.equal(text, formatPrice(data, amount, data.baseCurrency[product], lang), `${path}: ${product} ${interval}`);
    }
  }
});

test('no {{PRICE: token is left in any built page', { skip: !built }, () => {
  const left = htmlFiles().filter(file => readFileSync(file, 'utf8').includes('{{PRICE:'));
  assert.deepEqual(left, []);
});

const LANGS = ['', 'de/', 'ja/', 'pt/', 'zh/', 'id/', 'es/', 'fr/', 'ar/', 'it/', 'tr/', 'ru/', 'uk/', 'ko/'];
// The "in euros it is the same number" sentence each language had, now that the page shows the
// visitor's own currency (the first words of each are enough to find it).
const SAME_NUMBER = ['the same number', 'dieselbe Zahl', 'チーム料金の数字は同じ', 'mantém o mesmo número', '团队价格的数字相同',
  'memakai angka yang sama', 'es la misma cifra', 'affiche le même chiffre', 'بالرقم نفسه', 'è la stessa', 'aynı rakamdır',
  'цифры те же', 'цифри ті самі'];

test('Teams and Business Card pages use region-aware seat prices in every language', { skip: !built }, () => {
  for (const lang of LANGS) {
    for (const page of ['business-card/teams/index.html', 'business-card/index.html']) {
      const html = read(lang + page);
      assert.match(html, /data-price="seat"/, `${lang}${page} has no seat price span`);
      for (const phrase of SAME_NUMBER) assert.ok(!html.includes(phrase), `${lang}${page} still says "${phrase}"`);
    }
  }
});

// The NFC.cool column shows the visitor's own price, so it never contradicts the price cards above
// it; the competitors stay in the dollars each company listed.
test('the Teams comparison prices NFC.cool by region and the competitors in their listed dollars', { skip: !built }, () => {
  for (const lang of LANGS) {
    const html = read(lang + 'business-card/teams/index.html');
    const tables = html.split('class="feature-pricing-table"').slice(1).map(t => t.split('</table>')[0]);
    assert.ok(tables.length >= 1, `${lang} Teams has no comparison table`);
    for (const table of tables) {
      const rows = table.split('<tr>').slice(1).map(r => r.split('<td>').slice(1));
      const ours = rows.filter(cells => cells.length > 0 && /data-price="seat"/.test(cells[0]));
      assert.equal(ours.length, 3, `${lang} comparison table: NFC.cool should have 3 region-aware prices (yearly, two seats, monthly)`);
      for (const cells of rows) {
        for (const cell of cells.slice(1)) assert.doesNotMatch(cell, /data-price=/, `${lang} comparison table: a competitor has a region-aware price`);
      }
    }
  }
});

// /business-card/pages/ is live but unlisted until Pages ships in the apps (spec 2026-11-18).
test('the Pages page is built, unlisted and priced', { skip: !built }, () => {
  const path = 'business-card/pages/index.html';
  assert.ok(existsSync(join(site, path)), 'no /business-card/pages/');
  const html = read(path);
  assert.match(html, /<meta name="robots" content="noindex, follow"\/>/);
  for (const file of readdirSync(site).filter(f => /^sitemap.*\.xml$/.test(f))) {
    assert.ok(!read(file).includes('/business-card/pages/'), `${file} lists the unlisted page`);
  }
  if (existsSync(join(site, 'llms.txt'))) assert.ok(!read('llms.txt').includes('/business-card/pages/'), 'llms.txt lists it');
  const linkers = htmlFiles().filter(f => !f.includes('/business-card/pages/'))
    .filter(f => /href="(https:\/\/nfc\.cool)?\/business-card\/pages\/?["?#]/.test(readFileSync(f, 'utf8')));
  assert.deepEqual(linkers, [], 'another page links to it');

  const table = html.split('class="feature-pricing-table"')[1]?.split('</table>')[0] ?? '';
  const columns = [...table.split('</thead>')[0].matchAll(/platform-pill-label">([^<]*)</g)].map(m => m[1]);
  assert.deepEqual(columns, ['Free', 'Page', 'Page Plus', 'Page Pro']);
  for (const product of ['page', 'page_pro', 'page_ordering']) assert.match(html, new RegExp(`data-price="${product}"`), product);
  assert.match(html, /href="https:\/\/business\.nfc\.cool\/org\/start\/page\/\?src=web-business-card-pages-en"/);
  assert.match(html, /<script type="module" src="\/pages\/make-page\.mjs"><\/script>/);
  assert.ok(!html.includes('Page Ordering'), 'legacy plan name');
});

test('every page loads partner-visit.mjs once (a partner\'s ?p goes on to every page), standalone ones and the Wi-Fi page never', { skip: !built }, () => {
  for (const path of htmlFiles()) {
    const html = readFileSync(path, 'utf8');
    if (!html.includes('</body>')) continue;
    const count = html.split('/partners/partner-visit.mjs').length - 1;
    assert.equal(count, html.includes('<head data-standalone') || /(^|\/)wifi\/index\.html$/.test(path) ? 0 : 1, `${path} loads partner-visit.mjs ${count} times`);
  }
});

test('the Teams page\'s Start a team buttons carry data-team-start', { skip: !built }, () => {
  for (const path of ['business-card/teams/index.html', 'de/business-card/teams/index.html', 'business-card/index.html']) {
    const html = read(path);
    const starts = [...html.matchAll(/<a href="https:\/\/business\.nfc\.cool\/org\/start\/(?:\?[^"]*)?"([^>]*)>/g)];
    assert.ok(starts.length > 0, `${path} has no Start a team button`);
    for (const [, rest] of starts) assert.match(rest, /data-team-start/, `${path}: a Start a team link without data-team-start`);
  }
});

// SiteKit's language redirect used to drop the query: a partner's ?p (and any campaign query) was
// lost when a German or Portuguese browser was sent on to /de/ or /pt/ (LanguageRedirectQueryProcessor).
test('the language redirect keeps the query and the hash on every page', { skip: !built }, () => {
  let redirects = 0;
  for (const path of htmlFiles()) {
    const html = readFileSync(path, 'utf8');
    if (!html.includes('location.replace(')) continue;
    assert.doesNotMatch(html, /location\.replace\('\/' \+ preferred \+ location\.pathname\)/, `${path} drops the query`);
    if (html.includes("location.replace('/' + preferred + location.pathname + location.search + location.hash)")) redirects += 1;
  }
  assert.ok(redirects > 50, `only ${redirects} pages carry the redirect that keeps the query`);
  assert.match(read('business-card/teams/index.html'), /location\.pathname \+ location\.search \+ location\.hash\)/);
});
