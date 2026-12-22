// The access link page, /log/join/#<key> (Content/Pages/LogJoin{.<lang>}.md). The fragment is a secret
// key meant for the app: it is never decoded, shown, stored or sent. The one thing asked of it is
// whether it is empty; when it is, the hero's lead says the link is incomplete.
import { STRINGS, pickLocale } from '../strings.mjs';

export function joinLead(lang, hasLink) {
  const t = STRINGS[lang] || STRINGS.en;
  return hasLink ? t.joinText : t.joinIncomplete;
}

if (typeof document !== 'undefined' && document.querySelector('.log-join-lead')) {
  const lead = document.querySelector('.log-join-lead');
  const lang = pickLocale([document.documentElement.lang]);
  const hasLink = location.hash.length > 1;
  lead.textContent = joinLead(lang, hasLink);
  if (!hasLink) lead.setAttribute('role', 'alert');
}
