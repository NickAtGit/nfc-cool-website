/* The barcode generator's glue around the vendored bwip-js (bwip-js.mjs), which
   draws every type: the options a type is drawn with, what a bwip-js error means
   in words a translation can carry, and the size of the picture. Pure, no DOM, so
   Scripts/tools/tests can pin it.

   The types themselves are the <option>s of the page's format menu, each with
   its bwip-js id as the value, data-example (a text that encodes) and data-kind:
     linear  bars with the text under them (the "show the text" box applies)
     2d      a matrix or stacked code, no text
     postal  bars the post reads, no text */

/** bwip-js options for one type: quiet zones in modules, a white background, the text centred under linear bars. */
export function drawOptions({ bcid, text, kind = 'linear', showText = true, extra = '' }) {
  const opts = {
    bcid,
    text,
    scale: 2,
    backgroundcolor: 'FFFFFF',
    paddingwidth: kind === '2d' ? 4 : 10,
    paddingheight: kind === '2d' ? 4 : 5,
  };
  if (kind === 'linear' && showText) {
    opts.includetext = true;
    opts.textxalign = 'center';
  }
  return { ...opts, ...parseExtra(extra) };
}

/** A type's fixed options from its data-options attribute, "version=R13x77" or "includecheck=true". */
export function parseExtra(extra) {
  const out = {};
  for (const pair of String(extra ?? '').trim().split(/\s+/)) {
    const m = /^([a-z]+)=([A-Za-z0-9]+)$/.exec(pair);
    if (m) out[m[1]] = m[2] === 'true' ? true : m[2] === 'false' ? false : m[2];
  }
  return out;
}

/**
 * Which message a bwip-js error gets. bwip-js errors start with a stable id,
 * "bwipp.ean13badCheckDigit#6915: ...", which says what went wrong in English:
 *   check    the check digit does not match the other digits
 *   tooLong  more than the largest symbol of the type holds
 *   gs1      GS1 data not written as (AI)value pairs
 *   format   anything else: wrong length or characters the type does not take
 */
export function errorKind(error) {
  const id = String(error?.message ?? error ?? '').split(/[#:]/)[0];
  if (/CheckDigit/i.test(id)) return 'check';
  if (/TooLong|NoValidSymbol|TooBig|Overflow/i.test(id)) return 'tooLong';
  if (/GS1/i.test(id)) return 'gs1';
  return 'format';
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** bwip-js's SVG with a name for screen readers and crisp edges at any size. */
export function labelSvg(svg, label) {
  return svg.replace(/^<svg /, `<svg role="img" aria-label="${esc(label)}" shape-rendering="crispEdges" `);
}

/** Width and height from the SVG's viewBox. */
export function svgSize(svg) {
  const m = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  return m ? { width: +m[1], height: +m[2] } : { width: 300, height: 150 };
}

/** The PNG's pixel size: a whole multiple of the drawing (so every bar stays sharp), about 1200 px on its long side. */
export function pngSize({ width, height }) {
  const scale = Math.max(1, Math.round(1200 / Math.max(width, height)));
  return { width: width * scale, height: height * scale };
}
