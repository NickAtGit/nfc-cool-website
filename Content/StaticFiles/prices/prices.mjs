// Region-aware prices. The build writes every web price as
// <span class="price" data-price="<product>" data-interval="month|year|saving" [data-quantity="n"]>
// with the price a visitor of unknown country sees. This module swaps in the visitor's own: the
// country the service reads from the visitor's IP (business.nfc.cool/prices/country/, DB-IP Lite,
// neither logged nor stored there), else the browser's language region; the tier and currency
// from /prices/prices.json, which mirrors the service (web/page_plan/tiers.py), so the page shows
// what Checkout will charge. A partner's visitor (an address with ?p, partner-visit.mjs) buys a team on Creem, so sees
// Creem's currency on team prices. No cookies, no tracking; without JS the built default stays.
import { isPartnerVisit } from '../partners/partner-visit.mjs';

export const COUNTRY_URL = 'https://business.nfc.cool/prices/country/';
export const COUNTRY_WAIT_MS = 1500;

const REGION = /^[A-Za-z]{2,3}[-_]([A-Za-z]{2})\b/;

// The service's guess_country: only a region subtag counts, no guessing from the language.
export function countryFromLanguage(lang) {
  const match = REGION.exec((lang || '').trim());
  return match ? match[1].toUpperCase() : null;
}

// The service's country for this visitor's IP within `wait` ms, else the language region.
export async function visitorCountry(fetchFn, lang, wait = COUNTRY_WAIT_MS) {
  const fallback = countryFromLanguage(lang);
  if (typeof fetchFn !== 'function') return fallback;
  const abort = typeof AbortController === 'function' ? new AbortController() : null;
  let timer;
  const late = new Promise(resolve => { timer = setTimeout(resolve, wait, null); });
  const asked = Promise.resolve()
    .then(() => fetchFn(COUNTRY_URL, { credentials: 'omit', signal: abort ? abort.signal : undefined }))
    .then(r => (r && r.ok ? r.json() : null))
    .then(body => {
      const country = body && body.country;
      return typeof country === 'string' && /^[A-Za-z]{2}$/.test(country) ? country.toUpperCase() : null;
    })
    .catch(() => null);
  try {
    return (await Promise.race([asked, late])) || fallback;
  } finally {
    clearTimeout(timer);
    if (abort) abort.abort();
  }
}

export function tierFor(data, country) {
  return (country && data.tierByCountry[country]) || 'A';
}

// The currency Checkout charges; with `creem`, the one Creem charges: it sells in EUR and USD
// only, so USD where Stripe charges dollars and EUR everywhere else, the UK included (the
// service's page_plan.creem_catalog.currency_for). The tier is the same either way.
export function currencyFor(data, product, country, { creem = false } = {}) {
  const stripe = (country && data.currencyByCountry[country]) || data.baseCurrency[product];
  if (!creem) return stripe;
  return stripe === 'usd' ? 'usd' : 'eur';
}

export function priceFor(data, product, interval, country, quantity = 1, options = {}) {
  const tier = data.amounts[product][tierFor(data, country)];
  const cents = interval === 'saving'
    ? Math.round(Number(tier.month) * 1200) - Math.round(Number(tier.year) * 100)
    : Math.round(Number(tier[interval]) * 100);
  return { amount: (cents * quantity) / 100, currency: currencyFor(data, product, country, options) };
}

// Not Intl: its output differs between browsers and from the build's Swift, so a page would
// change its text on load. Both sides read data.formats instead (see prices.json).
export function formatPrice(data, amount, currency, locale) {
  const format = data.formats[String(locale).split(/[-_]/)[0].toLowerCase()] || data.formats.en;
  let number = Number.isInteger(amount) ? String(amount) : amount.toFixed(2).replace('.', format.decimal);
  if (format.digits) number = number.replace(/[0-9]/g, d => format.digits[d]);
  const symbol = data.symbols[currency];
  return format.after.includes(currency) ? `${number}\u00A0${symbol}` : `${symbol}${number}`;
}

// How each site language groups thousands and writes digits. Mirrors the build's
// Sources/Site/Helpers/LocaleNumber.swift, so a figure the script writes looks like one the build
// wrote. prices.json's formats leave grouping out because no price reaches four digits; yearly
// totals do (the partner earnings calculator, the /tools/ business card cost calculator).
const NUMBER_STYLES = {
  en: { grouping: ',' }, de: { grouping: '.' }, ja: { grouping: ',' }, pt: { grouping: '.' },
  zh: { grouping: ',' }, id: { grouping: '.' }, es: { grouping: '.' }, fr: { grouping: ' ' },
  ar: { grouping: '٬', digits: '٠١٢٣٤٥٦٧٨٩' }, it: { grouping: '.' }, tr: { grouping: '.' },
  ru: { grouping: ' ' }, uk: { grouping: ' ' }, ko: { grouping: ',' },
};
const styleFor = locale => NUMBER_STYLES[String(locale || 'en').split(/[-_]/)[0].toLowerCase()] || NUMBER_STYLES.en;
const groupRun = (run, sep) => run.replace(/(?<=.)(?=(?:.{3})+$)/gu, sep);

// A whole number the way the page's language writes it: 1,200 (en), 1.200 (de), ١٬٢٠٠ (ar).
export function localNumber(n, locale) {
  const style = styleFor(locale);
  const text = groupRun(String(Math.round(Math.abs(n))), style.grouping);
  const signed = n < 0 ? `-${text}` : text;
  return style.digits ? signed.replace(/[0-9]/g, d => style.digits[d]) : signed;
}

// A whole amount of money: formatPrice (symbol side, digits), with thousands grouped.
export function money(data, amount, currency, locale) {
  const text = formatPrice(data, Math.round(amount), currency, locale);
  return text.replace(/[0-9٠-٩]{4,}/u, run => groupRun(run, styleFor(locale).grouping));
}

// What a partner's buyer pays on Creem: a team's seats and team pages. A Page plan of one's own
// stays on Stripe, so in Stripe's currency, on the same page too.
export function isTeamProduct(product) {
  return product === 'seat' || String(product).startsWith('team_');
}

// `options.creem`: a partner's visit; it changes only the team products' currency.
export function applyRegionPrices(root, data, country, options = {}) {
  const locale = root.documentElement.lang || 'en';
  root.querySelectorAll('[data-price]').forEach(el => {
    const product = el.getAttribute('data-price');
    const interval = el.getAttribute('data-interval');
    if (!data.amounts[product] || !['month', 'year', 'saving'].includes(interval)) return;
    const quantity = Number(el.getAttribute('data-quantity') || 1);
    const creem = Boolean(options.creem) && isTeamProduct(product);
    const { amount, currency } = priceFor(data, product, interval, country, quantity, { creem });
    el.textContent = formatPrice(data, amount, currency, locale);
  });
}

if (typeof document !== 'undefined') {
  Promise.all([
    fetch('/prices/prices.json').then(r => (r.ok ? r.json() : Promise.reject(r.status))),
    visitorCountry(globalThis.fetch.bind(globalThis), navigator.language),
  ])
    .then(([data, country]) => applyRegionPrices(document, data, country, { creem: isPartnerVisit(location.search) }))
    .catch(() => { /* the built default stays */ });
}
