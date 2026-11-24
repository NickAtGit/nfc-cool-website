import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  countryFromLanguage, tierFor, currencyFor, priceFor, formatPrice, visitorCountry, applyRegionPrices,
  COUNTRY_URL, COUNTRY_WAIT_MS, isTeamProduct,
} from '../../../Content/StaticFiles/prices/prices.mjs';

// The table is copied by hand from the service (web/page_plan/tiers.py). These tests pin it to
// the service's rules, so a wrong copy fails here instead of showing a visitor a wrong price.
const data = JSON.parse(readFileSync(
  new URL('../../../Content/StaticFiles/prices/prices.json', import.meta.url), 'utf8'));

// tiers.charm: the highest price ending in 9 cents that is not above the amount (in cents).
const charm = cents => Math.floor((cents - 9) / 10) * 10 + 9;
const cents = s => Math.round(Number(s) * 100);
const LEVELS = ['page', 'page_pro', 'page_ordering'];

test('amounts follow the service rules', () => {
  for (const level of LEVELS) {
    for (const interval of ['month', 'year']) {
      const a = cents(data.amounts[level].A[interval]);
      assert.equal(cents(data.amounts[level].B[interval]), charm(a * 0.7), `${level} B ${interval}`);
      assert.equal(cents(data.amounts[level].C[interval]), charm(a * 0.4), `${level} C ${interval}`);
      for (const tier of ['A', 'B', 'C']) {
        const own = cents(data.amounts[level][tier][interval]);
        assert.equal(cents(data.amounts[`team_${level}`][tier][interval]), charm(own * 0.8), `team_${level} ${tier} ${interval}`);
      }
    }
  }
  assert.equal(data.amounts.page.B.month, '3.49');
  assert.equal(data.amounts.page.C.month, '1.99');
  assert.equal(data.amounts.team_page.A.month, '3.99');
  assert.equal(data.amounts.page_pro.A.month, '14.99');
  assert.equal(data.amounts.page_ordering.A.year, '399.99');
  assert.equal(data.amounts.seat.B.year, '35.00');
  assert.equal(data.baseCurrency.page, 'eur');
  assert.equal(data.baseCurrency.seat, 'usd');
});

test('countryFromLanguage reads only the region subtag, like the service', () => {
  assert.equal(countryFromLanguage('de-AT'), 'AT');
  assert.equal(countryFromLanguage('pt_BR'), 'BR');
  assert.equal(countryFromLanguage('en'), null);
  assert.equal(countryFromLanguage(''), null);
  assert.equal(countryFromLanguage(undefined), null);
});

test('tierFor', () => {
  assert.equal(tierFor(data, 'PT'), 'B');
  assert.equal(tierFor(data, 'ES'), 'A');
  assert.equal(tierFor(data, 'IT'), 'A');
  assert.equal(tierFor(data, 'IN'), 'C');
  assert.equal(tierFor(data, null), 'A');
});

test('currencyFor falls back to the product base currency, like guess_currency', () => {
  assert.equal(currencyFor(data, 'page', 'CH'), 'eur');
  assert.equal(currencyFor(data, 'seat', 'CH'), 'usd');
  assert.equal(currencyFor(data, 'seat', 'DE'), 'eur');
  assert.equal(currencyFor(data, 'page', 'GB'), 'gbp');
  assert.equal(currencyFor(data, 'page', 'US'), 'usd');
  assert.equal(currencyFor(data, 'page', 'BR'), 'eur');
  assert.equal(currencyFor(data, 'page', null), 'eur');
});

test('priceFor', () => {
  assert.deepEqual(priceFor(data, 'page', 'month', 'PT'), { amount: 3.49, currency: 'eur' });
  assert.deepEqual(priceFor(data, 'seat', 'year', 'US', 2), { amount: 100, currency: 'usd' });
  assert.deepEqual(priceFor(data, 'seat', 'saving', 'US'), { amount: 10, currency: 'usd' });
  assert.deepEqual(priceFor(data, 'page', 'month', null), { amount: 4.99, currency: 'eur' });
});

test('formatPrice uses the shared per-language format, the same one the build uses', () => {
  assert.equal(formatPrice(data, 4.99, 'eur', 'en'), '€4.99');
  assert.equal(formatPrice(data, 50, 'usd', 'en'), '$50');
  assert.equal(formatPrice(data, 4.99, 'eur', 'de'), '4,99\u00A0€');
  assert.equal(formatPrice(data, 50, 'usd', 'ja'), '$50');
  assert.equal(formatPrice(data, 50, 'usd', 'de'), '50\u00A0$', 'German puts every symbol after');
  assert.equal(formatPrice(data, 50, 'usd', 'es'), '$50', 'as the Spanish pages write dollars');
  assert.equal(formatPrice(data, 4.99, 'eur', 'es'), '4,99\u00A0€', 'but euros go after the number');
  assert.equal(formatPrice(data, 50, 'usd', 'ar'), '$٥٠', 'as the Arabic pages write it');
  assert.equal(formatPrice(data, 3.49, 'gbp', 'fr'), '3,49\u00A0£');
  const ar = formatPrice(data, 4.99, 'eur', 'ar');
  assert.doesNotMatch(ar, /[0-9]/);
  assert.match(ar, /\u066B/);
  assert.equal(formatPrice(data, 4.99, 'eur', 'xx'), '€4.99', 'an unknown language formats like English');
  assert.equal(formatPrice(data, 4.99, 'eur', 'pt-PT'), '4,99\u00A0€', '<html lang> carries a region');
});

test('every site language has a price format', () => {
  const site = readFileSync(new URL('../../../SiteConfig.yaml', import.meta.url), 'utf8');
  const others = site.match(/languages:\s*\[([^\]]*)\]/)[1].split(',').map(s => s.trim().replace(/"/g, ''));
  const languages = ['en', ...others];
  assert.ok(languages.length >= 13, `read ${languages.length} languages from SiteConfig.yaml`);
  for (const lang of languages) assert.ok(data.formats[lang], `no price format for ${lang}`);
});

// The visitor's country: the service's answer from the IP (business.nfc.cool/prices/country/,
// DB-IP Lite) within COUNTRY_WAIT_MS, else the browser's language region, as before.
const answer = body => async () => ({ ok: true, json: async () => body });

test('visitorCountry asks the service first', async () => {
  let asked;
  const fetchFn = async (url, init) => { asked = { url, init }; return { ok: true, json: async () => ({ country: 'BR' }) }; };
  assert.equal(await visitorCountry(fetchFn, 'de-AT'), 'BR');
  assert.equal(asked.url, 'https://business.nfc.cool/prices/country/');
  assert.equal(COUNTRY_URL, 'https://business.nfc.cool/prices/country/');
  assert.equal(asked.init.credentials, 'omit', 'no cookies to the service');
});

test('visitorCountry falls back to the language region', async () => {
  assert.equal(await visitorCountry(answer({ country: null }), 'de-AT'), 'AT', 'unknown IP');
  assert.equal(await visitorCountry(async () => { throw new Error('offline'); }, 'pt-BR'), 'BR', 'rejected');
  assert.equal(await visitorCountry(async () => ({ ok: false, status: 500 }), 'de-CH'), 'CH', 'an error status');
  assert.equal(await visitorCountry(answer({ country: '<b>' }), 'fr-FR'), 'FR', 'not a country code');
  assert.equal(await visitorCountry(undefined, 'fr-BE'), 'BE', 'no fetch at all');
  assert.equal(await visitorCountry(async () => { throw new Error('x'); }, 'en'), null);
  assert.equal(await visitorCountry(answer({ country: 'gb' }), 'en'), 'GB', 'upper-cased');
});

test('visitorCountry gives up after the wait', async () => {
  assert.equal(COUNTRY_WAIT_MS, 1500);
  let signal;
  const never = (url, init) => { signal = init.signal; return new Promise(() => {}); };
  const started = Date.now();
  assert.equal(await visitorCountry(never, 'it-IT', 30), 'IT');
  assert.ok(Date.now() - started < 1000);
  if (signal) assert.equal(signal.aborted, true, 'the late request is cancelled');
});

test('currencyFor with creem: Creem sells in USD where Stripe charges dollars, else EUR', () => {
  assert.equal(currencyFor(data, 'seat', 'GB', { creem: true }), 'eur', 'no GBP on Creem');
  assert.equal(currencyFor(data, 'seat', 'US', { creem: true }), 'usd');
  assert.equal(currencyFor(data, 'seat', 'DE', { creem: true }), 'eur');
  assert.equal(currencyFor(data, 'seat', 'BR', { creem: true }), 'usd', 'the seat sells in dollars there');
  assert.equal(currencyFor(data, 'seat', null, { creem: true }), 'usd');
  assert.equal(currencyFor(data, 'page', 'GB', { creem: true }), 'eur');
  assert.equal(currencyFor(data, 'page', 'GB', { creem: false }), 'gbp');
  assert.equal(currencyFor(data, 'seat', 'GB'), 'gbp', 'not a partner visit: as Stripe charges');
});

test('priceFor with creem keeps the tier and changes only the currency', () => {
  assert.deepEqual(priceFor(data, 'seat', 'month', 'GB', 2, { creem: true }), { amount: 10, currency: 'eur' });
  assert.deepEqual(priceFor(data, 'seat', 'month', 'GB', 2), { amount: 10, currency: 'gbp' });
});

// A tiny DOM: what applyRegionPrices touches.
function fakeRoot(spans, lang = 'en') {
  const els = spans.map(([product, interval, quantity]) => {
    const attrs = { 'data-price': product, 'data-interval': interval };
    if (quantity) attrs['data-quantity'] = String(quantity);
    return { textContent: '', getAttribute: name => attrs[name] ?? null };
  });
  return { documentElement: { lang }, querySelectorAll: () => els, els };
}

test('applyRegionPrices writes the country\'s price, in Creem\'s currency for a partner visit', () => {
  const root = fakeRoot([['seat', 'month', 2], ['seat', 'year']]);
  applyRegionPrices(root, data, 'GB');
  assert.deepEqual(root.els.map(e => e.textContent), ['£10', '£50']);
  applyRegionPrices(root, data, 'GB', { creem: true });
  assert.deepEqual(root.els.map(e => e.textContent), ['€10', '€50']);
  applyRegionPrices(root, data, null);
  assert.deepEqual(root.els.map(e => e.textContent), ['$10', '$50']);
});

test('Creem currency only on team products: a Page plan on the same page stays as Stripe charges it', () => {
  for (const p of ['seat', 'team_page', 'team_page_pro', 'team_page_ordering']) assert.equal(isTeamProduct(p), true, p);
  for (const p of ['page', 'page_pro', 'page_ordering']) assert.equal(isTeamProduct(p), false, p);
  const root = fakeRoot([['seat', 'month'], ['team_page', 'month'], ['page', 'month']]);
  applyRegionPrices(root, data, 'GB', { creem: true });
  assert.deepEqual(root.els.map(e => e.textContent), ['€5', '€3.99', '£4.99']);
});
