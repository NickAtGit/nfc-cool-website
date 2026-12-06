import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { wifiEscape, wifiQrText } from '../../../Content/StaticFiles/tools/wifi.mjs';
import { compare, digitalPerYear, normalize, paperPerYear, QUALITY_PRICES, qualityFor } from '../../../Content/StaticFiles/tools/costs.mjs';
import { priceFor } from '../../../Content/StaticFiles/prices/prices.mjs';

const prices = JSON.parse(readFileSync(new URL('../../../Content/StaticFiles/prices/prices.json', import.meta.url), 'utf8'));

// --- Wi-Fi QR ----------------------------------------------------------------
test('a WPA network writes type, name and password, ending in two semicolons', () => {
  assert.equal(wifiQrText({ ssid: 'Cafe', password: 'secret123' }), 'WIFI:T:WPA;S:Cafe;P:secret123;;');
});

test('the reserved characters are escaped, so a password with ; still works', () => {
  assert.equal(wifiEscape('a;b,c:d"e\\f'), 'a\\;b\\,c\\:d\\"e\\\\f');
  assert.equal(wifiQrText({ ssid: 'My;Net', password: 'p:w', security: 'wpa' }), 'WIFI:T:WPA;S:My\\;Net;P:p\\:w;;');
});

test('an open network has no password field, a hidden one says so', () => {
  assert.equal(wifiQrText({ ssid: 'Guest', password: 'ignored', security: 'open' }), 'WIFI:T:nopass;S:Guest;;');
  assert.equal(wifiQrText({ ssid: 'Lab', password: 'x', security: 'wep', hidden: true }), 'WIFI:T:WEP;S:Lab;P:x;H:true;;');
});

// --- Paper vs digital ---------------------------------------------------------
const seatA = (() => {
  const month = priceFor(prices, 'seat', 'month', 'US').amount;
  const year = priceFor(prices, 'seat', 'year', 'US').amount;
  return { month, year };
})();

test('the seat price comes from prices.json: $5 a month or $50 a year in the US', () => {
  assert.deepEqual(seatA, { month: 5, year: 50 });
});

test('paper counts every box, reprints included', () => {
  assert.equal(paperPerYear({ people: 10, boxes: 1, boxPrice: 45, reprints: 2 }), 540);
  assert.equal(paperPerYear({ people: 10, boxes: 0.5, boxPrice: 40, reprints: 0 }), 200);
});

test('digital is seats times the yearly price, or twelve months', () => {
  assert.equal(digitalPerYear(10, seatA, 'year'), 500);
  assert.equal(digitalPerYear(10, seatA, 'month'), 600);
  assert.equal(digitalPerYear(1, seatA, 'year'), 100, 'a team is at least two seats');
});

test('the comparison is honest both ways and names the break-even', () => {
  const cheaper = compare({ people: 10, boxes: 1, boxPrice: 45, reprints: 2 }, seatA, 'year');
  assert.equal(cheaper.saving, 40);
  assert.equal(cheaper.saving3, 120);
  const dearer = compare({ people: 10, boxes: 1, boxPrice: 20, reprints: 0 }, seatA, 'year');
  assert.equal(dearer.saving, -300, 'when paper is cheaper, the tool says so');
  assert.equal(dearer.breakEvenBoxes, 2.5);
  assert.equal(compare({ people: 5, boxes: 1, boxPrice: 0, reprints: 0 }, seatA, 'year').breakEvenBoxes, null);
});

test('inputs are clamped to sane numbers', () => {
  assert.deepEqual(normalize({ people: '-3', boxes: 'abc', boxPrice: '12.5', reprints: '1.6' }), { people: 2, boxes: 0, boxPrice: 12.5, reprints: 2 });
});

test('the quality presets climb, and a typed price that matches one selects it', () => {
  assert.ok(QUALITY_PRICES.basic < QUALITY_PRICES.mid && QUALITY_PRICES.mid < QUALITY_PRICES.high);
  assert.equal(qualityFor(QUALITY_PRICES.high), 'high');
  assert.equal(qualityFor('50'), 'mid');
  assert.equal(qualityFor(37), 'custom');
});

test('the page starts on the high-quality preset', () => {
  const page = readFileSync(new URL('../../../Content/Pages/ToolsCardCost.md', import.meta.url), 'utf8');
  const price = Number(/data-k="boxPrice" value="(\d+)"/.exec(page)[1]);
  assert.equal(qualityFor(price), 'high');
  assert.match(page, /data-quality="high"[^>]*aria-pressed="true"/);
});
