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
//
// /log/ is a page of the site (Content/Pages/Log{.<lang>}.md): the site's header, its blue hero and its
// footer. The page ships the hero (the title and a lead) and an empty tool card, #log; this module puts
// the item's name and type into the hero and draws the record into the card, with the site's own
// classes (tools.css, landing.css) and the few of its own in Theme/css/log.css.

// The hero's two lines for a link: the item's name and its type, or the page's own for a bad link
// (its title and the privacy line; the card says what went wrong, once).
export function heroText(input, lang) {
  const t = STRINGS[lang] || STRINGS.en;
  if (!input || !input.parsed) return { title: t.pageTitle, lead: t.privacy };
  const { item, template } = input.parsed.record;
  const types = template === 'inspection' ? t.inspectionTypes : t.serviceTypes;
  return { title: cleanTagText(item.name), lead: types[item.type] || t.other };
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

// On paper there is no site header or hero: the sheet carries the logo, the log's name and the item.
function printHead(t, title, name, type) {
  return (
    '<div class="log-print-head print-only">' +
    '<img src="/log/logo-black.webp" alt="NFC.cool" width="600" height="148">' +
    `<p class="log-print-kind">${escapeHTML(title)}</p>` +
    (name ? `<p class="log-print-name" dir="auto">${escapeHTML(name)}</p><p class="log-print-type">${escapeHTML(type)}</p>` : '') +
    '</div>'
  );
}

function errorHTML(t, f, now) {
  return (
    '<section class="log-error tool-verdict" role="alert">' +
    // The tools' verdict mark: a broken link, since the usual cause is a link cut off on the way
    // (drawn, not typed; the shape of Lucide's unlink, ISC).
    '<span class="tool-verdict-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="m18.84 12.25 1.72-1.71a5 5 0 0 0-.12-7.07 5 5 0 0 0-6.95 0l-1.72 1.71"/><path d="m5.17 11.75-1.71 1.71a5 5 0 0 0 .12 7.07 5 5 0 0 0 6.95 0l1.71-1.71"/>' +
    '<path d="M8 2v3M2 8h3M16 19v3M19 16h3"/></svg></span>' +
    `<h2 class="tool-verdict-title">${escapeHTML(t.errorTitle)}</h2>` +
    `<p>${escapeHTML(t.errorHelp)}</p>` +
    '</section>'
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

// Drawn icons (24-unit viewBox, currentColor), never typed glyphs.
const ICON_PATHS = {
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert: '<path d="M10.3 3.9 2.4 17.6A2 2 0 0 0 4.1 20.6h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4.5"/><path d="M12 17h.01"/>',
  dash: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
  shieldCheck: '<path d="M12 3 5 6v5.5c0 4.3 3 8 7 9.5 4-1.5 7-5.2 7-9.5V6l-7-3Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  shieldX: '<path d="M12 3 5 6v5.5c0 4.3 3 8 7 9.5 4-1.5 7-5.2 7-9.5V6l-7-3Z"/><path d="m9.5 9.5 5 5M14.5 9.5l-5 5"/>',
  shield: '<path d="M12 3 5 6v5.5c0 4.3 3 8 7 9.5 4-1.5 7-5.2 7-9.5V6l-7-3Z"/>',
  unlock: '<rect x="4.5" y="11" width="15" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 7.6-1.7"/>',
};
const icon = (name, cls) =>
  `<span class="${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name]}</svg></span>`;

// The item's state: the one thing to see first. An icon, the sentence, the date in bold.
function statusHTML(t, f, record, today) {
  const st = status(record, today);
  const due = nextDue(record);
  const when = () => `<strong>${escapeHTML(due !== null && isDisplayableDay(due) ? f.date(dayToDate(due), 'medium') : t.unknownDate)}</strong>`;
  let tone;
  let text;
  if (st === 'outOfService') [tone, text] = ['bad', fill(t.statusOutOfService)];
  else if (st === 'empty') [tone, text] = ['neutral', fill(t.statusEmpty)];
  else if (st === 'overdue') [tone, text] = ['bad', fill(t.statusOverdue, { date: when() })];
  else if (st === 'dueSoon') [tone, text] = ['warn', fill(t.statusDueSoon, { date: when() })];
  else if (due === null) [tone, text] = ['good', fill(t.statusOk)];
  else [tone, text] = ['good', fill(record.template === 'inspection' ? t.statusOkNextCheck : t.statusOkNextService, { date: when() })];
  const glyph = { good: 'check', warn: 'clock', bad: 'alert', neutral: 'dash' }[tone];
  return (
    `<div class="log-status tone-${tone}" data-status="${st}">` +
    icon(glyph, 'log-status-icon') +
    `<p class="log-status-text">${text}</p>` +
    '</div>'
  );
}

// The item's facts as small tiles: the label quiet above, the value bold under it.
function factsHTML(t, f, record) {
  const { item } = record;
  const facts = [];
  const fact = (label, valueHTML) => facts.push(`<div class="log-fact"><dt>${escapeHTML(label)}</dt><dd>${valueHTML}</dd></div>`);
  // A field that is empty once cleaned (only invisible characters) is left out, like the app's PDF does.
  const text = (s) => (s !== null && cleanTagText(s) !== '' ? tagText(s) : null);
  for (const [label, value] of [[t.serial, item.serial], [t.company, item.company], [t.makeModel, item.makeModel]]) {
    const html = text(value);
    if (html !== null) fact(label, html);
  }
  if (item.intervalMonths !== null) fact(t.interval, escapeHTML(f.months(item.intervalMonths)));
  return facts.length ? `<dl class="log-facts">${facts.join('')}</dl>` : '';
}

// Whether the record is signed: one slim line with a shield, red only when the signature fails.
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
  const glyph = { valid: 'shieldCheck', invalid: 'shieldX', open: 'unlock' }[state] || 'shield';
  return `<section class="log-trust trust-${state}" aria-live="polite">${icon(glyph, 'log-trust-icon')}<div class="log-trust-text">${out}</div></section>`;
}

// The entries as a timeline, newest first: a dot in the outcome's colour, the date and the outcome,
// the note in body text, then who and the reading, small.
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
      const tone = outcomeTone(template, e.outcome);
      let li =
        `<li class="entry tone-${tone}">` +
        `<div class="entry-head">${dateHTML(e.day, 'long')}` +
        `<span class="log-outcome tone-${tone}">${escapeHTML(outcomeLabel(t, template, e.outcome))}</span></div>`;
      if (e.note !== null && cleanTagText(e.note) !== '') li += `<p class="entry-note" dir="auto">${escapeHTML(cleanTagText(e.note))}</p>`;
      li += `<p class="entry-meta"><span class="entry-by">${fill(t.byLine, { name: tagText(e.by) })}</span>`;
      if (e.reading !== null) li += `<span class="entry-reading">${fill(t.readingLine, { value: escapeHTML(readingText(e.reading)) })}</span>`;
      return li + '</p></li>';
    });
  // The log's own name heads its entries: an inspection log, a service history.
  const title = template === 'inspection' ? t.inspection : t.service;
  let out = `<section class="tool-card log-entries"><h2 class="log-section-title">${escapeHTML(title)}</h2>`;
  out += rows.length ? `<ol class="entries">${rows.join('')}</ol>` : `<p class="log-empty">${escapeHTML(t.noEntries)}</p>`;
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

// What goes into the page's #log for one link: the cards. input: { parsed } from parseLogURL, or
// { error } (a LogError code). verification: verifyRecord's result, or null while it runs. now: a
// Date (the visitor's today is its local calendar day).
export function renderHTML(input, verification, now, lang) {
  const code = STRINGS[lang] ? lang : 'en';
  const t = STRINGS[code];
  const f = formatters(code);
  if (!input || !input.parsed) return `<div class="tool-card">${errorHTML(t, f, now)}</div>`;
  const { record, sun } = input.parsed;
  const hero = heroText(input, code);
  return (
    printHead(t, record.template === 'inspection' ? t.inspection : t.service, hero.title, hero.lead) +
    '<section class="tool-card log-summary">' +
    statusHTML(t, f, record, todayDay(now)) +
    factsHTML(t, f, record) +
    '</section>' +
    trustHTML(t, verification, sun) +
    entriesHTML(t, f, record) +
    '<div class="log-actions">' +
    `<button type="button" class="landing-cta-button save-pdf" data-action="print">${escapeHTML(t.savePdf)}</button>` +
    '</div>' +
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

// The hero's title and lead, from heroText. The title is the item's name, so it reads in its own direction.
function paintHero(doc, input, lang) {
  const title = doc.querySelector('.page-hero h1');
  const lead = doc.querySelector('.page-hero .log-lead');
  const text = heroText(input, lang);
  if (title) {
    title.textContent = text.title;
    title.setAttribute('dir', input && input.parsed ? 'auto' : doc.documentElement.dir || 'ltr');
  }
  if (lead) lead.textContent = text.lead;
}

export async function render(root, href, now, lang) {
  const run = ++generation;
  const doc = root.ownerDocument;
  let input;
  try {
    input = { parsed: parseLogURL(href) };
  } catch (e) {
    input = { error: e instanceof LogError ? e.code : 'unknown' };
  }
  const paint = (state) => {
    try {
      root.innerHTML = renderHTML(input, state, now, lang);
      paintHero(doc, input, lang);
      doc.title = pageTitle(input, lang);
    } catch {
      // A record that decodes but cannot be drawn is shown like one that does not decode.
      input = { error: 'unknown' };
      root.innerHTML = renderHTML(input, null, now, lang);
      paintHero(doc, input, lang);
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
  // The site's page for this language (/de/log/ ...) says its language on <html lang>.
  const lang = pickLocale([document.documentElement.lang]);
  // This page is the log page wherever it is served (nfc.cool, a language's copy, a local preview),
  // so the record is read as the nfc.cool link it came from: the same query (the SUN of a 424) and fragment.
  const show = () => {
    const here = new URL(location.href);
    return render(root, `https://nfc.cool/log/${here.search}${here.hash}`, new Date(), lang);
  };
  show();
  // A new record pasted into the address bar of an open page.
  window.addEventListener('hashchange', show);
  // Paper is the light theme whatever the screen shows: the passport look of the app's PDF. The
  // attribute is set back after printing and never stored, so the visitor's own choice stands.
  let screenTheme = null;
  window.addEventListener('beforeprint', () => {
    screenTheme = document.documentElement.getAttribute('data-theme');
    document.documentElement.setAttribute('data-theme', 'light');
  });
  window.addEventListener('afterprint', () => {
    if (screenTheme) document.documentElement.setAttribute('data-theme', screenTheme);
  });
}
