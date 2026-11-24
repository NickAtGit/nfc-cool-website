import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { codeFrom, isPartnerVisit, withCode, carryCode } from '../../../Content/StaticFiles/partners/partner-visit.mjs';

// The nfc.cool share link (service spec 2026-11-24, "Link only, no cookies"):
// /business-card/teams/?p=<code> keeps the code only in the address. Every link to another
// nfc.cool page and to business.nfc.cool's /org/start/ and /org/login/ gets the same p; the
// browser stores nothing.
const PAGE = 'https://nfc.cool/business-card/teams/?p=abc123';

function link(attrs) {
  return {
    attrs: { ...attrs },
    getAttribute(n) { return n in this.attrs ? this.attrs[n] : null; },
    setAttribute(n, v) { this.attrs[n] = String(v); },
    hasAttribute(n) { return n in this.attrs; },
  };
}

function root(links) {
  return {
    querySelectorAll(selector) {
      assert.equal(selector, 'a[href]');
      return links;
    },
  };
}

test('the module stores nothing: no storage or cookie is touched', () => {
  const source = readFileSync(new URL('../../../Content/StaticFiles/partners/partner-visit.mjs', import.meta.url), 'utf8');
  for (const word of ['localStorage', 'sessionStorage', 'indexedDB', 'document.cookie', 'setItem', 'getItem']) {
    assert.ok(!source.includes(word), `partner-visit.mjs mentions ${word}`);
  }
  const trap = name => ({ get() { throw new Error(`${name} touched`); }, configurable: true });
  Object.defineProperty(globalThis, 'localStorage', trap('localStorage'));
  Object.defineProperty(globalThis, 'sessionStorage', trap('sessionStorage'));
  try {
    const start = link({ href: 'https://business.nfc.cool/org/start/', 'data-team-start': '' });
    assert.equal(carryCode(root([start]), 'abc123', PAGE), 1);
    assert.equal(isPartnerVisit('?p=abc123'), true);
  } finally {
    delete globalThis.localStorage;
    delete globalThis.sessionStorage;
  }
});

test('codeFrom and isPartnerVisit read only the address', () => {
  assert.equal(codeFrom('?p=abc123'), 'abc123');
  assert.equal(codeFrom('?x=1&p=Zz_9-y'), 'Zz_9-y');
  assert.equal(isPartnerVisit('?p=abc123'), true);
  assert.equal(isPartnerVisit(''), false);
  assert.equal(isPartnerVisit('?lang=de'), false);
  for (const bad of ['?p=abc', '?p=' + 'a'.repeat(41), '?p=a%2Fb12', '?p=abc%20123', '?p=<script>', '?p=', '?p=../x1']) {
    assert.equal(codeFrom(bad), null, bad);
    assert.equal(isPartnerVisit(bad), false, bad);
  }
});

test('links to other nfc.cool pages get p, written as they were', () => {
  assert.equal(withCode('/business-card/pricing/', 'abc123', PAGE), '/business-card/pricing/?p=abc123');
  assert.equal(withCode('../features/', 'abc123', PAGE), '/business-card/features/?p=abc123');
  assert.equal(withCode('https://nfc.cool/de/business-card/teams/', 'abc123', PAGE), 'https://nfc.cool/de/business-card/teams/?p=abc123');
  assert.equal(withCode('https://www.nfc.cool/', 'abc123', PAGE), 'https://www.nfc.cool/?p=abc123');
  assert.equal(withCode('https://nfc.cool/pt/', 'abc123', 'http://localhost:8080/?p=abc123'), 'https://nfc.cool/pt/?p=abc123');
  assert.equal(withCode('/blog/', 'abc123', 'http://localhost:8080/?p=abc123'), '/blog/?p=abc123');
});

test('existing query and hash are kept, and an older p is replaced', () => {
  assert.equal(withCode('/business-card/pricing/?plan=team#seats', 'abc123', PAGE), '/business-card/pricing/?plan=team&p=abc123#seats');
  assert.equal(withCode('/business-card/?p=old-one&x=1', 'abc123', PAGE), '/business-card/?p=abc123&x=1');
  assert.equal(withCode('https://business.nfc.cool/org/login/?next=%2Forg%2F#top', 'abc123', PAGE),
    'https://business.nfc.cool/org/login/?next=%2Forg%2F&p=abc123#top');
});

test('Start a team and Log in on business.nfc.cool get p, straight to the page', () => {
  assert.equal(withCode('https://business.nfc.cool/org/start/', 'abc123', PAGE), 'https://business.nfc.cool/org/start/?p=abc123');
  assert.equal(withCode('https://business.nfc.cool/org/login/', 'abc123', PAGE), 'https://business.nfc.cool/org/login/?p=abc123');
});

test('the demo on business.nfc.cool gets p: its teams and the guided tour', () => {
  assert.equal(withCode('https://business.nfc.cool/demo/', 'abc123', PAGE), 'https://business.nfc.cool/demo/?p=abc123');
  assert.equal(withCode('https://business.nfc.cool/demo/tour/', 'abc123', PAGE), 'https://business.nfc.cool/demo/tour/?p=abc123');
  assert.equal(withCode('https://business.nfc.cool/demo/estate/?x=1#top', 'abc123', PAGE), 'https://business.nfc.cool/demo/estate/?x=1&p=abc123#top');
  assert.equal(withCode('https://business.nfc.cool/demo', 'abc123', PAGE), 'https://business.nfc.cool/demo?p=abc123');
});

test('other sites, other business.nfc.cool pages, mailto, tel, anchors and files keep their address', () => {
  for (const href of [
    'https://apps.apple.com/app/id123', 'https://example.com/', 'http://nfc.cool.evil.com/',
    'https://business.nfc.cool/partners/join/', 'https://business.nfc.cool/demonstration/',
    'https://business.nfc.cool/org/start/page/', 'https://business.nfc.cool/org/',
    'mailto:hello@nfc.cool', 'tel:+351000000', 'javascript:void(0)', '#pricing', '', '   ',
    '/files/brochure.pdf', '/images/logo.png', '/downloads/kit.zip', '/card.vcf', 'https://nfc.cool/kit/Logo.SVG',
  ]) {
    assert.equal(withCode(href, 'abc123', PAGE), null, href);
  }
});

test('carryCode changes only the links that should carry p, and never with a bad code', () => {
  const start = link({ href: 'https://business.nfc.cool/org/start/', 'data-team-start': '' });
  const login = link({ href: 'https://business.nfc.cool/org/login/' });
  const pricing = link({ href: '/business-card/pricing/#teams' });
  const lang = link({ href: 'https://nfc.cool/de/business-card/teams/', hreflang: 'de' });
  const store = link({ href: 'https://apps.apple.com/app/id123' });
  const join = link({ href: 'https://business.nfc.cool/partners/join/' });
  const download = link({ href: '/business-card/teams/', download: '' });
  const all = [start, login, pricing, lang, store, join, download];

  assert.equal(carryCode(root(all), '<bad>', PAGE), 0);
  assert.equal(carryCode(root(all), null, PAGE), 0);
  assert.equal(start.getAttribute('href'), 'https://business.nfc.cool/org/start/');

  assert.equal(carryCode(root(all), 'abc123', PAGE), 4);
  assert.equal(start.getAttribute('href'), 'https://business.nfc.cool/org/start/?p=abc123');
  assert.equal(login.getAttribute('href'), 'https://business.nfc.cool/org/login/?p=abc123');
  assert.equal(pricing.getAttribute('href'), '/business-card/pricing/?p=abc123#teams');
  assert.equal(lang.getAttribute('href'), 'https://nfc.cool/de/business-card/teams/?p=abc123');
  assert.equal(store.getAttribute('href'), 'https://apps.apple.com/app/id123');
  assert.equal(join.getAttribute('href'), 'https://business.nfc.cool/partners/join/');
  assert.equal(download.getAttribute('href'), '/business-card/teams/');

  assert.equal(carryCode(root(all), 'abc123', PAGE), 0, 'a second pass changes nothing');
});

test('carryCode on a link added later (the language menu) changes that link itself', () => {
  const item = link({ href: 'https://nfc.cool/pt/business-card/teams/' });
  item.matches = selector => selector === 'a[href]';
  item.querySelectorAll = () => [];
  assert.equal(carryCode(item, 'abc123', PAGE), 1);
  assert.equal(item.getAttribute('href'), 'https://nfc.cool/pt/business-card/teams/?p=abc123');
});
