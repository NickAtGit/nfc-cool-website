// The access link page. The fragment is a secret key meant for the app: it is never decoded, shown,
// stored or sent. The one thing asked of it is whether it is empty.
import { STRINGS, INTL_LOCALE, pickLocale } from '../strings.mjs';
import { header, appStoreButton, escapeHTML } from '../log.mjs';

// The link is made for the iPhone app, so only the App Store is offered, on every platform.
export function joinHTML(lang, hasLink) {
  const t = STRINGS[lang] || STRINGS.en;
  const text = hasLink ? t.joinText : t.joinIncomplete;
  return (
    header(t.pageTitle) +
    `<section class="log-error"${hasLink ? '' : ' role="alert"'}><p>${escapeHTML(text)}</p></section>` +
    `<section class="log-actions"><div class="log-get"><div class="store-links">${appStoreButton(lang)}</div></div></section>`
  );
}

if (typeof document !== 'undefined' && document.getElementById('join')) {
  const lang = pickLocale(navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]);
  document.documentElement.lang = INTL_LOCALE[lang] || lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  const hasLink = location.hash.length > 1;
  document.getElementById('join').innerHTML = joinHTML(lang, hasLink);
  document.title = (STRINGS[lang] || STRINGS.en).pageTitle;
}
