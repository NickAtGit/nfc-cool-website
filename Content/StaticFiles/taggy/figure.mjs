/** Taggy himself: the full card with sunglasses, logo, arms, legs and sneakers, in the card's own units (634 x 1005). */
import { ART } from './mouth.mjs';

// gloves: wrist at 0, fingers along +x, thumb on the -y side
const hands = {
  fist: { thumb: 'M7-6C12-13 18-13.500 23-11', fingers: ['M16 6.500C21 8 25 8 28 6.500', 'M17 .8C23 2 28 2 32 .8', 'M16-5C22-5 27-5 30.500-5.200'] },
  open: { thumb: 'M7-5C9-11 12-16 16-20', fingers: ['M15 6C22 8 28 11 33 13.500', 'M17 0H37', 'M15-6C22-8 28-10.500 33-12.500'] } };
function arm(path, hx, hy, deg, kind, flip) {
  const ink = '#1C1C1E', white = '#F3F7FC', digit = d => `<path d="${d}" stroke="${ink}" stroke-width="10.6"/><path d="${d}" stroke="${white}" stroke-width="7.4"/>`;
  const h = hands[kind], palm = (c, w) => `<ellipse cx="12" cy="0" rx="${10.4 + w}" ry="${9.4 + w}" fill="${c}"/>`;
  return `<g fill="none" stroke-linecap="round"><path class="hose-a" d="${path}"/><path class="hose-b" d="${path}"/></g>
  <g transform="translate(${hx} ${hy}) rotate(${deg}) scale(6.8 ${flip ? -6.8 : 6.8})" fill="none" stroke-linecap="round">
  ${palm(ink, 1.6)}${h.fingers.map(digit).join('')}${digit(h.thumb)}${palm(white, 0)}
  ${kind === 'open' ? '<path d="M8-7C13-6 15-2 14 3" stroke="#B9C6D6" stroke-width="1.3"/>' : `<path d="M10-3.600h6M10 0h6M10 3.600h6" stroke="${ink}" stroke-width="1.4"/>`}
  <ellipse cx="0" cy="0" rx="4.600" ry="10" fill="${white}" stroke="${ink}" stroke-width="1.6"/></g>`;
}
const leg = (x, side) => `<g fill="none" stroke-linecap="round"><path class="hose-a" d="M${x} 990Q${x + side * 14} 1080 ${x + side * 6} 1160"/><path class="hose-b" d="M${x} 990Q${x + side * 14} 1080 ${x + side * 6} 1160"/></g>
  <g transform="translate(${x + side * 6} 1180) scale(${side * 1.12} 1.12) rotate(8)" stroke="#1C1C1E" stroke-width="8" stroke-linejoin="round">
  <rect x="-30" y="-44" width="60" height="50" rx="8" fill="#fff"/><path d="M-28-26h56" stroke="#1A74E8" stroke-width="9"/>
  <path d="M-46 0H40C46 28 72 42 102 54C128 64 138 84 138 104H-52C-58 62-52 30-46 0Z" fill="#1A74E8"/>
  <path d="M90 50C126 60 140 82 138 104H76C72 82 76 62 90 50Z" fill="#fff"/>
  <rect x="-60" y="98" width="206" height="28" rx="13" fill="#fff"/><path d="M14 20l36-14M24 40l38-16M40 58l34-20" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g>`;
const VIEW = 'viewBox="-433 -60 1500 1460" aria-hidden="true"';
// Each leg is a picture of its own behind the card, so the browser can swing it without redrawing him. It turns around its hip.
const legs = [[175, -1], [459, 1]].map(([x, side], i) => `<span class="leg l${i}" style="transform-origin:${((x + 433) / 15).toFixed(2)}% 72.6%"><svg ${VIEW}>${leg(x, side)}</svg></span>`).join('');
export const figure = () => `${legs}<svg class="taggy-body" ${VIEW}>
  ${arm('M6 633C-100 640-160 720-150 836', -150, 846, 88, 'fist', false)}
  <g class="down-arm">${arm('M628 633C734 640 794 720 784 836', 784, 846, 92, 'fist', true)}</g>
  <g class="wave-arm">${arm('M628 633C750 690 840 640 822 520', 822, 510, -84, 'open', false)}</g>
  <defs><linearGradient id="taggy-card" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#E9F0F9"/></linearGradient></defs>
  <rect width="634" height="1005" rx="46" fill="url(#taggy-card)" stroke="#BFD0E4" stroke-width="8"/>
  <image href="/taggy/face.webp" width="634" height="1005"/>
  <g transform="translate(${ART.AT}) rotate(-4.18) scale(1 -1)"><clipPath id="taggy-lips"><path class="lips"/></clipPath>
  <path class="lips" fill="#242424" stroke="#242424" stroke-width="11" stroke-linejoin="round"/><g clip-path="url(#taggy-lips)"><path class="tongue" fill="#ED5555"/><path class="teeth" fill="#fff"/></g></g>
  <image href="/taggy/glasses.webp" x="-54" y="278" width="742" height="295" preserveAspectRatio="none"/></svg>`;
