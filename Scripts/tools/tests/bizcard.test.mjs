import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  vcardEscape, normalizeUrl, contactVcard, byteLength, qrSvg, escapeHtml, safeColor, signatureHtml, signatureText,
} from '../../../Content/StaticFiles/tools/bizcard.mjs';
import qrcode from '../../../Content/StaticFiles/tools/qrcode.mjs';

test('vCard text values escape the characters RFC 2426 reserves', () => {
  assert.equal(vcardEscape('Smith, Jones; & Co\\Ltd'), 'Smith\\, Jones\\; & Co\\\\Ltd');
  assert.equal(vcardEscape('line one\nline two'), 'line one\\nline two');
});

test('a minimal contact writes N and FN and nothing it was not given', () => {
  const v = contactVcard({ first: 'Ada', last: 'Lovelace' });
  assert.equal(v, 'BEGIN:VCARD\r\nVERSION:3.0\r\nN:Lovelace;Ada;;;\r\nFN:Ada Lovelace\r\nEND:VCARD');
});

test('a full contact carries every field, websites get https://', () => {
  const v = contactVcard({
    first: 'Ada', last: 'Lovelace', org: 'Analytical, Ltd', title: 'Engineer', mobile: '+44 20 1234',
    work: '+44 20 9999', email: 'ada@example.com', url: 'example.com', street: '1 Main St', city: 'London',
    zip: 'NW1', country: 'UK', note: 'Met at the Expo',
  });
  for (const line of ['ORG:Analytical\\, Ltd', 'TITLE:Engineer', 'TEL;TYPE=CELL:+44 20 1234', 'TEL;TYPE=WORK:+44 20 9999',
    'EMAIL;TYPE=INTERNET:ada@example.com', 'URL:https://example.com', 'ADR;TYPE=WORK:;;1 Main St;London;;NW1;UK', 'NOTE:Met at the Expo']) {
    assert.ok(v.split('\r\n').includes(line), line);
  }
});

test('the vendored QR encoder carries a UTF-8 vCard and reads back the right size', () => {
  const v = contactVcard({ first: 'Zoë', last: 'Müller', email: 'zoe@example.com' });
  const q = qrcode(0, 'M');
  q.addData(v);
  q.make();
  assert.ok(q.getModuleCount() >= 21);
  assert.equal(byteLength('Zoë'), 4);
});

test('the QR SVG has a quiet zone and one path', () => {
  const svg = qrSvg((r, c) => r === c, 3, { margin: 4, label: 'A <b> code' });
  assert.match(svg, /viewBox="0 0 11 11"/);
  assert.match(svg, /M4 4h1v1h-1z/);
  assert.match(svg, /aria-label="A &lt;b&gt; code"/);
  assert.equal((svg.match(/<path/g) || []).length, 1);
});

test('normalizeUrl adds https:// only when there is no scheme', () => {
  assert.equal(normalizeUrl('nfc.cool'), 'https://nfc.cool');
  assert.equal(normalizeUrl('http://nfc.cool'), 'http://nfc.cool');
  assert.equal(normalizeUrl('  '), '');
});

test('the signature escapes every field and refuses script links', () => {
  const html = signatureHtml({
    name: '<img src=x onerror=alert(1)>', title: 'CEO', org: 'A & B', email: 'a@b.co',
    website: 'javascript:alert(1)', card: 'https://card.example/me', color: 'red;background:url(x)',
  });
  assert.ok(!html.includes('<img'));
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(html.includes('A &amp; B'));
  assert.ok(!html.includes('javascript:'));
  assert.ok(html.includes('#1A60CE'), 'an unsafe colour falls back to the brand blue');
  assert.ok(html.includes('href="https://card.example/me"'));
});

test('the signature leaves out what is empty and links phone and email', () => {
  const html = signatureHtml({ name: 'Ada', phone: '+44 (20) 1234', email: 'ada@example.com', color: '#ff0000' });
  assert.ok(html.includes('href="tel:+44201234"'));
  assert.ok(html.includes('href="mailto:ada@example.com"'));
  assert.ok(!html.includes('Save my contact'));
  assert.ok(html.includes('#ff0000'));
});

test('the plain-text signature mirrors the HTML one', () => {
  const text = signatureText({ name: 'Ada', title: 'Engineer', org: 'Analytical', email: 'ada@example.com', website: 'example.com', card: 'card.example/ada' }, { card: 'My card' });
  assert.equal(text, 'Ada\nEngineer | Analytical\nada@example.com | example.com\nMy card: https://card.example/ada');
});

test('safeColor and escapeHtml', () => {
  assert.equal(safeColor('#abc'), '#abc');
  assert.equal(safeColor('blue'), '#1A60CE');
  assert.equal(escapeHtml(`"'<>&`), '&quot;&#39;&lt;&gt;&amp;');
});

test('a QR badge sits in the middle, and only when asked for', () => {
  assert.ok(!qrSvg(() => true, 25).includes('<circle'));
  const svg = qrSvg(() => true, 25, { badge: '<path d="M1 1"/>' });
  assert.equal(svg.match(/<circle cx="16.5" cy="16.5"/g).length, 2);
  assert.ok(svg.includes('<path d="M1 1"/>'));
});
