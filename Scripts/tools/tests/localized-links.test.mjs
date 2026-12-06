// Links that a script builds in the browser never pass through LocalizedLinksProcessor, which
// puts /fr/ (etc.) in front of the links written in Content/ at build time. A page path written
// into a script therefore sends every translated page to the English one. On 2026-12-06 that hit
// three links: the tag size calculator's "open in decoder", the decoder's arrow back to the
// calculator, and the online reader's link to the app's feature page.
//
// The fix is always the same: take the address from a link the page already has (it is
// localized), or derive it from location.pathname. This test fails on any site page path
// assigned as a literal: href = '/...', setAttribute('href', '/...'), location = '/...'.
// File paths (with an extension, like /prices/prices.json) and /assets/ are not pages, so they pass.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

// Hand-written browser scripts. scenes/ and fidget/ hold minified builds and vendored three.js.
const roots = ['Content/StaticFiles', 'Theme/js'];
const skip = new Set(['scenes', 'fidget']);

function scripts(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return skip.has(name) ? [] : scripts(path);
    return /\.(m?js)$/.test(name) ? [path] : [];
  });
}

const literalPath = String.raw`(['"\`])(\/[^'"\`]*)\1`;
const assignments = [
  new RegExp(String.raw`\bhref\s*=\s*` + literalPath, 'g'),
  new RegExp(String.raw`setAttribute\(\s*['"]href['"]\s*,\s*` + literalPath, 'g'),
  new RegExp(String.raw`\blocation(?:\.href)?\s*=\s*` + literalPath, 'g'),
  new RegExp(String.raw`\blocation\.(?:assign|replace)\(\s*` + literalPath, 'g'),
];

function isPagePath(path) {
  const clean = path.split(/[?#]/)[0];
  if (clean.startsWith('/assets/')) return false;
  const last = clean.split('/').filter(Boolean).pop() || '';
  return !last.includes('.'); // a file, not a page
}

test('browser scripts never hardcode a site page path in a link', () => {
  const files = roots.flatMap((root) => scripts(join(repo, root)));
  assert.ok(files.length > 5, 'found the browser scripts');
  const hits = [];
  for (const file of files) {
    const lines = readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, i) => {
      for (const re of assignments) {
        for (const m of line.matchAll(re)) {
          if (isPagePath(m[2])) hits.push(`${file.slice(repo.length + 1)}:${i + 1}  ${m[2]}`);
        }
      }
    });
  }
  assert.deepEqual(hits, [], 'take the address from a localized link on the page instead:\n' + hits.join('\n'));
});

test('the check catches the shapes it is meant to catch', () => {
  const caught = (line) => assignments.some((re) => [...line.matchAll(new RegExp(re))].some((m) => isPagePath(m[2])));
  assert.ok(caught("a.href = '/tools/ndef-decoder/#hex=' + hex;"));
  assert.ok(caught("link.href = '/features/nfc-reader-writer/';"));
  assert.ok(caught("a.setAttribute('href', '/business-card/');"));
  assert.ok(caught("location.href = `/blog/`;"));
  assert.ok(!caught("a.href = calc.getAttribute('href');"));
  assert.ok(!caught("fetch('/prices/prices.json')"));
  assert.ok(!caught("img.src = '/assets/images/x.svg';"));
  assert.ok(!caught("a.href = 'https://ios.nfc.cool';"));
});
