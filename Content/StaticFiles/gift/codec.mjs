/* The gift link: https://nfc.cool/gift/#<version><theme><base64url data>. Everything sits after the #, so a
   gift is never sent to the server. The iOS app writes the same format (GiftLink.swift); both are tested
   against Scripts/gift/fixtures/gifts.json. Written tags live for years: never change what a code means. */

const VERSION = '1';
const SEPARATOR = '\u001f';

/** neutral, birthday, wedding, new baby, graduation, thank you, Ramadan, Eid al-Fitr, Eid al-Adha, Mawlid, Christmas,
 *  Easter, Hanukkah, Diwali, Lunar New Year, Valentine's Day, Mother's Day, Father's Day */
export const THEME_CODES = [...'nbwygtreapcohdlvmf'];

const clean = (text = '') => text.replaceAll(SEPARATOR, '').trim();

/** The fragment, without its #. Throws when there is no message. */
export function encodeGift({ theme, to, from, message, link }) {
  if (!clean(message)) throw new Error('A gift needs a message');
  const fields = [to, from, message, clean(link).replace(/^https:\/\//i, '')].map(clean);
  while (!fields.at(-1)) fields.pop();
  const bytes = new TextEncoder().encode(fields.join(SEPARATOR));
  const data = btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join(''));
  return VERSION + theme + data.replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

/** The gift in a fragment, or null when it cannot be read. */
export function decodeGift(fragment) {
  const [, version, theme, data] = /^#?(.)(.)([A-Za-z0-9_-]+)$/.exec(fragment) ?? [];
  if (version !== VERSION) return null;
  let text;
  try {
    const binary = atob(data.replaceAll('-', '+').replaceAll('_', '/'));
    text = new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(binary, (c) => c.charCodeAt(0)));
  } catch {
    return null;
  }
  const fields = text.split(SEPARATOR);
  if (fields.length > 4) return null;
  const [to = '', from = '', message = '', link = ''] = fields.map(clean);
  if (!message) return null;
  return { theme: THEME_CODES.includes(theme) ? theme : 'n', to, from, message, link };
}

/** Where a gift's link goes and the domain to show under it, or null when it must not open. */
export function safeLink(link) {
  if (!link || /[\s\\]/.test(link)) return null;
  const full = /^https:\/\//i.test(link) ? link : `https://${link}`;
  let url;
  try {
    url = new URL(full);
  } catch {
    return null;
  }
  // "javascript:x" and "http://x" parse as a host with a port or an empty one once https:// is in front.
  if (url.protocol !== 'https:' || url.username || url.password || !url.hostname.includes('.')) return null;
  if (/^[a-z][a-z0-9+-]*:(?!\d)/i.test(link) && !/^https:/i.test(link)) return null;
  return link.startsWith('/') ? null : { href: url.href, domain: url.host };
}
