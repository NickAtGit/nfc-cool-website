/* The NFC gift maker's rules: which tags a gift fits on, whether its link will open, and which festivity is next.
   The link itself is written by /gift/codec.mjs, the file the gift page reads it with. The iOS app has the same
   rules in GiftLink.swift and GiftTheme.swift. */
import { encodeGift, safeLink } from '../gift/codec.mjs';
import { encodeMessage, fitReport, uriRecord } from './ndef.mjs';

export const GIFT_PAGE = 'https://nfc.cool/gift/#';

/** What a giver typed as the link: 'empty', 'valid', 'insecure' (http) or 'invalid'. */
export function checkLink(link) {
  const text = link.trim();
  if (!text) return 'empty';
  if (/^http:\/\//i.test(text)) return 'insecure';
  return safeLink(text) ? 'valid' : 'invalid';
}

/** { state: 'empty' | 'insecure' | 'invalid' | 'tooLong' | 'ready', url, tags }: `url` only when it is ready. */
export function makeGift(gift) {
  if (!gift.message.trim()) return { state: 'empty', url: '', tags: [] };
  const link = checkLink(gift.link);
  if (link === 'insecure' || link === 'invalid') return { state: link, url: '', tags: [] };
  const url = GIFT_PAGE + encodeGift(gift);
  const tags = fitReport(encodeMessage([uriRecord(url)]).length).filter((r) => r.chip.popular && r.fits).map((r) => r.chip.name);
  return tags.length ? { state: 'ready', url, tags } : { state: 'tooLong', url: '', tags };
}

// --- festivities ------------------------------------------------------------------------------------------------------
const DAY = 86_400_000;
/** Days are counted at noon UTC, so no clock change can move one. */
const noon = (year, month, day) => Date.UTC(year, month - 1, day, 12);
const add = (time, days) => time + days * DAY;

/** The `n`th Sunday of a month; -1 for the last. */
function sunday(n, month, year) {
  if (n < 0) { const last = noon(year, month + 1, 0); return add(last, -new Date(last).getUTCDay()); }
  const first = noon(year, month, 1);
  return add(first, ((7 - new Date(first).getUTCDay()) % 7) + (n - 1) * 7);
}

/** Western Easter Sunday (Meeus' algorithm). */
function easter(year) {
  const d = Math.floor, a = year % 19, b = d(year / 100), c = year % 100;
  const h = (19 * a + b - d(b / 4) - d((b - d((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * d(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * d((a + 11 * h + 22 * l) / 451) + 114;
  return noon(year, d(n / 31), (n % 31) + 1);
}

function mothersDay(year, region) {
  if (['GB', 'IE'].includes(region)) return add(easter(year), -21);
  if (['ES', 'PT', 'HU', 'RO'].includes(region)) return sunday(1, 5, year);
  if (['FR', 'SE'].includes(region)) return sunday(-1, 5, year);
  if (region === 'PL') return noon(year, 5, 26);
  if (['SA', 'AE', 'EG', 'JO', 'KW', 'QA', 'BH', 'OM', 'LB', 'IQ'].includes(region)) return noon(year, 3, 21);
  if (region === 'NO') return sunday(2, 2, year);
  return sunday(2, 5, year);
}

function fathersDay(year, region) {
  if (region === 'DE') return add(easter(year), 39);
  if (['IT', 'ES', 'PT', 'HR'].includes(region)) return noon(year, 3, 19);
  if (region === 'BR') return sunday(2, 8, year);
  if (['AU', 'NZ'].includes(region)) return sunday(1, 9, year);
  if (['SE', 'NO', 'FI', 'IS', 'EE'].includes(region)) return sunday(2, 11, year);
  return sunday(3, 6, year);
}

/** The day of Lakshmi Puja. */
const DIWALI = { 2026: [11, 8], 2027: [10, 29], 2028: [10, 17], 2029: [11, 5], 2030: [10, 26] };

const BY_YEAR = {
  c: (year) => noon(year, 12, 25),
  v: (year) => noon(year, 2, 14),
  o: easter,
  m: mothersDay,
  f: fathersDay,
  d: (year) => (DIWALI[year] ? noon(year, ...DIWALI[year]) : null),
};
const BY_MOON = {
  r: ['islamic-umalqura', '9', '1'],
  e: ['islamic-umalqura', '10', '1'],
  a: ['islamic-umalqura', '12', '10'],
  p: ['islamic-umalqura', '3', '12'],
  h: ['hebrew', 'Kislev', '25'],
  l: ['chinese', '1', '1'],
};
/** Days a festivity lasts, 1 when it is not here. */
const LENGTH = { r: 29, h: 8, l: 15, d: 5, a: 4, e: 3, c: 2, o: 2 };

/** Codes of the wrappings whose festivity is on, or starts within `days`, soonest first. */
export function comingUp(date, region = '', days = 45) {
  const today = noon(date.getFullYear(), date.getMonth() + 1, date.getDate()), found = [];
  const note = (code, start) => {
    if (start !== null && start <= add(today, days) && add(start, LENGTH[code] ?? 1) > today) found.push([start, code]);
  };
  for (const [code, start] of Object.entries(BY_YEAR)) {
    for (const year of [date.getFullYear(), date.getFullYear() + 1]) note(code, start(year, region));
  }
  for (const [code, [calendar, month, day]] of Object.entries(BY_MOON)) {
    const format = new Intl.DateTimeFormat(`en-u-ca-${calendar}`, { month: calendar === 'hebrew' ? 'long' : 'numeric', day: 'numeric', timeZone: 'UTC' });
    if (format.resolvedOptions().calendar !== calendar) continue; // a browser without this calendar
    for (let i = -LENGTH[code] || 0; i <= days; i++) {
      const start = add(today, i), parts = Object.fromEntries(format.formatToParts(start).map((p) => [p.type, p.value]));
      if (parts.month === month && parts.day === day) note(code, start);
    }
  }
  return found.sort((a, b) => a[0] - b[0]).map(([, code]) => code);
}
