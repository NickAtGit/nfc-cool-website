import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Checks the built "Best <X> Alternatives" roundups (run `swift run Site build` first);
// skips when _Site/ is missing. See docs/superpowers/specs/2026-12-13-competitor-alternatives-design.md.
const site = fileURLToPath(new URL('../../../_Site/', import.meta.url));
const built = existsSync(site);
const read = path => readFileSync(join(site, path), 'utf8');

// slug -> [competitor's display name, NFC.cool product the page promotes, vs page or null]
const COMPETITORS = {
  'nfc-tools': ['NFC Tools', 'NFC.cool Tools', '/vs/nfc-tools/'],
  blinq: ['Blinq', 'NFC.cool Business Card', '/business-card/vs/blinq/'],
  hihello: ['HiHello', 'NFC.cool Business Card', '/business-card/vs/hihello/'],
  popl: ['Popl', 'NFC.cool Business Card', '/business-card/vs/popl/'],
  wave: ['Wave', 'NFC.cool Business Card', null],
  mobilo: ['Mobilo', 'NFC.cool Business Card', null],
  v1ce: ['V1CE', 'NFC.cool Business Card', null],
};

function roundups() {
  const out = [];
  for (const [dir, prefix] of [['alternatives', 'alternatives'], ['business-card/alternatives', 'business-card/alternatives']]) {
    const abs = join(site, dir);
    if (!existsSync(abs)) continue;
    for (const slug of readdirSync(abs)) {
      if (existsSync(join(abs, slug, 'index.html'))) out.push({ slug, path: `${prefix}/${slug}/index.html` });
    }
  }
  return out;
}

const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const graph = html => {
  const nodes = [];
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const data = JSON.parse(json);
    nodes.push(...(data['@graph'] ?? [data]));
  }
  return nodes;
};
const mainText = html => (html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '')
  .replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');

test('the Blinq roundup is built', { skip: !built }, () => {
  assert.ok(existsSync(join(site, 'business-card/alternatives/blinq/index.html')));
});

test('every roundup is honest, dated, marked up and tracked to itself', { skip: !built }, () => {
  const pages = roundups();
  assert.ok(pages.length > 0, 'no roundup was built');
  for (const { slug, path } of pages) {
    const html = read(path);
    const known = COMPETITORS[slug];
    assert.ok(known, `${path}: unknown competitor slug ${slug}`);
    const [competitor, product] = known;

    const shown = [...html.matchAll(/<article class="[^"]*\balt-app\b[^"]*" data-alt-name="([^"]+)" data-alt-url="([^"]+)"/g)].map(m => decode(m[1]));
    assert.ok(shown.length >= 4, `${path}: only ${shown.length} alternatives shown`);
    assert.equal(shown[0], product, `${path}: NFC.cool must come first`);
    assert.ok(!shown.some(n => n.toLowerCase().startsWith(competitor.toLowerCase())), `${path}: ${competitor} is listed in its own roundup`);

    const nodes = graph(html);
    const list = nodes.find(n => n['@type'] === 'ItemList');
    assert.ok(list, `${path}: no ItemList`);
    assert.deepEqual(list.itemListElement.map(e => e.name), shown, `${path}: ItemList differs from the cards`);
    // A summary list (name + url per ListItem), not SoftwareApplication items: those need offers
    // and ratings for Google's software report, and we never rate other companies' apps.
    assert.ok(list.itemListElement.every(e => e['@type'] === 'ListItem' && e.name && e.url && !e.item), `${path}: ItemList entries must be plain ListItems with name and url`);

    const faq = nodes.find(n => n['@type'] === 'FAQPage');
    const questions = html.match(/<details class="faq-item">/g)?.length ?? 0;
    assert.ok(questions >= 3, `${path}: fewer than 3 questions`);
    assert.equal(faq?.mainEntity.length, questions, `${path}: FAQPage differs from the page's questions`);

    const text = mainText(html);
    assert.match(text, /Checked on (January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, 20\d\d/, `${path}: no check date`);
    assert.ok(!/[–—]/.test(text), `${path}: em or en dash in the text`);
    assert.match(html.match(/<title>([^<]*)<\/title>/)[1], /Alternatives/, `${path}: title lacks "Alternatives"`);

    const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
    const campaigns = [...main.matchAll(/[?&](?:amp;)?ct=([^&"]+)/g), ...main.matchAll(/utm_campaign%3D([^&"%]+)/g)].map(m => m[1]);
    assert.ok(campaigns.length >= 2, `${path}: store links missing`);
    for (const c of campaigns) assert.equal(c, `web-alt-${slug}-en`, `${path}: campaign ${c}`);
  }
});

test('each vs page answers "alternative" searches and links its roundup, and back', { skip: !built }, () => {
  for (const [slug, [, , vs]] of Object.entries(COMPETITORS)) {
    if (!vs) continue;
    const roundup = `${slug === 'nfc-tools' ? '' : '/business-card'}/alternatives/${slug}/`;
    if (!existsSync(join(site, roundup, 'index.html'))) continue;
    const vsHTML = read(`${vs}index.html`);
    assert.match(vsHTML.match(/<title>([^<]*)<\/title>/)[1], /Alternative/, `${vs}: title lacks "Alternative"`);
    assert.ok(vsHTML.includes(`href="${roundup}"`), `${vs} does not link ${roundup}`);
    assert.ok(read(`${roundup}index.html`).includes(`href="${vs}"`), `${roundup} does not link ${vs}`);
  }
});

// The NFC Tools comparison and roundup ship in every language (the Business Card roundups are English-only).
const LANGS = JSON.parse(readFileSync(new URL('../../../SiteConfig.yaml', import.meta.url), 'utf8').match(/languages:\s*(\[[^\]]*\])/)[1]);

test('the NFC Tools roundup and comparison are translated, marked up, tracked and linked in every language', { skip: !built }, () => {
  for (const lang of LANGS) {
    const alt = `${lang}/alternatives/nfc-tools/index.html`, vs = `${lang}/vs/nfc-tools/index.html`;
    for (const path of [alt, vs]) {
      assert.ok(existsSync(join(site, path)), `${path} missing`);
      assert.ok(!read(path).includes('http-equiv="refresh"'), `${path} is a redirect, not a translation`);
    }
    const html = read(alt);
    const shown = [...html.matchAll(/<article class="[^"]*\balt-app\b[^"]*" data-alt-name="([^"]+)"/g)].map(m => decode(m[1]));
    const nodes = graph(html);
    assert.deepEqual(nodes.find(n => n['@type'] === 'ItemList')?.itemListElement.map(e => e.name), shown, `${alt}: ItemList differs from the cards`);
    assert.equal(shown[0], 'NFC.cool Tools', `${alt}: NFC.cool must come first`);
    assert.equal(nodes.find(n => n['@type'] === 'FAQPage')?.mainEntity.length, html.match(/<details class="faq-item">/g)?.length, `${alt}: FAQPage differs`);
    for (const [path, id] of [[alt, `web-alt-nfc-tools-${lang}`], [vs, `web-vs-nfc-tools-${lang}`]]) {
      const page = read(path);
      const main = page.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
      const campaigns = [...main.matchAll(/[?&](?:amp;)?ct=([^&"]+)/g), ...main.matchAll(/utm_campaign%3D([^&"%]+)/g)].map(m => m[1]);
      assert.ok(campaigns.length >= 2, `${path}: store links missing`);
      for (const c of campaigns) assert.equal(c, id, `${path}: campaign ${c}`);
      assert.ok(!/[–—]/.test(mainText(page)), `${path}: em or en dash in the text`);
    }
    assert.ok(read(vs).includes(`href="/${lang}/alternatives/nfc-tools/"`), `${vs} does not link the ${lang} roundup`);
    assert.ok(html.includes(`href="/${lang}/vs/nfc-tools/"`), `${alt} does not link the ${lang} comparison`);
  }
});
