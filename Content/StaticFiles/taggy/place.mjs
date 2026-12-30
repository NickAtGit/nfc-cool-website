/** Where Taggy stands, as plain numbers. `corner` is { r: right side, b: bottom }, `nav` the height of the header. */
export const OPEN_ROOM = 158;          // from his centre to the edge, so the whole circle fits
const ABOVE = 74;                      // the bubble over the circle, below the header

/** Too low for the circle, the bubble and the header together (a phone on its side): then the circle opens without its bubble, over the header. */
export const isFlat = (h, nav) => h < OPEN_ROOM * 2 + ABOVE + nav;

export function spot(corner, { w, h, nav, wide, open, tucked }) {
  if (open) {
    const x = w < OPEN_ROOM * 2 ? w / 2 : corner.r ? w - OPEN_ROOM : OPEN_ROOM;
    return { x, y: isFlat(h, nav) ? h / 2 : corner.b ? h - OPEN_ROOM : OPEN_ROOM + nav + ABOVE };
  }
  const x = tucked ? (wide ? -9 : -8) : wide ? 58 : 46, y = wide ? 70 : 62;
  return { x: corner.r ? w - x : x, y: corner.b ? h - y : y + nav + 14 };
}

/** The corner a throw reaches: where he would be half a second later. */
export const thrownTo = (p, w, h) => ({ r: p.x + p.vx * .5 > w / 2, b: p.y + p.vy * .5 > h / 2 });

export const writeCorner = c => (c.b ? 'bottom' : 'top') + '-' + (c.r ? 'right' : 'left');
export function readCorner(value, rtl = false) {
  const m = /^(top|bottom)-(left|right)$/.exec(value || '');
  return m ? { r: m[2] === 'right', b: m[1] === 'bottom' } : { r: !rtl, b: true };
}

/** What stands under an account's name in the bubble. */
export function handleOf(href) {
  const url = new URL(href), last = url.pathname.split('/').filter(Boolean).pop() || '';
  if (/(^|\.)(linkedin|facebook)\.com$/.test(url.hostname)) return 'NFC.cool';
  if (url.hostname === 'indieapps.space') return last + '@' + url.hostname;
  return last.replace(/^@?/, '@');
}
