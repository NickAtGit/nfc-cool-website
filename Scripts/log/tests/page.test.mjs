// The viewer page: its head (standalone, noindex, the Smart App Banner), what it may load or send,
// and what renderHTML draws for the engine's vectors: trust line, status, entries, error state, and
// tag text that cannot inject markup or reorder a line.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { parseLogURL, dateToDay } from '../../../Content/StaticFiles/log/record.mjs';
import { verifyRecord } from '../../../Content/StaticFiles/log/verify.mjs';
import { renderHTML, heroText, pageTitle, cleanTagText, escapeHTML, verification } from '../../../Content/StaticFiles/log/log.mjs';
import { joinLead } from '../../../Content/StaticFiles/log/join/join.mjs';
import { STRINGS, LANGUAGES } from '../../../Content/StaticFiles/log/strings.mjs';

const dir = new URL('../../../Content/StaticFiles/log/', import.meta.url);
const read = (name) => readFileSync(new URL(name, dir), 'utf8');
const vectors = JSON.parse(readFileSync(new URL('./vectors.json', import.meta.url), 'utf8'));
const vector = (name) => vectors.find((v) => v.name === name);
const en = STRINGS.en;
// A fixed "now": 2027-03-01 noon, local time.
const NOW = new Date(2027, 2, 1, 12, 0);

const section = (html, cls) => {
  const start = html.indexOf(`<section class="${cls}`);
  assert.ok(start >= 0, `has section ${cls}`);
  return html.slice(start, html.indexOf('</section>', start));
};

async function page(name, lang = 'en') {
  const parsed = parseLogURL(vector(name).url);
  return renderHTML({ parsed }, await verifyRecord(parsed), NOW, lang);
}

// ---- The static page ----

// The pages are the site's (Content/Pages/Log{.<lang>}.md and LogJoin{.<lang>}.md), one per language.
const pagesDir = new URL('../../../Content/Pages/', import.meta.url);
const pageFile = (name, lang) => readFileSync(new URL(`${name}${lang === 'en' ? '' : '.' + lang}.md`, pagesDir), 'utf8');

test('the log page in every language: its slug, the empty tool card, the module, store links in its own campaign', () => {
  for (const lang of LANGUAGES) {
    const md = pageFile('Log', lang);
    assert.match(md, /^slug: "log"$/m, lang);
    assert.ok(md.includes('<div id="log" class="log-cards"></div>'), lang);
    assert.ok(md.includes('<p class="log-lead">'), `${lang}: the hero lead the script fills`);
    assert.ok(md.includes('<script type="module" src="/log/log.mjs"></script>'), lang);
    assert.ok(md.includes(`ct=web-log-${lang}&`) && md.includes(`utm_campaign%3Dweb-log-${lang}"`), `${lang}: campaign`);
    assert.ok(md.includes(escapeHTML(STRINGS[lang].addEntry)), `${lang}: the CTA in its language`);
  }
});

test('nothing under /log/ sends anything anywhere', () => {
  const files = readdirSync(dir).filter((f) => /\.(m?js|html|css)$/.test(f));
  assert.ok(files.includes('log.mjs'));
  let hashReads = 0;
  for (const file of files) {
    const text = read(file);
    for (const banned of ['fetch(', 'XMLHttpRequest', 'sendBeacon', 'WebSocket', 'EventSource', 'document.cookie', 'localStorage']) {
      assert.ok(!text.includes(banned), `${file} contains ${banned}`);
    }
    const reads = (text.match(/location\.hash/g) || []).length;
    if (file !== 'log.mjs') assert.equal(reads, 0, `${file} reads location.hash`);
    hashReads += reads;
    // Only the page's own files and the two store links: no third-party script, font or image.
    for (const url of text.match(/https?:\/\/[^\s'"`)<>]+/g) || []) {
      assert.match(url, /^https:\/\/(nfc\.cool\/|apps\.apple\.com\/app\/apple-store\/id1249686798|android\.nfc\.cool)/, `${file}: ${url}`);
    }
  }
  assert.ok(hashReads <= 1, 'location.hash is read at most once, in log.mjs');
  // The one dynamic import is the verifier.
  const imports = read('log.mjs').match(/import\(([^)]*)\)/g);
  assert.deepEqual(imports, ["import('./verify.mjs')"]);
});

// ---- Trust line ----

test('valid: the signer name and the fingerprint in the trust line, and the muted note', async () => {
  const html = await page('service-private-signed-216-japanese');
  const trust = section(html, 'log-trust');
  assert.ok(trust.includes('trust-valid'));
  assert.ok(trust.includes('Signed by <bdi>Nico</bdi>, key <span class="fingerprint" dir="ltr">DBDB-99C6-4B3D-511F</span>'));
  assert.ok(trust.includes(en.signedNote));
  assert.ok(!trust.includes(en.sun), 'no SUN on a 216');
});

test('valid in Japanese: the signer and key in the Japanese line, the note in Japanese', async () => {
  const html = await page('service-private-signed-216-japanese', 'ja');
  const trust = section(html, 'log-trust');
  assert.ok(trust.includes('署名：<bdi>Nico</bdi>、鍵<span class="fingerprint" dir="ltr">DBDB-99C6-4B3D-511F</span>'));
  assert.ok(html.includes('チェーン交換とブレーキ調整'));
  assert.ok(html.includes('整備履歴'));
});

test('invalid: the red sentence, never the signer name', async () => {
  for (const name of ['inspection-signed-tampered', 'golden-service-fake-signature', 'signer-name-25-bytes-invalid']) {
    const html = await page(name);
    const trust = section(html, 'log-trust');
    assert.ok(trust.includes('trust-invalid'), name);
    assert.ok(trust.includes(escapeHTML(en.invalid)), name);
    assert.ok(!trust.includes(en.signedNote), name);
    const signer = parseLogURL(vector(name).url).record.signature.signerName;
    assert.ok(!trust.includes(signer), `${name}: the signer is not named in the trust line`);
  }
});

test('open, unsigned, unavailable, checking', async () => {
  assert.ok(section(await page('golden-inspection'), 'log-trust').includes(en.open));
  assert.ok(section(await page('public-record-with-valid-signature-open'), 'log-trust').includes(en.open));
  assert.ok(section(await page('service-private-unsigned-213'), 'log-trust').includes(en.unsigned));
  const parsed = parseLogURL(vector('service-private-signed-216-japanese').url);
  const unavailable = renderHTML({ parsed }, { state: 'unavailable' }, NOW, 'en');
  assert.ok(section(unavailable, 'log-trust').includes(en.unavailable));
  assert.ok(!unavailable.includes('Signed by'));
  const checking = renderHTML({ parsed }, null, NOW, 'en');
  assert.ok(section(checking, 'log-trust').includes(en.checking));
  assert.ok(!checking.includes('Signed by'));
});

test('a verifier that cannot load (no BigInt, old WebView): "could not be checked", never valid', async () => {
  const parsed = parseLogURL(vector('service-private-signed-216-japanese').url);
  assert.equal((await verification(parsed)).state, 'valid', 'the real loader verifies');
  const failures = [
    () => Promise.reject(new SyntaxError('Invalid or unexpected token')),
    () => { throw new TypeError('import is not a function'); },
    async () => ({ verifyRecord: () => { throw new Error('no WebCrypto'); } }),
    async () => ({}),
  ];
  for (const load of failures) {
    const result = await verification(parsed, load);
    assert.deepEqual(result, { state: 'unavailable' });
    const html = renderHTML({ parsed }, result, NOW, 'en');
    const trust = section(html, 'log-trust');
    assert.ok(trust.includes(en.unavailable));
    assert.ok(!trust.includes('Signed by') && !trust.includes('Nico'), 'never shown as signed');
    assert.ok(html.includes('Kette gewechselt'), 'the record still renders');
  }
});

test('424 with SUN: "Original chip: check it in NFC.cool Tools"', async () => {
  const html = await page('ntag424-sun-query');
  assert.ok(section(html, 'log-trust').includes(en.sun));
  assert.ok(html.includes('90,000 km'));
});

// ---- Status, entries, summary ----

test('status: next check, due soon, overdue, out of service', async () => {
  // golden-inspection: last entry day 2560 (2027-01-03... ) plus 12 months.
  const parsed = parseLogURL(vector('golden-inspection').url);
  const due = new Date(Date.UTC(2020, 0, 1 + 2560));
  due.setUTCFullYear(due.getUTCFullYear() + 1);
  const at = (y, m, d) => new Date(y, m - 1, d, 9, 0);
  const chip = (now) => {
    const html = renderHTML({ parsed }, { state: 'open' }, now, 'en');
    const m = html.match(/<div class="log-status tone-(\w+)" data-status="(\w+)">[\s\S]*?<p class="log-status-text">([\s\S]*?)<\/p>/);
    return [m[1], m[2], m[3].replace(/<[^>]+>/g, '')];
  };
  const [tone, state, text] = chip(at(due.getUTCFullYear() - 1, 6, 1));
  assert.deepEqual([tone, state], ['good', 'ok']);
  assert.match(text, /^OK, next check \w{3} \d{1,2}, \d{4}$/);
  assert.deepEqual(chip(at(due.getUTCFullYear(), due.getUTCMonth() + 1, due.getUTCDate() - 3)).slice(0, 2), ['warn', 'dueSoon']);
  const overdue = chip(at(due.getUTCFullYear(), due.getUTCMonth() + 2, 1));
  assert.deepEqual(overdue.slice(0, 2), ['bad', 'overdue']);
  assert.match(overdue[2], /^Overdue, was due /);
  const out = await page('inspection-rolled-up');
  assert.match(out, /data-status="outOfService">[\s\S]*?<p class="log-status-text">Out of service</);
});

test('entries newest first, outcome names from the app, reading with its unit', async () => {
  const html = await page('service-private-signed-216-japanese');
  const items = [...html.matchAll(/<li class="entry tone-\w+">([\s\S]*?)<\/li>/g)].map((m) => m[1]);
  assert.equal(items.length, 3);
  assert.ok(items[0].includes('Part Fitted') && items[0].includes('70,000 km') && items[0].includes('Kette gewechselt'));
  assert.ok(items[1].includes('Repair') && items[1].includes('チェーン'));
  assert.ok(items[2].includes('>Service<') && items[2].includes('1,200 km'));
  assert.ok(items[0].includes('By <bdi>Me</bdi>'));
  assert.equal(heroText({ parsed: parseLogURL(vector('service-private-signed-216-japanese').url) }, 'en').lead, 'Bike');
});

test('an unknown reading unit shows the number without a unit', async () => {
  const html = await page('unknown-reading-unit-kept');
  assert.ok(html.includes('Reading: 90,000<'));
  assert.ok(!html.includes('90,000 km'));
});

test('an unknown item type or outcome (a newer app) is "Other"', () => {
  const parsed = parseLogURL(vector('golden-inspection').url);
  parsed.record.item.type = 200;
  parsed.record.entries[1].outcome = 9;
  const html = renderHTML({ parsed }, { state: 'open' }, NOW, 'en');
  assert.equal(heroText({ parsed }, 'en').lead, 'Other');
  assert.ok(html.includes('<span class="log-outcome tone-neutral">Other</span>'));
});

// The codes are the engine's InspectionItemType and ServiceItemType: appended, never renumbered.
test('item type codes match the engine, and the first code past each list is "Other"', () => {
  assert.equal(en.inspectionTypes.length, 24);
  assert.equal(en.serviceTypes.length, 25);
  assert.equal(en.inspectionTypes[6], 'Fire Door');
  assert.equal(en.inspectionTypes[16], 'Electrical Appliance');
  assert.equal(en.inspectionTypes[23], 'Lifejacket');
  assert.equal(en.serviceTypes[6], 'Car');
  assert.equal(en.serviceTypes[15], 'Wallbox');
  assert.equal(en.serviceTypes[24], 'Printer');
  const parsed = parseLogURL(vector('golden-inspection').url);
  const typeOf = (template, type, lang = 'en') => {
    parsed.record.template = template;
    parsed.record.item.type = type;
    return heroText({ parsed }, lang).lead;
  };
  for (const lang of Object.keys(STRINGS)) {
    const t = STRINGS[lang];
    assert.equal(typeOf('inspection', 23, lang), escapeHTML(t.inspectionTypes[23]), lang);
    assert.equal(typeOf('inspection', 24, lang), escapeHTML(t.other), lang);
    assert.equal(typeOf('service', 24, lang), escapeHTML(t.serviceTypes[24]), lang);
    assert.equal(typeOf('service', 25, lang), escapeHTML(t.other), lang);
  }
});

test('the rolled-up summary: range, count and outcome counts', async () => {
  const html = await page('inspection-rolled-up');
  assert.match(html, /<p class="summary">Earlier entries, <time datetime="2025-03-15">Mar 2025<\/time> to <time datetime="2026-11-05">Nov 2026<\/time>: 40 <span class="summary-counts">\(Pass: 30, Repair Needed: 8, Fail, Out of Service: 2\)<\/span><\/p>/);
});

// ---- Actions, error state ----

test('Save as PDF in the page\'s language, and nothing to save for a bad link', async () => {
  const html = await page('golden-inspection', 'de');
  assert.ok(html.includes('data-action="print">Als PDF sichern</button>'));
  assert.ok(!html.includes('apps.apple.com'), 'the store links are the page\'s own, not the script\'s');
});

test('a broken, empty or missing fragment: the error state with the app links, in every language', () => {
  const broken = [
    'https://nfc.cool/log/', 'https://nfc.cool/log/#', 'https://nfc.cool/log/#!!!',
    vector('bad-cbor-truncated').url, vector('unsupported-version').url, vector('missing-field-item-name').url,
  ];
  for (const href of broken) {
    let input;
    try {
      input = { parsed: parseLogURL(href) };
    } catch (e) {
      input = { error: e.code };
    }
    assert.ok(input.error, href);
    for (const lang of LANGUAGES) {
      const html = renderHTML(input, null, NOW, lang);
      assert.ok(html.includes(escapeHTML(STRINGS[lang].errorTitle)), `${lang} ${href}`);
      assert.ok(html.includes('role="alert"'));
      assert.equal(heroText(input, lang).lead, STRINGS[lang].privacy, 'the hero does not repeat the error');
      assert.ok(!html.includes('data-action="print"'), 'nothing to save');
    }
  }
  assert.equal(pageTitle({ error: 'badCBOR' }, 'en'), 'Tag Log');
});

test('every vector renders in every language without throwing, and no link carries the record', async () => {
  for (const v of vectors.filter((x) => !x.expect.error)) {
    const parsed = parseLogURL(v.url);
    const verification = await verifyRecord(parsed);
    const fragment = v.url.split('#')[1];
    for (const lang of LANGUAGES) {
      const html = renderHTML({ parsed }, verification, NOW, lang);
      assert.ok(!html.includes(fragment.slice(0, 12)), `${v.name} ${lang}: the fragment is not in the page`);
      assert.ok(html.includes(escapeHTML(STRINGS[lang].foot)), `${v.name} ${lang}: foot sentence`);
      assert.ok(!/[—–]/.test(html), `${v.name} ${lang}: no dash`);
    }
  }
});

// ---- Tag text ----

test('tag text is escaped, cleaned of bidi and control characters, and isolated', () => {
  const parsed = parseLogURL(vector('golden-inspection').url);
  parsed.record.item.name = '<img src=x onerror=alert(1)>\u202Eevil';
  parsed.record.item.serial = 'A\u2066B\u0000C';
  parsed.record.entries[1].by = '"quoted" & <b>';
  parsed.record.entries[1].note = 'line one\nline two\u200F \u200Dkept';
  const signed = { state: 'valid', signerName: 'Mallory\u202E\u2067cba', fingerprint: 'ABCD-EF01-2345-6789' };
  const html = renderHTML({ parsed }, signed, NOW, 'en');
  assert.ok(!html.includes('<img src=x'), 'no markup from the tag');
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;evil'));
  assert.ok(!/[\u202A-\u202E\u2066-\u2069\u200E\u200F\u0000]/.test(html), 'no bidi or control character survives');
  assert.ok(html.includes('<bdi>ABC</bdi>'));
  assert.ok(html.includes('By <bdi>&quot;quoted&quot; &amp; &lt;b&gt;</bdi>'));
  assert.ok(html.includes('<p class="entry-note" dir="auto">line one line two \u200Dkept</p>'), 'ZWJ kept, line break a space');
  assert.ok(html.includes('<p class="log-print-name" dir="auto">&lt;img src=x onerror=alert(1)&gt;evil</p>'));
  // The hero takes the name as text (textContent), never as markup.
  assert.equal(heroText({ parsed }, 'en').title, '<img src=x onerror=alert(1)>evil');
  // The U+202E signer name cannot turn the trust line around: it is cleaned and sits in its own bdi.
  assert.ok(section(html, 'log-trust').includes('Signed by <bdi>Mallorycba</bdi>, key <span class="fingerprint" dir="ltr">ABCD-EF01-2345-6789</span>'));
  assert.equal(pageTitle({ parsed }, 'en'), '<img src=x onerror=alert(1)>evil · Inspection Log');
  assert.equal(cleanTagText('\u202Ea\u2069b\u200Cc'), 'ab\u200Cc');
});

test('dates: the Gregorian calendar in the locale, the stored UTC day whatever the time zone', () => {
  const parsed = parseLogURL(vector('golden-inspection').url);
  const html = renderHTML({ parsed }, { state: 'open' }, NOW, 'ja');
  // Day 2560 is 2027-01-04 (2020-01-01 plus 2560 days).
  assert.equal(dateToDay(new Date(Date.UTC(2027, 0, 4))), 2560);
  assert.ok(html.includes('<time datetime="2027-01-04">2027年1月4日</time>'));
  const ar = renderHTML({ parsed }, { state: 'open' }, NOW, 'ar');
  assert.ok(ar.includes('<time datetime="2027-01-04">'));
  assert.ok(!ar.includes('هـ'), 'not the Islamic calendar');
});

// ---- The access-link page (/log/join/) ----

const joinDir = new URL('join/', dir);
const readJoin = (name) => readFileSync(new URL(name, joinDir), 'utf8');

test('the join page in every language: its slug, the lead the script fills, the App Store only', () => {
  for (const lang of LANGUAGES) {
    const md = pageFile('LogJoin', lang);
    assert.match(md, /^slug: "log\/join"$/m, lang);
    assert.ok(md.includes(`<p class="log-lead log-join-lead">${STRINGS[lang].joinText}</p>`), lang);
    assert.ok(md.includes('<script type="module" src="/log/join/join.mjs"></script>'), lang);
    assert.ok(md.includes(`ct=web-log-${lang}&`), `${lang}: campaign`);
    assert.ok(!md.includes('play.google.com'), `${lang}: the link is for the iPhone app`);
  }
});

test('join page script: location.hash only for a length check, and nothing is sent', () => {
  for (const name of ['join.mjs']) {
    const text = readJoin(name);
    const reads = text.match(/location\.hash[^\n]*/g) || [];
    assert.deepEqual(reads, ['location.hash.length > 1;'], 'the one use of the fragment is its length');
    assert.ok(!/\.hash\b/.test(text.replace('location.hash.length > 1;', '')), 'no other use of a hash');
    for (const banned of ['fetch(', 'XMLHttpRequest', 'sendBeacon', 'WebSocket', 'EventSource', 'document.cookie', 'localStorage', 'location.href', 'location.search', 'atob(', 'decodeURI']) {
      assert.ok(!text.includes(banned), `${name} contains ${banned}`);
    }
    for (const url of text.match(/https?:\/\/[^\s'"`)<>]+/g) || []) assert.fail(`${name} names ${url}`);
  }
  assert.ok(!/import\(/.test(readJoin('join.mjs')), 'no dynamic import');
});

test('join page: the sentence in every language, the incomplete one with no fragment', () => {
  assert.equal(en.joinText, 'This is an access link for NFC.cool Tools. Open it on the iPhone where Tools is installed.');
  assert.equal(en.joinIncomplete, 'This access link is incomplete. Ask for a new one.');
  for (const lang of LANGUAGES) {
    assert.equal(joinLead(lang, true), STRINGS[lang].joinText, lang);
    assert.equal(joinLead(lang, false), STRINGS[lang].joinIncomplete, lang);
  }
});

// ---- Routing and the built site ----

test('the app association routes /log/ and /log/join/ to the Tools app and excludes neither', () => {
  const aasa = JSON.parse(readFileSync(new URL('../../../Content/StaticFiles/.well-known/apple-app-site-association', import.meta.url), 'utf8'));
  const tools = aasa.applinks.details.find((d) => d.appID === 'FMXL9R3NPC.de.nicolo-stanciu.nfcing');
  assert.ok(tools, 'the Tools app has an entry');
  // iOS takes the first matching path; a NOT rule excludes, the first match wins.
  const glob = (pattern) => new RegExp('^' + pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$');
  for (const path of ['/log', '/log/', '/log/join', '/log/join/']) {
    let result = null;
    for (const rule of tools.paths) {
      const exclude = rule.startsWith('NOT ');
      if (glob(exclude ? rule.slice(4) : rule).test(path)) { result = !exclude; break; }
    }
    assert.equal(result, true, `${path} must open in NFC.cool Tools`);
  }
  for (const other of aasa.applinks.details.filter((d) => d !== tools)) {
    assert.ok(!other.paths.some((p) => /log/.test(p)), `${other.appID} must not claim /log`);
  }
});

const site = new URL('../../../_Site/', import.meta.url);
const built = existsSync(site);

test('built site: both pages in every language, site pages, noindex, no referrer, no promotion, out of sitemap and llms.txt', { skip: built ? false : '_Site/ is missing (run `swift run Site build` first)' }, () => {
  const at = (p) => readFileSync(new URL(p, site), 'utf8');
  for (const lang of LANGUAGES) {
    const prefix = lang === 'en' ? '' : `${lang}/`;
    for (const page of [`${prefix}log/index.html`, `${prefix}log/join/index.html`]) {
      const html = at(page);
      assert.ok(html.includes('class="sk-site-header"') && html.includes('sk-theme-toggle'), `${page}: the site header with the theme toggle`);
      assert.ok(html.includes('<meta name="robots" content="noindex, follow"/>'), `${page}: noindex`);
      assert.ok(html.includes('<meta name="referrer" content="no-referrer"/>'), `${page}: no referrer`);
      assert.equal((html.match(/name="apple-itunes-app"/g) || []).length, 1, `${page}: one Smart App Banner`);
      assert.ok(!html.includes('promo-pill'), `${page}: no promotion in the hero`);
      assert.ok(!html.includes('newsletter-form'), `${page}: no newsletter`);
    }
  }
  for (const file of ['sitemap.xml', 'llms.txt']) {
    if (!existsSync(new URL(file, site))) continue;
    assert.ok(!/nfc\.cool\/([a-z]{2}\/)?log\//.test(at(file)), `${file} lists /log/`);
  }
  for (const f of readdirSync(new URL('.', site)).filter((n) => /^sitemap.*\.xml$/.test(n))) {
    assert.ok(!/nfc\.cool\/([a-z]{2}\/)?log\//.test(at(f)), `${f} lists /log/`);
  }
});

test('empty item fields (only invisible characters) are left out of the facts', () => {
  const parsed = parseLogURL(vector('golden-inspection').url);
  const blank = structuredClone(parsed);
  blank.record.item.serial = '\u200B\u202E';
  blank.record.item.company = '  ';
  blank.record.item.makeModel = 'Acme';
  const html = renderHTML({ parsed: blank }, null, NOW, 'en');
  assert.ok(!html.includes('>Serial</dt>') && !html.includes('>Company</dt>'));
  assert.ok(html.includes('>Make and Model</dt>'));
});

test('Arabic dates and numbers use Eastern Arabic digits, others do not', async () => {
  const ar = await page('inspection-rolled-up', 'ar');
  assert.match(ar, /[\u0660-\u0669]/);
  assert.ok(!/<time[^>]*>[^<]*[0-9]/.test(ar.replace(/datetime="[^"]*"/g, '')));
  assert.ok(!/[\u0660-\u0669]/.test(await page('inspection-rolled-up', 'en')));
});

test('overdue says the due date, in every language', () => {
  assert.equal(STRINGS.en.statusOverdue, 'Overdue, was due {date}');
  for (const lang of LANGUAGES) assert.ok(!/since|seit|desde|depuis/.test(STRINGS[lang].statusOverdue) || lang === 'en', lang);
});
