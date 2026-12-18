/* The QR code generator's rules: what a typed text becomes in the code, and
   whether two colours still scan. Pure, so Scripts/tools/tests can pin it; the
   QR matrix itself comes from the vendored qrcode.mjs and the SVG from
   bizcard.mjs's qrSvg. */

/** Error correction levels, the share of the code that can be covered or damaged and still read. */
export const LEVELS = ['L', 'M', 'Q', 'H'];

/**
 * What the code carries for what was typed. A link with a scheme stays as it is;
 * a bare web address (nfc.cool, www.nfc.cool/tools) gets https:// so the camera
 * offers to open it instead of showing it as text; anything else is plain text.
 * Returns { kind: 'empty' | 'link' | 'text', text }.
 */
export function qrContent(input) {
  const raw = String(input ?? '');
  const trimmed = raw.trim();
  if (!trimmed) return { kind: 'empty', text: '' };
  if (/^https?:\/\/\S+$/i.test(trimmed)) return { kind: 'link', text: trimmed };
  if (/^(?:www\.)?(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,24}(?::\d{1,5})?(?:[/?#]\S*)?$/i.test(trimmed)) {
    return { kind: 'link', text: 'https://' + trimmed };
  }
  // Text keeps its own spacing and line breaks: only the ends are trimmed.
  return { kind: 'text', text: trimmed };
}

/** #RGB or #RRGGBB as [r, g, b] from 0 to 255, or null. */
export function parseHex(c) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(c ?? '').trim());
  if (!m) return null;
  const h = m[1].length === 3 ? [...m[1]].map((x) => x + x).join('') : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}

/** Relative luminance (WCAG 2), 0 for black to 1 for white. */
export function luminance(rgb) {
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contrast ratio between two colours, 1 to 21. */
export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * Whether a code in `fg` on `bg` scans everywhere: 'ok', 'inverted' (a light
 * code on a dark background, which many scanners and older cameras do not read)
 * or 'low' (too little contrast). 4:1 is the line: below it, cameras in dim
 * light start to miss modules.
 */
export function colourCheck(fg, bg) {
  const f = parseHex(fg), b = parseHex(bg);
  if (!f || !b) return 'ok';
  if (luminance(f) > luminance(b)) return 'inverted';
  return contrast(f, b) < 4 ? 'low' : 'ok';
}

/** A colour safe to write into the SVG: #RRGGBB, else the fallback. */
export function safeHex(c, fallback) {
  const rgb = parseHex(c);
  return rgb ? '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase() : fallback;
}
