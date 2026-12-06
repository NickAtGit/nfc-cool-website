// A partner's share link: https://nfc.cool/business-card/teams/?p=<code> (the service's
// partners.link.share_url_for). The code travels only in the address: this browser stores nothing
// about it (no cookie, no storage). While the page's own address carries a valid `p`, every link
// to another nfc.cool page (Pricing, Features, the language menu, links opened in a new tab) and
// every link to business.nfc.cool's /org/start/, /org/login/ and the demo (/demo/...) gets the same
// `p`, so the code reaches the team sign-up or sign-in, where the server keeps it with the account. "Start a team"
// (`data-team-start`, written by TeamButton.swift) thus opens /org/start/?p=<code> directly.
// prices.mjs asks isPartnerVisit() to show Creem's currency on team prices, as the partner's buyer
// pays on Creem. A page opened without a valid `p` changes nothing. Nothing is sent anywhere by
// this module. Loaded on every page by PartnerVisitScriptProcessor.

const CODE = /^[A-Za-z0-9_-]{4,40}$/;
const SITE_ORIGINS = ['https://nfc.cool', 'https://www.nfc.cool'];
const BUSINESS_ORIGIN = 'https://business.nfc.cool';
const BUSINESS_PATHS = ['/org/start/', '/org/login/'];
// The demo (its teams and the guided tour), which carries p onward itself.
const DEMO = /^\/demo(\/|$)/;
// Files, not pages: a download keeps its plain address.
const FILE = /\.(pdf|png|jpe?g|gif|webp|avif|svg|ico|zip|vcf|ics|pkpass|json|xml|txt|csv|mp4|webm|mov|mp3|glb|js|mjs|css|woff2?|ttf)$/i;

const valid = code => typeof code === 'string' && CODE.test(code);

// The valid code that `search` (a location.search) brings, else null.
export function codeFrom(search) {
  try {
    const code = new URLSearchParams(search || '').get('p');
    return valid(code) ? code : null;
  } catch {
    return null;
  }
}

// Whether the address carries a valid partner code.
export function isPartnerVisit(search = typeof location !== 'undefined' ? location.search : '') {
  return codeFrom(search) !== null;
}

// `href` (as written in the page at `base`) with `p=<code>`, or null when it is a link that keeps
// its address: another site, mailto/tel, an anchor on this page, a file.
export function withCode(href, code, base) {
  if (!valid(code) || typeof href !== 'string') return null;
  const raw = href.trim();
  if (!raw || raw.startsWith('#')) return null;
  let url, here;
  try {
    here = new URL(base);
    url = new URL(raw, here);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
  const onSite = url.origin === here.origin || SITE_ORIGINS.includes(url.origin);
  const toSignUp = url.origin === BUSINESS_ORIGIN && (BUSINESS_PATHS.includes(url.pathname) || DEMO.test(url.pathname));
  if (onSite ? FILE.test(url.pathname) : !toSignUp) return null;
  url.searchParams.set('p', code);
  // A link written relative to this page stays relative.
  const relative = url.origin === here.origin && !/^[a-z][a-z0-9+.-]*:|^\/\//i.test(raw);
  return relative ? url.pathname + url.search + url.hash : url.href;
}

// Gives `p=<code>` to every link in `root` (the element itself included) that should carry it;
// returns how many it changed.
export function carryCode(root, code, base) {
  if (!valid(code) || !root) return 0;
  const links = [];
  if (root.matches && root.matches('a[href]')) links.push(root);
  if (root.querySelectorAll) links.push(...root.querySelectorAll('a[href]'));
  let changed = 0;
  for (const a of links) {
    if (a.hasAttribute && a.hasAttribute('download')) continue;
    const href = a.getAttribute('href');
    const next = withCode(href, code, base);
    if (next && next !== href) {
      a.setAttribute('href', next);
      changed += 1;
    }
  }
  return changed;
}

if (typeof document !== 'undefined' && typeof location !== 'undefined') {
  const code = codeFrom(location.search);
  if (code) {
    carryCode(document, code, location.href);
    // Menus drawn later (the language menu, built on DOMContentLoaded) get it too.
    if (typeof MutationObserver !== 'undefined') {
      new MutationObserver(records => {
        for (const record of records) {
          for (const node of record.addedNodes) if (node.nodeType === 1) carryCode(node, code, location.href);
        }
      }).observe(document.documentElement, { childList: true, subtree: true });
    }
  }
}
