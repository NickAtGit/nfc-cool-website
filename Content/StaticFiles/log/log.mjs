// The Tag Log viewer: https://nfc.cool/log/#<record>. Reads the record from the link, draws it in the
// visitor's language, says whether it is signed, and leaves "Save as PDF" to the browser's print.
// Nothing leaves the device: no request carries the record, and the page loads only its own files.
//
// renderHTML() is pure (record or error in, HTML string out) so node can test it without a DOM;
// render() puts that string into the page and wires the buttons. Every string from the tag (item
// fields, by, note, signer name) is cleaned of control and bidi characters, escaped, and isolated
// (bdi or dir="auto"), so a name written right to left cannot reorder the line it sits in.

import { parseLogURL, LogError, dayToDate, nextDue, status, todayDay, isDisplayableDay } from './record.mjs';
import { STRINGS, INTL_LOCALE, pickLocale } from './strings.mjs';

const APP_STORE = 'https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&mt=8&ct=web-log-';
const ANDROID = 'https://android.nfc.cool?utm_campaign=web-log-';

// ---- Text from the tag ----

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, (c) => ESCAPES[c]);
}

// Control (Cc) and format (Cf) characters, the bidi overrides and isolates among them, except the
// zero-width joiner and non-joiner that some scripts and emoji need. Written as explicit ranges
// rather than \p{Cc}\p{Cf}, which old WebViews cannot parse. Line breaks become spaces.
const LINE_BREAKS = /[\t\n\v\f\r\u0085\u2028\u2029]+/g;
const INVISIBLE = new RegExp(
  '[\\u0000-\\u001F\\u007F-\\u009F\\u00AD\\u0600-\\u0605\\u061C\\u06DD\\u070F\\u0890\\u0891\\u08E2\\u180E' +
    '\\u200B\\u200E\\u200F\\u202A-\\u202E\\u2060-\\u2064\\u2066-\\u206F\\uFEFF\\uFFF9-\\uFFFB]' +
    '|\\uD804[\\uDCBD\\uDCCD]|\\uD80D[\\uDC30-\\uDC3F]|\\uD82F[\\uDCA0-\\uDCA3]|\\uD834[\\uDD73-\\uDD7A]' +
    '|\\uDB40[\\uDC01\\uDC20-\\uDC7F]',
  'g',
);
export function cleanTagText(s) {
  return String(s).replace(LINE_BREAKS, ' ').replace(INVISIBLE, '').trim();
}

const tagText = (s) => `<bdi>${escapeHTML(cleanTagText(s))}</bdi>`;

// A string from strings.mjs with its {placeholders} filled by ready-made HTML; the rest is escaped.
function fill(template, values = {}) {
  return template
    .split(/(\{\w+\})/)
    .map((part) => {
      const key = part.slice(1, -1);
      return /^\{\w+\}$/.test(part) && key in values ? values[key] : escapeHTML(part);
    })
    .join('');
}

// ---- Numbers and dates ----

function formatters(lang) {
  // Arabic: Eastern Arabic digits, like the rest of the site's Arabic pages.
  const locale = lang === 'ar' ? 'ar-u-nu-arab' : INTL_LOCALE[lang] || 'en-US';
  const tryMake = (make) => {
    try {
      return make();
    } catch {
      return null;
    }
  };
  // Days are calendar dates stored as UTC midnight, shown on the Gregorian calendar whatever the locale's own.
  const dateFormat = (options) =>
    tryMake(() => new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC', calendar: 'gregory' }));
  const long = dateFormat({ year: 'numeric', month: 'long', day: 'numeric' });
  const medium = dateFormat({ year: 'numeric', month: 'short', day: 'numeric' });
  const month = dateFormat({ year: 'numeric', month: 'short' });
  const number = tryMake(() => new Intl.NumberFormat(locale)) || { format: (n) => String(n) };
  const unit = (name, display) =>
    tryMake(() => new Intl.NumberFormat(locale, { style: 'unit', unit: name, unitDisplay: display }));
  const km = unit('kilometer', 'short');
  const hours = unit('hour', 'long');
  const months = unit('month', 'long');
  const iso = (date) => date.toISOString().slice(0, 10);
  return {
    number: (n) => number.format(n),
    km: (n) => (km ? km.format(n) : `${number.format(n)} km`),
    hours: (n) => (hours ? hours.format(n) : `${number.format(n)} h`),
    // Intl writes "12 か月"; Japanese and Chinese typography has no space between a digit and the word.
    months: (n) => {
      const text = months ? months.format(n) : number.format(n);
      return lang === 'ja' || lang === 'zh' ? text.replace(/(\d) (?=[^\x00-\x7F])/, '$1') : text;
    },
    date: (date, style) => {
      const f = { long, medium, month }[style];
      return f ? f.format(date) : iso(date);
    },
    iso,
  };
}

// ---- The page ----

export function header(title) {
  return (
    '<header class="log-head">' +
    '<a class="log-brand" href="https://nfc.cool/">' +
    '<img class="logo-on-light" src="/log/logo-black.webp" alt="NFC.cool" width="600" height="148">' +
    '<img class="logo-on-dark" src="/log/logo-white.webp" alt="NFC.cool" width="600" height="148">' +
    '</a>' +
    `<h1 class="log-title">${escapeHTML(title)}</h1>` +
    '</header>'
  );
}

export function appStoreButton(lang) {
  return `<a class="store-link" href="${escapeHTML(APP_STORE + lang)}" rel="noopener">App Store</a>`;
}

export function storeButtons(lang, platform) {
  const ios = appStoreButton(lang);
  const android = `<a class="store-link" href="${escapeHTML(ANDROID + lang)}" rel="noopener">Google Play</a>`;
  return platform === 'ios' ? ios : platform === 'android' ? android : ios + android;
}

function storeLinks(t, lang, platform) {
  return `<div class="log-get"><p>${escapeHTML(t.addEntry)}</p><div class="store-links">${storeButtons(lang, platform)}</div></div>`;
}

function footer(t, f, now) {
  const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  return (
    '<footer class="log-foot">' +
    `<p class="screen-only">${escapeHTML(t.privacy)}</p>` +
    `<p class="print-only">${escapeHTML(t.foot)}</p>` +
    `<p class="print-only">${fill(t.savedOn, { date: escapeHTML(f.date(today, 'long')) })}</p>` +
    '</footer>'
  );
}

function errorHTML(t, f, now, lang, platform) {
  return (
    header(t.pageTitle) +
    '<section class="log-error" role="alert">' +
    `<h2>${escapeHTML(t.errorTitle)}</h2>` +
    `<p>${escapeHTML(t.errorHelp)}</p>` +
    '</section>' +
    `<section class="log-actions">${storeLinks(t, lang, platform)}</section>` +
    footer(t, f, now)
  );
}

function outcomeLabel(t, template, outcome) {
  const names = template === 'inspection' ? t.inspectionOutcomes : t.serviceOutcomes;
  return names[outcome] || t.other;
}

function outcomeTone(template, outcome) {
  if (template !== 'inspection') return 'neutral';
  return ['good', 'warn', 'bad'][outcome] || 'neutral';
}

function statusHTML(t, f, record, today) {
  const st = status(record, today);
  const due = nextDue(record);
  const when = () => escapeHTML(due !== null && isDisplayableDay(due) ? f.date(dayToDate(due), 'medium') : t.unknownDate);
  let tone;
  let text;
  if (st === 'outOfService') [tone, text] = ['bad', fill(t.statusOutOfService)];
  else if (st === 'empty') [tone, text] = ['neutral', fill(t.statusEmpty)];
  else if (st === 'overdue') [tone, text] = ['bad', fill(t.statusOverdue, { date: when() })];
  else if (st === 'dueSoon') [tone, text] = ['warn', fill(t.statusDueSoon, { date: when() })];
  else if (due === null) [tone, text] = ['good', fill(t.statusOk)];
  else [tone, text] = ['good', fill(record.template === 'inspection' ? t.statusOkNextCheck : t.statusOkNextService, { date: when() })];
  return `<p class="chip chip-status tone-${tone}" data-status="${st}">${text}</p>`;
}

function itemHTML(t, f, record, today) {
  const { item, template } = record;
  const types = template === 'inspection' ? t.inspectionTypes : t.serviceTypes;
  const facts = [];
  const fact = (label, valueHTML) => facts.push(`<div><dt>${escapeHTML(label)}</dt><dd>${valueHTML}</dd></div>`);
  // A field that is empty once cleaned (only invisible characters) is left out, like the app's PDF does.
  const text = (s) => (s !== null && cleanTagText(s) !== '' ? tagText(s) : null);
  for (const [label, value] of [[t.serial, item.serial], [t.company, item.company], [t.makeModel, item.makeModel]]) {
    const html = text(value);
    if (html !== null) fact(label, html);
  }
  if (item.intervalMonths !== null) fact(t.interval, escapeHTML(f.months(item.intervalMonths)));
  return (
    '<section class="log-item">' +
    `<h2 class="item-name" dir="auto">${escapeHTML(cleanTagText(item.name))}</h2>` +
    `<p class="item-type">${escapeHTML(types[item.type] || t.other)}</p>` +
    statusHTML(t, f, record, today) +
    (facts.length ? `<dl class="item-facts">${facts.join('')}</dl>` : '') +
    '</section>'
  );
}

function trustHTML(t, verification, sun) {
  const line = (cls, html) => `<p class="${cls}">${html}</p>`;
  let out;
  const state = verification ? verification.state : 'checking';
  if (state === 'valid') {
    out =
      line('trust-main', fill(t.signedBy, {
        name: tagText(verification.signerName),
        key: `<span class="fingerprint" dir="ltr">${escapeHTML(verification.fingerprint)}</span>`,
      })) + line('trust-note', escapeHTML(t.signedNote));
  } else if (state === 'invalid') {
    // Never name the signer of a record whose signature fails: the name is whatever the forger wrote.
    out = line('trust-main', escapeHTML(t.invalid));
  } else {
    const text = { open: t.open, unsigned: t.unsigned, unavailable: t.unavailable, checking: t.checking }[state] || t.unavailable;
    out = line('trust-main', escapeHTML(text));
  }
  if (sun) out += line('trust-sun', escapeHTML(t.sun));
  return `<section class="log-trust trust-${state}" aria-live="polite">${out}</section>`;
}

function entriesHTML(t, f, record) {
  const { template, entries, item, summary } = record;
  const dateHTML = (day, style) => {
    if (!isDisplayableDay(day)) return `<time>${escapeHTML(t.unknownDate)}</time>`;
    const date = dayToDate(day);
    return `<time datetime="${f.iso(date)}">${escapeHTML(f.date(date, style))}</time>`;
  };
  const readingText = (n) => (item.readingUnit === 0 ? f.km(n) : item.readingUnit === 1 ? f.hours(n) : f.number(n));
  const rows = entries
    .slice()
    .reverse()
    .map((e) => {
      let li =
        '<li class="entry">' +
        `<div class="entry-head">${dateHTML(e.day, 'long')}` +
        `<span class="chip tone-${outcomeTone(template, e.outcome)}">${escapeHTML(outcomeLabel(t, template, e.outcome))}</span></div>` +
        `<p class="entry-by">${fill(t.byLine, { name: tagText(e.by) })}</p>`;
      if (e.reading !== null) li += `<p class="entry-reading">${fill(t.readingLine, { value: escapeHTML(readingText(e.reading)) })}</p>`;
      if (e.note !== null && cleanTagText(e.note) !== '') li += `<p class="entry-note" dir="auto">${escapeHTML(cleanTagText(e.note))}</p>`;
      return li + '</li>';
    });
  let out = `<section class="log-entries"><h2>${escapeHTML(t.entries)}</h2>`;
  out += rows.length ? `<ol class="entries">${rows.join('')}</ol>` : `<p class="muted">${escapeHTML(t.noEntries)}</p>`;
  if (summary) {
    const counts = new Map();
    summary.outcomeCounts.forEach((n, outcome) => {
      if (n === 0) return;
      const label = outcomeLabel(t, template, outcome);
      counts.set(label, (counts.get(label) || 0) + n);
    });
    const parts = [...counts].map(([outcome, n]) => fill(t.summaryCount, { outcome: escapeHTML(outcome), count: escapeHTML(f.number(n)) }));
    out +=
      '<p class="summary">' +
      fill(t.summary, { from: dateHTML(summary.from, 'month'), to: dateHTML(summary.to, 'month'), count: escapeHTML(f.number(summary.count)) }) +
      (parts.length ? ` <span class="summary-counts">(${parts.join(', ')})</span>` : '') +
      '</p>';
  }
  return out + '</section>';
}

// The whole page body for one link. input: { parsed } from parseLogURL, or { error } (a LogError code).
// verification: verifyRecord's result, or null while it runs. now: a Date (the visitor's today is
// its local calendar day). platform: 'ios' | 'android' | 'desktop', which store links to show.
export function renderHTML(input, verification, now, lang, platform = 'desktop') {
  const code = STRINGS[lang] ? lang : 'en';
  const t = STRINGS[code];
  const f = formatters(code);
  if (!input || !input.parsed) return errorHTML(t, f, now, code, platform);
  const { record, sun } = input.parsed;
  const title = record.template === 'inspection' ? t.inspection : t.service;
  return (
    header(title) +
    itemHTML(t, f, record, todayDay(now)) +
    trustHTML(t, verification, sun) +
    entriesHTML(t, f, record) +
    '<section class="log-actions">' +
    `<button type="button" class="save-pdf" data-action="print">${escapeHTML(t.savePdf)}</button>` +
    storeLinks(t, code, platform) +
    '</section>' +
    footer(t, f, now)
  );
}

// The page's own title (also the PDF's default file name).
export function pageTitle(input, lang) {
  const t = STRINGS[lang] || STRINGS.en;
  if (!input || !input.parsed) return t.pageTitle;
  const { record } = input.parsed;
  const name = cleanTagText(record.item.name);
  return `${name} · ${record.template === 'inspection' ? t.inspection : t.service}`;
}

export function detectPlatform(nav) {
  const ua = (nav && nav.userAgent) || '';
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && nav.maxTouchPoints > 1)) return 'ios';
  if (/Android/.test(ua)) return 'android';
  return 'desktop';
}

// verify.mjs uses BigInt literals (1n), a SyntaxError at parse time in browsers without BigInt (old
// Android WebViews). A static import would stop this module from loading at all; a dynamic one fails
// on its own, the record still shows, and the signature line says it could not be checked.
// The loader is a parameter so a test can make it fail the way an old WebView does.
export async function verification(parsed, load = () => import('./verify.mjs')) {
  try {
    const { verifyRecord } = await load();
    return await verifyRecord(parsed);
  } catch {
    return { state: 'unavailable' };
  }
}

let generation = 0;

export async function render(root, href, now, lang) {
  const run = ++generation;
  const doc = root.ownerDocument;
  const platform = detectPlatform(doc.defaultView && doc.defaultView.navigator);
  let input;
  try {
    input = { parsed: parseLogURL(href) };
  } catch (e) {
    input = { error: e instanceof LogError ? e.code : 'unknown' };
  }
  const paint = (state) => {
    try {
      root.innerHTML = renderHTML(input, state, now, lang, platform);
      doc.title = pageTitle(input, lang);
    } catch {
      // A record that decodes but cannot be drawn is shown like one that does not decode.
      input = { error: 'unknown' };
      root.innerHTML = renderHTML(input, null, now, lang, platform);
      doc.title = pageTitle(input, lang);
    }
    const save = root.querySelector('[data-action="print"]');
    // Saved while the trust line still says "Checking the signature", the PDF would keep that line:
    // print once the check has finished (and the page shows its answer).
    if (save) save.addEventListener('click', async () => {
      // Never let a stuck check hold the print back for long.
      await Promise.race([checked, new Promise((resolve) => setTimeout(resolve, 3000))]);
      doc.defaultView.print();
    });
  };
  let checked = Promise.resolve();
  if (input.parsed) checked = verification(input.parsed).then((result) => {
    if (run === generation) paint(result);
  });
  paint(null);
  await checked;
}

if (typeof document !== 'undefined' && document.getElementById('log')) {
  const root = document.getElementById('log');
  const lang = pickLocale(navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]);
  document.documentElement.lang = INTL_LOCALE[lang] || lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  // This page is the log page wherever it is served (nfc.cool, a local preview), so the record is read
  // as the nfc.cool link it came from: the same query (the SUN of a 424) and fragment.
  const show = () => {
    const here = new URL(location.href);
    return render(root, `https://nfc.cool/log/${here.search}${here.hash}`, new Date(), lang);
  };
  show();
  // A new record pasted into the address bar of an open page.
  window.addEventListener('hashchange', show);
}
