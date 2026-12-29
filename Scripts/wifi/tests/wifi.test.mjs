// The Wi-Fi page: the link format it shares with the iOS app, one page per language, and that the
// page's scripts pass the password on to no one.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { readNetwork } from '../../../Content/StaticFiles/wifi/link.mjs';
import { wifiQrText } from '../../../Content/StaticFiles/tools/wifi.mjs';

const root = new URL('../../../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const { valid, readable, unreadable } = JSON.parse(read('Scripts/wifi/fixtures/wifi-links.json'));
const LANGUAGES = ['en', 'de', 'ja', 'pt', 'zh', 'id', 'es', 'fr', 'ar', 'it', 'tr', 'ru', 'uk', 'ko'];

for (const { name, network, query } of valid) {
  test(`reads: ${name}`, () => {
    assert.deepEqual(readNetwork({ search: `?${query}` }), network);
  });
}

for (const { name, url, ssid, password, security } of readable) {
  test(`reads: ${name}`, () => assert.deepEqual(readNetwork(new URL(url)), { ssid, password, security, hidden: false }));
}

for (const { name, url } of unreadable) {
  test(`refuses: ${name}`, () => assert.equal(readNetwork(new URL(url)), null));
}

test('the QR code joins the same network', () => {
  const network = readNetwork({ search: '?s=Caf%C3%A9%3B1&p=a%3Ab%2Cc%22d%5Ce&h=1' });
  assert.equal(wifiQrText(network), 'WIFI:T:WPA;S:Café\\;1;P:a\\:b\\,c\\"d\\\\e;H:true;;');
  assert.equal(wifiQrText(readNetwork({ search: '?s=Lobby&t=open' })), 'WIFI:T:nopass;S:Lobby;;');
});

test('a page in every language with every part the script fills', () => {
  const parts = [...read('Content/StaticFiles/wifi/wifi.mjs').matchAll(/at\('([\w-]+)'\)/g)].map((m) => m[1]);
  assert.ok(parts.length > 5);
  for (const lang of LANGUAGES) {
    const md = read(`Content/Pages/Wifi${lang === 'en' ? '' : `.${lang}`}.md`);
    for (const part of parts) assert.ok(md.includes(`data-${part}`), `${lang}: data-${part}`);
    assert.equal(md.split('<bdi data-network-name></bdi>').length, 3, `${lang}: the hint and the QR caption name the network`);
    for (const word of ['data-copied="', 'data-copy-failed="', 'id="wifi"', 'id="wifi-empty"']) assert.ok(md.includes(word), `${lang}: ${word}`);
    assert.ok(md.includes(`ct=web-wifi-${lang}&`) && md.includes(`utm_campaign%3Dweb-wifi-${lang}"`), `${lang}: campaign`);
  }
});

test('the page scripts send and store nothing', () => {
  for (const file of readdirSync(new URL('Content/StaticFiles/wifi/', root))) {
    const text = read(`Content/StaticFiles/wifi/${file}`);
    for (const banned of ['fetch(', 'XMLHttpRequest', 'sendBeacon', 'WebSocket', 'document.cookie', 'localStorage', 'sessionStorage', 'console.']) {
      assert.ok(!text.includes(banned), `${file} contains ${banned}`);
    }
  }
});

test('iOS may open the App Clip and the app for these links', () => {
  const aasa = JSON.parse(read('Content/StaticFiles/.well-known/apple-app-site-association'));
  assert.ok(aasa.appclips.apps.includes('FMXL9R3NPC.de.nicolo-stanciu.nfcing.Clip'));
  const app = aasa.applinks.details.find((d) => d.appID === 'FMXL9R3NPC.de.nicolo-stanciu.nfcing');
  assert.ok(!app.paths.some((p) => p.startsWith('NOT') && p.includes('wifi')));
});
