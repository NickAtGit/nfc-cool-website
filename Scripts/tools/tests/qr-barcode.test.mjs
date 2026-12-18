// The QR code generator (qr.mjs) and the barcode generator (barcode.mjs around the vendored
// bwip-js.mjs). The barcode types live in the page's format menu, so this test reads that menu
// and draws every type's example with the same bwip-js the browser loads: a bwip-js bump that
// drops or renames a type, or an example that stops encoding, fails here. Every translated
// page must offer the same types with the same examples.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { qrContent, colourCheck, contrast, parseHex, safeHex } from '../../../Content/StaticFiles/tools/qr.mjs';
import { drawOptions, parseExtra, errorKind, labelSvg, svgSize, pngSize } from '../../../Content/StaticFiles/tools/barcode.mjs';
import { toSVG } from '../../../Content/StaticFiles/tools/bwip-js.mjs';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const pages = join(repo, 'Content', 'Pages');

// --- QR code generator ------------------------------------------------------------
test('a link with a scheme stays as typed', () => {
  assert.deepEqual(qrContent('  https://nfc.cool/tools?x=1  '), { kind: 'link', text: 'https://nfc.cool/tools?x=1' });
  assert.deepEqual(qrContent('HTTP://EXAMPLE.COM'), { kind: 'link', text: 'HTTP://EXAMPLE.COM' });
});

test('a bare web address gets https://, so the camera offers to open it', () => {
  assert.equal(qrContent('nfc.cool').text, 'https://nfc.cool');
  assert.equal(qrContent('www.nfc.cool/de/tools/').text, 'https://www.nfc.cool/de/tools/');
  assert.equal(qrContent('shop.example.co.uk:8080/a#b').text, 'https://shop.example.co.uk:8080/a#b');
});

test('anything else is text, line breaks kept', () => {
  assert.deepEqual(qrContent('Hello world'), { kind: 'text', text: 'Hello world' });
  assert.deepEqual(qrContent('Table 4\nOrder at the bar'), { kind: 'text', text: 'Table 4\nOrder at the bar' });
  assert.equal(qrContent('version 1.2').kind, 'text');
  assert.equal(qrContent('mailto:hi@nfc.cool').kind, 'text');
  assert.equal(qrContent('   ').kind, 'empty');
});

test('colours: dark on light passes, inverted and low contrast are flagged', () => {
  assert.equal(colourCheck('#000000', '#FFFFFF'), 'ok');
  assert.equal(colourCheck('#1A60CE', '#FFFFFF'), 'ok');
  assert.equal(colourCheck('#FFFFFF', '#000000'), 'inverted');
  assert.equal(colourCheck('#999999', '#FFFFFF'), 'low');
  assert.equal(Math.round(contrast(parseHex('#000'), parseHex('#fff'))), 21);
});

test('only #RRGGBB reaches the SVG', () => {
  assert.equal(safeHex('#abc', '#000000'), '#AABBCC');
  assert.equal(safeHex('red" onload="x', '#000000'), '#000000');
});

// --- Barcode generator --------------------------------------------------------------
function formatMenu(file) {
  const html = readFileSync(join(pages, file), 'utf8');
  const select = /<select id="bg-format"[\s\S]*?<\/select>/.exec(html);
  assert.ok(select, `${file} has the barcode type menu`);
  return [...select[0].matchAll(/<option value="([^"]+)" data-kind="([^"]+)" data-example="([^"]*)"(?: data-options="([^"]*)")?[^>]*>([^<]+)<\/option>/g)]
    .map(([, bcid, kind, example, options = '', name]) => ({ bcid, kind, example: example.replace(/&amp;/g, '&'), options, name }));
}

const types = formatMenu('ToolsBarcode.md');

test('the menu offers 90 types, each once', () => {
  assert.equal(types.length, 90);
  assert.equal(new Set(types.map((t) => t.bcid)).size, types.length);
  for (const t of types) assert.ok(['linear', '2d', 'postal'].includes(t.kind), `${t.bcid}: kind ${t.kind}`);
});

test('every type draws its example with the vendored bwip-js', () => {
  for (const t of types) {
    for (const showText of [true, false]) {
      const svg = toSVG(drawOptions({ bcid: t.bcid, text: t.example, kind: t.kind, showText, extra: t.options }));
      assert.match(svg, /^<svg viewBox="0 0 \d+ \d+"/, `${t.bcid} draws`);
    }
  }
});

test('the formats with check characters scanners expect have them switched on', () => {
  const on = types.filter((t) => parseExtra(t.options).includecheck === true).map((t) => t.bcid).sort();
  assert.deepEqual(on, ['code11', 'code93', 'code93ext', 'msi']);
});

test('every translated page offers the same types, examples and options', () => {
  const siblings = readdirSync(pages).filter((f) => /^ToolsBarcode\.[a-z]{2}\.md$/.test(f));
  for (const file of siblings) {
    assert.deepEqual(formatMenu(file).map(({ name, ...rest }) => rest), types.map(({ name, ...rest }) => rest), file);
  }
});

test('a GTIN without its check digit gets one, a wrong one is caught', () => {
  assert.match(toSVG(drawOptions({ bcid: 'ean13', text: '400638133393' })), /^<svg/);
  assert.throws(() => toSVG(drawOptions({ bcid: 'ean13', text: '4006381333932' })), (e) => errorKind(e) === 'check');
});

test('bwip-js errors map to the four messages the page has', () => {
  const kind = (bcid, text) => { try { toSVG(drawOptions({ bcid, text })); return 'ok'; } catch (e) { return errorKind(e); } };
  assert.equal(kind('upca', '036000291453'), 'check');
  assert.equal(kind('qrcode', 'x'.repeat(8000)), 'tooLong');
  assert.equal(kind('microqrcode', 'x'.repeat(60)), 'tooLong');
  assert.equal(kind('gs1-128', '0109521234543213'), 'gs1');
  assert.equal(kind('code39', 'lower case'), 'format');
  assert.equal(kind('ean13', '12345'), 'format');
  assert.equal(kind('postnet', '12a'), 'format');
});

test('text under the bars only for linear types, and only when asked', () => {
  assert.equal(drawOptions({ bcid: 'code128', text: 'A', kind: 'linear' }).includetext, true);
  assert.equal(drawOptions({ bcid: 'code128', text: 'A', kind: 'linear', showText: false }).includetext, undefined);
  assert.equal(drawOptions({ bcid: 'qrcode', text: 'A', kind: '2d' }).includetext, undefined);
  assert.equal(drawOptions({ bcid: 'rectangularmicroqrcode', text: '1', kind: '2d', extra: 'version=R13x77' }).version, 'R13x77');
});

test('the SVG gets an escaped label and no markup from what was typed', () => {
  const svg = labelSvg(toSVG(drawOptions({ bcid: 'code128', text: '<script>"x"</script>' })), 'Code 128: <script>"x"</script>');
  assert.ok(!svg.includes('<script'));
  assert.match(svg, /^<svg role="img" aria-label="Code 128: &lt;script&gt;&quot;x&quot;&lt;\/script&gt;"/);
});

test('the PNG is a whole multiple of the drawing, about 1200 px', () => {
  assert.deepEqual(pngSize({ width: 154, height: 181 }), { width: 1078, height: 1267 });
  assert.deepEqual(pngSize(svgSize('<svg viewBox="0 0 600 300">')), { width: 1200, height: 600 });
  assert.deepEqual(pngSize({ width: 3000, height: 100 }), { width: 3000, height: 100 });
});
