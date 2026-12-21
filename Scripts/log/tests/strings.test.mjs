// The viewer's string tables: one per site language, each with exactly the English keys and the same
// placeholders, in the house style (no em or en dashes, no ASCII double quotes where a locale has its own).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STRINGS, LANGUAGES, INTL_LOCALE, pickLocale } from '../../../Content/StaticFiles/log/strings.mjs';

const siteConfig = readFileSync(new URL('../../../SiteConfig.yaml', import.meta.url), 'utf8');
const siteLanguages = ['en', ...JSON.parse(siteConfig.match(/^\s*languages:\s*(\[[^\]]*\])/m)[1])];

const placeholders = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
const values = (v) => (Array.isArray(v) ? v : [v]);

test('every site language has a string table, and no other', () => {
  assert.deepEqual([...LANGUAGES].sort(), [...siteLanguages].sort());
  assert.deepEqual(Object.keys(STRINGS).sort(), [...siteLanguages].sort());
  for (const lang of siteLanguages) assert.ok(INTL_LOCALE[lang], `${lang} has an Intl locale`);
});

for (const lang of siteLanguages) {
  test(`${lang}: the English keys, the same placeholders, the house style`, () => {
    const en = STRINGS.en;
    const t = STRINGS[lang];
    assert.deepEqual(Object.keys(t).sort(), Object.keys(en).sort());
    for (const key of Object.keys(en)) {
      assert.equal(Array.isArray(t[key]), Array.isArray(en[key]), key);
      if (Array.isArray(en[key])) assert.equal(t[key].length, en[key].length, key);
      values(en[key]).forEach((english, i) => {
        const value = values(t[key])[i];
        assert.equal(typeof value, 'string', `${key}[${i}]`);
        assert.ok(value.trim().length > 0, `${key}[${i}] is empty`);
        assert.deepEqual(placeholders(value), placeholders(english), `${lang}.${key} placeholders`);
        assert.ok(!/[—–―]/.test(value), `${lang}.${key} has a dash: ${value}`);
        if (lang !== 'en') assert.ok(!value.includes('"'), `${lang}.${key} has an ASCII double quote`);
      });
    }
  });
}

test('pickLocale: first match on the primary subtag, else English', () => {
  assert.equal(pickLocale(['pt-BR', 'en']), 'pt');
  assert.equal(pickLocale(['xx']), 'en');
  assert.equal(pickLocale(['xx', 'de-AT']), 'de');
  assert.equal(pickLocale(['zh-TW']), 'zh');
  assert.equal(pickLocale(['AR']), 'ar');
  assert.equal(pickLocale([]), 'en');
  assert.equal(pickLocale(undefined), 'en');
});
