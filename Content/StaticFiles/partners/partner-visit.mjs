// A partner's share link: https://nfc.cool/business-card/teams/?p=<code> (the service's
// partners.link.share_url_for). The code is kept in this browser for 30 days, and while it is,
// every "Start a team" button (`data-team-start`, written by TeamButton.swift) goes through the
// partner's own link on business.nfc.cool, which remembers the partner there and goes on to the
// team sign-up. prices.mjs asks isPartnerVisit() to show Creem's currency, as the partner's
// buyer pays on Creem.
// Without JS, with storage blocked or after 30 days, the buttons keep their plain href and the
// visit credits no one. Nothing is sent anywhere by this module.

export const KEY = 'nfc_partner_visit';
export const MAX_AGE_MS = 30 * 24 * 3600 * 1000;
const CODE = /^[A-Za-z0-9_-]{4,40}$/;
const PARTNER_LINK = 'https://business.nfc.cool/partners/r/';

const valid = code => typeof code === 'string' && CODE.test(code);

function defaultStorage() {
  try {
    return globalThis.localStorage || null;
  } catch {
    return null; // blocked site data throws on access
  }
}

// The valid code that `search` (a location.search) brings, else null.
export function codeFrom(search) {
  try {
    const code = new URLSearchParams(search || '').get('p');
    return valid(code) ? code : null;
  } catch {
    return null;
  }
}

// The code that `search` brings, now kept; null when it brings none or a bad one (which leaves
// any code kept before as it is), or when the browser keeps nothing.
export function rememberPartner(search, storage = defaultStorage(), now = Date.now()) {
  const code = codeFrom(search);
  if (!code || !storage) return null;
  try {
    storage.setItem(KEY, JSON.stringify({ code, at: now }));
    return code;
  } catch {
    return null;
  }
}

// The code kept within the last 30 days, else null.
export function partnerCode(storage = defaultStorage(), now = Date.now()) {
  if (!storage) return null;
  try {
    const kept = JSON.parse(storage.getItem(KEY) || 'null');
    if (!kept || !valid(kept.code) || typeof kept.at !== 'number') return null;
    const age = now - kept.at;
    return age >= 0 && age < MAX_AGE_MS ? kept.code : null;
  } catch {
    return null;
  }
}

// The partner this page is visited for: a fresh valid `p` in `search` (even where the browser
// keeps nothing), else the code kept within 30 days.
export function visitCode(search, storage = defaultStorage(), now = Date.now()) {
  return codeFrom(search) || partnerCode(storage, now);
}

export function isPartnerVisit(storage = defaultStorage(), now = Date.now()) {
  return partnerCode(storage, now) !== null;
}

// The partner's link with next=/org/start/, the one path it goes on to (partners.views.partner_link).
export function startUrl(code) {
  return `${PARTNER_LINK}${encodeURIComponent(code)}/?next=/org/start/`;
}

// Sends every [data-team-start] link through the partner's link; returns how many it changed.
export function rewriteStartLinks(root, code) {
  if (!valid(code)) return 0;
  let changed = 0;
  root.querySelectorAll('[data-team-start]').forEach(el => {
    el.setAttribute('href', startUrl(code));
    changed += 1;
  });
  return changed;
}

if (typeof document !== 'undefined' && typeof location !== 'undefined') {
  const storage = defaultStorage();
  rememberPartner(location.search, storage);
  const code = visitCode(location.search, storage);
  if (code) rewriteStartLinks(document, code);
}
