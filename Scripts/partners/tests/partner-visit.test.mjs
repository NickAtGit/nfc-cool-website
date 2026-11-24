import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  KEY, codeFrom, visitCode, rememberPartner, partnerCode, rewriteStartLinks, isPartnerVisit, startUrl,
} from '../../../Content/StaticFiles/partners/partner-visit.mjs';

// The nfc.cool share link (service spec 2026-11-24, "5. nfc.cool share link"):
// /business-card/teams/?p=<code> keeps the code for 30 days, and every "Start a team" button then
// goes through the partner's link on business.nfc.cool, which remembers the partner there.
const DAY = 24 * 3600 * 1000;
const t = Date.UTC(2026, 10, 24, 12);

function memory() {
  const items = new Map();
  return {
    items,
    getItem: k => (items.has(k) ? items.get(k) : null),
    setItem: (k, v) => { items.set(k, String(v)); },
    removeItem: k => { items.delete(k); },
  };
}

const throwing = {
  getItem() { throw new Error('SecurityError'); },
  setItem() { throw new Error('QuotaExceededError'); },
  removeItem() { throw new Error('SecurityError'); },
};

test('a p code is kept for 30 days', () => {
  const mem = memory();
  assert.equal(KEY, 'nfc_partner_visit');
  assert.equal(rememberPartner('?p=abc123', mem, t), 'abc123');
  assert.ok(mem.items.has('nfc_partner_visit'));
  assert.equal(partnerCode(mem, t + 29 * DAY), 'abc123');
  assert.equal(partnerCode(mem, t + 31 * DAY), null);
});

test('the newest link wins, and a visit without p keeps the code', () => {
  const mem = memory();
  rememberPartner('?p=abc123', mem, t);
  assert.equal(rememberPartner('', mem, t + DAY), null);
  assert.equal(rememberPartner('?lang=de', mem, t + DAY), null);
  assert.equal(partnerCode(mem, t + DAY), 'abc123');
  rememberPartner('?x=1&p=Zz_9-y', mem, t + 2 * DAY);
  assert.equal(partnerCode(mem, t + 2 * DAY), 'Zz_9-y');
});

test('bad codes are ignored', () => {
  const mem = memory();
  rememberPartner('?p=good-one', mem, t);
  for (const bad of ['?p=abc', '?p=' + 'a'.repeat(41), '?p=a%2Fb12', '?p=abc%20123', '?p=<script>', '?p=', '?p=../x1']) {
    assert.equal(rememberPartner(bad, mem, t + DAY), null, bad);
  }
  assert.equal(partnerCode(mem, t + DAY), 'good-one');
  mem.setItem(KEY, '{"code":"<b>x</b>","at":' + t + '}');
  assert.equal(partnerCode(mem, t), null, 'a tampered value');
  mem.setItem(KEY, 'not json');
  assert.equal(partnerCode(mem, t), null);
  mem.setItem(KEY, '{"code":"abc123","at":' + (t + DAY) + '}');
  assert.equal(partnerCode(mem, t), null, 'a time in the future');
});

test('storage that throws, or none, never throws', () => {
  assert.equal(rememberPartner('?p=abc123', throwing, t), null);
  assert.equal(partnerCode(throwing, t), null);
  assert.equal(isPartnerVisit(throwing, t), false);
  assert.equal(rememberPartner('?p=abc123', null, t), null);
  assert.equal(partnerCode(null, t), null);
  assert.equal(codeFrom('?p=abc123'), 'abc123', 'the page itself still follows a fresh code');
  assert.equal(codeFrom('?p=ab'), null);
});

test('isPartnerVisit', () => {
  const mem = memory();
  assert.equal(isPartnerVisit(mem, t), false);
  rememberPartner('?p=abc123', mem, t);
  assert.equal(isPartnerVisit(mem, t + DAY), true);
  assert.equal(isPartnerVisit(mem, t + 31 * DAY), false);
});

function link(attrs) {
  return { attrs: { ...attrs }, getAttribute(n) { return this.attrs[n] ?? null; }, setAttribute(n, v) { this.attrs[n] = String(v); } };
}

test('rewriteStartLinks sends only the [data-team-start] buttons through the partner link', () => {
  const start = link({ href: 'https://business.nfc.cool/org/start/', 'data-team-start': '' });
  const other = link({ href: 'https://business.nfc.cool/partners/join/' });
  const root = {
    querySelectorAll(selector) {
      assert.equal(selector, '[data-team-start]');
      return [start];
    },
    all: [start, other],
  };
  assert.equal(startUrl('abc123'), 'https://business.nfc.cool/partners/r/abc123/?next=/org/start/');
  assert.equal(rewriteStartLinks(root, 'abc123'), 1);
  assert.equal(start.getAttribute('href'), 'https://business.nfc.cool/partners/r/abc123/?next=/org/start/');
  assert.equal(other.getAttribute('href'), 'https://business.nfc.cool/partners/join/');
  assert.equal(rewriteStartLinks(root, '<bad>'), 0, 'never a code that is not one');
  assert.equal(rewriteStartLinks(root, null), 0);
});

test('visitCode: a fresh p counts even where the browser keeps nothing', () => {
  assert.equal(visitCode('?p=abc123', throwing, t), 'abc123');
  assert.equal(visitCode('?p=abc123', null, t), 'abc123');
  assert.equal(visitCode('', throwing, t), null);
  const mem = memory();
  rememberPartner('?p=kept-one', mem, t);
  assert.equal(visitCode('', mem, t + DAY), 'kept-one');
  assert.equal(visitCode('?p=newer1', mem, t + DAY), 'newer1');
  assert.equal(visitCode('?p=<bad>', mem, t + DAY), 'kept-one');
});
