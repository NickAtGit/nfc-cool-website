/* The gift page: reads the gift from the address, wraps it, and shows its words once it is open. Everything the
   giver wrote goes in as text. present.mjs draws the box; without it (no WebGL, or too slow) a flat one opens. */

import { decodeGift, safeLink } from './codec.mjs';
import { stringsFor } from './strings.mjs';
import { INK, printTile, ribbonButton, THEMES } from './themes.mjs';

/** Seconds after opening. present.mjs keeps the same ones as TIMES. */
const LINE = 2.3, CARD = 4.4, AGAIN = 5.2, REST = 6.9;
const PATIENCE = 6000;

const $ = (id) => document.getElementById(id);
const { lang, dir, t } = stringsFor(navigator.languages);
const named = (text, name) => text.replace('{name}', () => name);
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/** Sets a text of the page's own, with the name in it styled like in the site's headings (BrandWordmarkProcessor). */
function branded(element, text) {
  element.replaceChildren(...text.split(/(NFC\.cool)/).filter(Boolean).map((part) => {
    if (part !== 'NFC.cool') return part;
    const name = Object.assign(document.createElement('span'), { className: 'brand-name' });
    name.append('NFC', Object.assign(document.createElement('em'), { className: 'brand-tail', textContent: '.cool' }));
    return name;
  }));
}

let present = null, timers = [], theme = THEMES.n;

document.documentElement.lang = lang;
document.documentElement.dir = dir;
$('pull').textContent = t.pull;
$('open').textContent = t.open;
branded($('line'), t.brought);
$('link').textContent = t.openLink;
$('again').textContent = t.again;
$('broken-title').textContent = t.broken;
$('broken-help').textContent = t.brokenHelp;

/** iPhone and iPad to the App Store, Android to Google Play, everyone else to the site. Android cannot make gifts yet. */
function storeLink() {
  const agent = navigator.userAgent, campaign = `gift-${lang}`;
  if (/android/i.test(agent)) {
    return [t.discover, `https://play.google.com/store/apps/details?id=cool.nfc&referrer=${encodeURIComponent(`utm_source=nfc.cool&utm_medium=gift&utm_campaign=${campaign}`)}`];
  }
  if (/iphone|ipad|ipod/i.test(agent) || (/macintosh/i.test(agent) && navigator.maxTouchPoints > 1)) {
    return [t.make, `https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=${campaign}&mt=8`];
  }
  return [t.make, lang === 'en' ? 'https://nfc.cool/' : `https://nfc.cool/${lang}/`];
}
for (const a of document.querySelectorAll('.store')) { const [text, href] = storeLink(); branded(a, text); a.href = href; }

/** The theme's own wrapping paper, for the frame of the card. */
function paperImage() {
  const tile = Object.assign(document.createElement('canvas'), { width: 512, height: 512 });
  printTile(tile.getContext('2d'), theme);
  return `url(${tile.toDataURL()})`;
}

function stage(name) { document.body.dataset.stage = name; }

/** Shows the gift named in the address, wrapped. */
function show() {
  timers.forEach(clearTimeout); timers = [];
  const written = location.hash.replace(/^#/, '');
  // Without a gift in the address the page shows what one looks like.
  const gift = written ? decodeGift(written) : { theme: 'n', to: '', from: 'NFC.cool', message: t.make, link: '' };
  theme = THEMES[gift?.theme ?? 'n'];
  const css = document.documentElement.style;
  for (const [name, value] of Object.entries({ background: theme.background, glow: theme.glow, ribbon: theme.ribbon, paper: theme.paper, inside: theme.inside, ink: INK, print: paperImage(), band: ribbonButton(theme).band, 'band-words': ribbonButton(theme).words })) css.setProperty(`--${name}`, value);
  $('theme-color').content = theme.background;
  if (!gift) { present?.stop(); stage('broken'); return; }

  const link = safeLink(gift.link);
  document.title = gift.to ? named(t.forName, gift.to) : t.forYou;
  $('for').textContent = document.title;
  $('to').textContent = gift.to && named(t.to, gift.to);
  $('message').textContent = gift.message;
  $('from').textContent = gift.from && named(t.from, gift.from);
  $('link').hidden = $('domain').hidden = !link;
  if (link) { $('link').href = link.href; $('domain').textContent = link.domain; } else $('link').removeAttribute('href');
  $('card').dataset.length = gift.message.length <= 44 ? 'short' : gift.message.length <= 130 ? 'medium' : 'long';
  $('words').scrollTop = 0;
  if (present) { present.wrap(theme, gift.to); present.start(); }
  stage('wrapped');
}

function reveal(name) {
  if (document.body.dataset.stage === name) return;
  stage(name);
  if (name === 'card') $('card').focus({ preventScroll: true });
}

/** The same steps by the clock, for the flat present and for Reduce Motion. */
function revealByClock(start) {
  timers = [[start, 'line'], [start + 2, 'card'], [start + 2.8, 'again']].map(([s, name]) => setTimeout(() => reveal(name), s * 1000));
}

function opened() {
  stage('opening');
  if (!present || calm.matches) { present?.stop(); revealByClock(0.4); }
}

$('open').addEventListener('click', () => {
  if (document.body.dataset.stage !== 'wrapped') return;
  if (present && !calm.matches) present.open(); else opened();
});
$('flat').addEventListener('click', () => $('open').click());
$('again').addEventListener('click', () => { show(); $('open').focus({ preventScroll: true }); });
document.addEventListener('pointerdown', () => {
  if (document.body.dataset.stage !== 'line') return;
  if (present && !calm.matches) present.skipLine();
  else { timers.forEach(clearTimeout); reveal('card'); timers = [setTimeout(() => reveal('again'), 800)]; }
});
addEventListener('hashchange', show); // another tag tapped while the page is open

function flat() { present?.stop(); present = null; document.body.classList.add('flat'); }

async function load() {
  const canvas = $('stage');
  const { createPresent } = await import('./present.mjs');
  await document.fonts.load('400 40px Caveat').catch(() => {}); // the name on the tag is drawn once
  const made = createPresent(canvas);
  made.on('open', opened);
  made.on('time', (s) => {
    if (s > REST) made.stop(); // nothing moves any more: let the phone rest
    if (s > AGAIN) reveal('again'); else if (s > CARD) reveal('card'); else if (s > LINE) reveal('line');
  });
  canvas.addEventListener('webglcontextlost', () => { flat(); if (document.body.dataset.stage === 'opening') revealByClock(0); });
  return made;
}

show();
const late = new Promise((_, no) => setTimeout(() => no(new Error('late')), PATIENCE));
try {
  const made = await Promise.race([load(), late]);
  if (document.body.dataset.stage === 'wrapped') { present = made; show(); } else if (document.body.dataset.stage === 'broken') present = made;
} catch {
  flat();
}
document.body.classList.add('ready');
