/* Business card tools under /tools/: the contact (vCard) QR code generator and
   the email signature generator. Pure functions only (no DOM), so
   Scripts/tools/tests can pin them. */

/** Escape a vCard 3.0 text value (RFC 2426): backslash, comma, semicolon, newline. */
export function vcardEscape(value) {
  return String(value ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')
    .replace(/\r\n|\r|\n/g, '\\n');
}

/** A website as a full link: adds https:// when there is no scheme. */
export function normalizeUrl(url) {
  const u = String(url ?? '').trim();
  if (!u) return '';
  return /^[a-z][a-z0-9+.-]*:/i.test(u) ? u : 'https://' + u;
}

/**
 * The vCard a phone saves when it scans the code. Only the fields that are
 * filled in are written, so the QR code stays as small as it can be.
 */
export function contactVcard(f) {
  const first = (f.first || '').trim();
  const last = (f.last || '').trim();
  const full = [first, last].filter(Boolean).join(' ');
  const lines = ['BEGIN:VCARD', 'VERSION:3.0'];
  lines.push(`N:${vcardEscape(last)};${vcardEscape(first)};;;`);
  lines.push(`FN:${vcardEscape(full)}`);
  if (f.org) lines.push(`ORG:${vcardEscape(f.org.trim())}`);
  if (f.title) lines.push(`TITLE:${vcardEscape(f.title.trim())}`);
  if (f.mobile) lines.push(`TEL;TYPE=CELL:${f.mobile.trim()}`);
  if (f.work) lines.push(`TEL;TYPE=WORK:${f.work.trim()}`);
  if (f.email) lines.push(`EMAIL;TYPE=INTERNET:${f.email.trim()}`);
  if (f.url) lines.push(`URL:${normalizeUrl(f.url)}`);
  if (f.street || f.city || f.zip || f.country) {
    lines.push(`ADR;TYPE=WORK:;;${vcardEscape(f.street)};${vcardEscape(f.city)};;${vcardEscape(f.zip)};${vcardEscape(f.country)}`);
  }
  if (f.note) lines.push(`NOTE:${vcardEscape(f.note.trim())}`);
  lines.push('END:VCARD');
  return lines.join('\r\n');
}

/** UTF-8 length of a string: what the QR code has to carry. */
export function byteLength(s) {
  return new TextEncoder().encode(s).length;
}

/** An SVG of a QR matrix: one path, crisp edges, a quiet zone of `margin` modules.
    `badge` is trusted SVG markup in a 24 by 24 box, drawn in a circle over the middle: it hides
    about 6% of the code, so make the code with error correction H. */
export function qrSvg(isDark, count, { margin = 4, fg = '#000000', bg = '#ffffff', label = 'QR code', badge = '' } = {}) {
  const size = count + margin * 2;
  let d = '';
  for (let r = 0; r < count; r++) {
    let c = 0;
    while (c < count) {
      if (!isDark(r, c)) { c++; continue; }
      const start = c;
      while (c < count && isDark(r, c)) c++;
      d += `M${start + margin} ${r + margin}h${c - start}v1h-${c - start}z`;
    }
  }
  const middle = size / 2, radius = count * 0.12; // the light ring around it is a sixth wider
  const mark = badge && `<g shape-rendering="geometricPrecision"><circle cx="${middle}" cy="${middle}" r="${radius * 7 / 6}" fill="${bg}"/>`
    + `<circle cx="${middle}" cy="${middle}" r="${radius}" fill="${fg}"/>`
    + `<g transform="translate(${middle - radius} ${middle - radius}) scale(${radius / 12})" fill="none" stroke="${bg}">${badge}</g></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" role="img" aria-label="${escapeHtml(label)}">`
    + `<rect width="${size}" height="${size}" fill="${bg}"/><path fill="${fg}" d="${d}"/>${mark}</svg>`;
}

// --- Email signature ----------------------------------------------------------
export function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** A colour the signature may use: #RGB or #RRGGBB, else the brand blue. */
export function safeColor(c) {
  return /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(c ?? '').trim()) ? c.trim() : '#1A60CE';
}

/** Only http(s) and mailto/tel links make it into a signature. */
function safeHref(url) {
  const u = normalizeUrl(url);
  return /^(https?:|mailto:|tel:)/i.test(u) ? u : '';
}

const telHref = (n) => 'tel:' + String(n).replace(/[^\d+]/g, '');
const shortUrl = (u) => u.replace(/^https?:\/\//i, '').replace(/\/$/, '');

/**
 * Email signature HTML. Tables and inline styles only, because that is the
 * one dialect Gmail, Outlook and Apple Mail all keep when you paste.
 * `labels` carries the words for the card link, so a page can translate them.
 */
export function signatureHtml(f, labels = {}) {
  const accent = safeColor(f.color);
  const font = 'Arial,Helvetica,sans-serif';
  const name = escapeHtml((f.name || '').trim());
  const roleParts = [f.title, f.org].map((x) => (x || '').trim()).filter(Boolean).map(escapeHtml);
  const lines = [];
  if (f.phone) lines.push(`<a href="${escapeHtml(telHref(f.phone))}" style="color:#4a4f55;text-decoration:none;">${escapeHtml(f.phone.trim())}</a>`);
  if (f.email) lines.push(`<a href="mailto:${escapeHtml(f.email.trim())}" style="color:#4a4f55;text-decoration:none;">${escapeHtml(f.email.trim())}</a>`);
  const site = safeHref(f.website);
  if (site) lines.push(`<a href="${escapeHtml(site)}" style="color:#4a4f55;text-decoration:none;">${escapeHtml(shortUrl(site))}</a>`);
  const card = safeHref(f.card);
  const cardLabel = escapeHtml(labels.card || 'Save my contact');

  let html = `<table cellpadding="0" cellspacing="0" border="0" style="font-family:${font};font-size:13px;line-height:1.45;color:#212529;border-collapse:collapse;">`
    + `<tr><td style="border-left:3px solid ${accent};padding:2px 0 2px 12px;">`;
  if (name) html += `<div style="font-size:16px;font-weight:bold;color:#212529;">${name}</div>`;
  if (roleParts.length) html += `<div style="color:${accent};font-weight:bold;">${roleParts.join(' | ')}</div>`;
  if (lines.length) html += `<div style="padding-top:6px;color:#4a4f55;">${lines.join(' &nbsp;|&nbsp; ')}</div>`;
  if (card) html += `<div style="padding-top:8px;"><a href="${escapeHtml(card)}" style="display:inline-block;padding:5px 12px;border-radius:4px;background:${accent};color:#ffffff;font-weight:bold;text-decoration:none;">${cardLabel}</a></div>`;
  html += '</td></tr></table>';
  return html;
}

/** The plain-text twin, for mail clients that paste text only. */
export function signatureText(f, labels = {}) {
  const out = [];
  if (f.name) out.push(f.name.trim());
  const role = [f.title, f.org].map((x) => (x || '').trim()).filter(Boolean).join(' | ');
  if (role) out.push(role);
  const contact = [f.phone, f.email, safeHref(f.website) && shortUrl(safeHref(f.website))].map((x) => (x || '').trim()).filter(Boolean);
  if (contact.length) out.push(contact.join(' | '));
  const card = safeHref(f.card);
  if (card) out.push(`${labels.card || 'Save my contact'}: ${card}`);
  return out.join('\n');
}
