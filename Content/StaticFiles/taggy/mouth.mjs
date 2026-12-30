/**
 * Taggy's mouth: the shapes from his films, how text turns into them, and how they are drawn.
 * Pure apart from drawMouth, which only sets path data on the figure it is given.
 */
export const ART = {"GRIN":[[-102.7,-0.7],[-103.2,-0.7],[-103.7,-0.7],[-104.2,-0.8],[-104.7,-0.9],[-105.1,-1.0],[-105.6,-1.2],[-106.0,-1.4],[-106.4,-1.6],[-106.9,-1.8],[-107.2,-2.1],[-107.6,-2.3],[-108.0,-2.7],[-108.3,-3.0],[-108.6,-3.3],[-108.9,-3.7],[-109.1,-4.1],[-109.3,-4.6],[-109.5,-5.0],[-111.3,-10.8],[-112.8,-17.7],[-113.8,-25.6],[-114.2,-34.3],[-113.9,-43.5],[-112.8,-53.2],[-110.8,-63.1],[-107.8,-73.1],[-103.6,-82.9],[-98.2,-92.4],[-91.3,-101.5],[-83.0,-109.9],[-73.1,-117.4],[-61.4,-123.9],[-47.9,-129.1],[-32.5,-133.0],[-14.9,-135.3],[4.8,-135.9],[21.1,-134.8],[35.9,-132.3],[49.3,-128.6],[61.2,-123.8],[71.8,-117.9],[81.0,-111.2],[89.0,-103.6],[95.8,-95.5],[101.5,-86.8],[106.0,-77.7],[109.5,-68.3],[112.0,-58.7],[113.5,-49.1],[114.2,-39.7],[114.0,-30.4],[113.0,-21.4],[111.3,-12.9],[108.9,-5.0],[108.7,-4.5],[108.5,-4.0],[108.2,-3.5],[107.9,-3.1],[107.6,-2.7],[107.3,-2.3],[106.9,-2.0],[106.5,-1.6],[106.1,-1.3],[105.6,-1.1],[105.2,-0.8],[104.7,-0.6],[104.2,-0.4],[103.7,-0.3],[103.2,-0.2],[102.6,-0.1],[102.1,-0.0],[101.6,0.0]],"TEETH":[[-85.3,-0.1],[86.2,0.5],[83.1,-17.6],[82.6,-19.9],[82.0,-22.2],[81.1,-24.3],[80.1,-26.4],[79.0,-28.4],[77.7,-30.3],[76.3,-32.0],[74.8,-33.7],[73.1,-35.2],[71.3,-36.6],[69.5,-37.8],[67.5,-38.9],[65.4,-39.9],[63.3,-40.7],[61.1,-41.3],[58.8,-41.8],[56.5,-42.1],[54.1,-42.2],[-52.6,-42.5],[-54.9,-42.4],[-57.2,-42.2],[-59.4,-41.7],[-61.6,-41.1],[-63.7,-40.4],[-65.8,-39.5],[-67.7,-38.4],[-69.6,-37.2],[-71.4,-35.8],[-73.0,-34.4],[-74.6,-32.8],[-76.0,-31.1],[-77.3,-29.2],[-78.5,-27.3],[-79.5,-25.3],[-80.4,-23.2],[-81.1,-21.0],[-81.6,-18.7]],"TONGUE":[[-68.9,-113.1],[-64.0,-109.7],[-58.4,-106.5],[-52.3,-103.3],[-45.6,-100.3],[-38.4,-97.5],[-30.7,-95.2],[-22.5,-93.2],[-14.0,-91.8],[-5.1,-91.0],[4.1,-90.8],[13.6,-91.4],[23.3,-92.9],[33.2,-95.3],[43.3,-98.7],[53.5,-103.2],[63.8,-108.9],[74.1,-115.8],[65.2,-121.2],[56.0,-125.6],[46.5,-129.1],[36.8,-131.9],[26.9,-133.9],[17.0,-135.2],[7.2,-135.9],[-2.4,-136.0],[-11.9,-135.5],[-21.0,-134.6],[-29.8,-133.3],[-38.1,-131.5],[-45.8,-129.5],[-52.9,-127.2],[-59.2,-124.6],[-64.8,-122.0],[-69.4,-119.2],[-73.1,-116.3]],"AT":[327.0,582.9]};
/* His mouth, with the shapes of the films (taggy2.py): half width, corner height, upper lip, lower lip, boxiness below and above, smile, own (1 = the logo's grin), teeth, tongue */
export const SHAPES = { grin: [110,0,0,134,2.1,2,0,1,1,1], smile: [92,-34,-24,30,2,2,14,0,0,0], A: [98,0,4,150,2.1,2.4,0,.3,1,1], E: [110,0,0,92,2.2,2,4,.3,1,.8], I: [112,-4,-2,64,2.3,2,8,.2,1,.5],
  O: [66,-34,38,92,2,2,0,0,.25,.7], U: [44,-46,28,50,2,2,0,0,0,.4], M: [88,-38,-16,23,2,2,10,0,0,0], F: [90,-10,-4,40,2.3,2,6,0,1,0], L: [98,-4,0,80,2.2,2,4,.2,1,1.2], S: [104,-8,-2,46,2.5,2,6,0,1,0], R: [74,-20,14,70,2.1,2,0,0,.6,.8] };
const even = (p, k) => { const d = [0]; for (let i = 1; i < p.length; i++) d.push(d[i-1] + Math.hypot(p[i][0]-p[i-1][0], p[i][1]-p[i-1][1])); const o = []; let j = 0;
  for (let i = 0; i < k; i++) { const u = d.at(-1) * i / k; while (d[j+1] < u) j++; const f = (u - d[j]) / (d[j+1] - d[j] || 1); o.push([p[j][0] + (p[j+1][0]-p[j][0])*f, p[j][1] + (p[j+1][1]-p[j][1])*f]); } return o; };
const halves = P => { let a = 0; P.forEach((p, i) => { const q = P[(i+1) % P.length]; a += p[0]*q[1] - q[0]*p[1]; }); if (a < 0) P = [...P].reverse(); const n = P.length, best = f => P.reduce((b, p, i) => f(p) > f(P[b]) ? i : b, 0), l = best(p => p[1]-p[0]), r = best(p => p[0]+p[1]);
  const go = (a, b) => Array.from({ length: (b - a + n) % n + 1 }, (_, i) => P[(a+i) % n]); return [...even(go(l, r), 48), ...even(go(r, l), 32)]; };
const lipsOf = ([w, cy, up, lo, n, m, smile]) => { const lower = [], upper = [], f = (v, e) => Math.sign(v) * Math.abs(v) ** (2 / e);
  for (let i = 0; i <= 60; i++) { const a = Math.PI * i / 60, c = Math.cos(a), s = Math.max(0, Math.sin(a)); lower.push([-w * f(c, n), cy - lo * f(s, n)]); if (i && i < 60) upper.push([w * f(c, m), cy + up * f(s, m)]); }
  return halves([...lower, ...upper].map(([x, y]) => [x, y + smile * (x / w) ** 2])); };
const OWN = (() => { const b = lipsOf(SHAPES.grin); return halves(ART.GRIN).map((p, i) => [p[0]-b[i][0], p[1]-b[i][1]]); })();
const pathOf = P => 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';
export function drawMouth(el, s) { const [w, cy, up, lo, , , , own, teeth, tongue] = s, k = w / 110, P = lipsOf(s).map((p, i) => [p[0] + OWN[i][0]*own*k, p[1] + OWN[i][1]*own]), d = pathOf(P);
  el.querySelectorAll('.lips').forEach(e => e.setAttribute('d', d)); const top = cy + Math.max(0, up), low = cy - lo + 134;
  const open = Math.min(1, Math.max(0, up + lo) / 90);   // the teeth get shorter when he hardly opens his mouth
  el.querySelector('.teeth').setAttribute('d', pathOf(ART.TEETH.map(([x, y]) => [x*k, top + y * (teeth > .02 ? .45 + .55*open : 0) * Math.min(1, teeth)])));
  el.querySelector('.tongue').setAttribute('d', pathOf(ART.TONGUE.map(([x, y]) => [x*k, low - 134 + (y + 134) * tongue * (.5 + .5*open)]))); }
const mixOf = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f);

const CYRILLIC = { а: 'a', я: 'a', е: 'e', є: 'e', э: 'e', ё: 'o', и: 'i', і: 'i', ы: 'i', й: 'i', о: 'o', у: 'u', ю: 'u', м: 'm', б: 'b', п: 'p', в: 'v', ф: 'f',
  л: 'l', т: 't', д: 'd', н: 'n', р: 'r', с: 's', з: 's', ц: 's', ж: 's', ш: 's', щ: 's', ч: 's', к: 'k', г: 'g', ґ: 'g', х: 'k' };
const ARABIC = { ا: 'a', أ: 'a', آ: 'a', إ: 'i', ى: 'a', ة: 'a', ع: 'a', و: 'u', ي: 'i', م: 'm', ب: 'b', ف: 'f', ل: 'l', ت: 't', ط: 't', د: 'd', ض: 'd', ن: 'n', ر: 'r',
  س: 's', ص: 's', ز: 's', ش: 's', ج: 's', ك: 'k', ق: 'k', ه: 'e', ح: 'e', خ: 'k', غ: 'g', ث: 't', ذ: 'd', ظ: 'd' };
// Kana in rows of the vowel they end in; Hangul by its medial vowel (Unicode order).
const KANA = { a: 'あかさたなはまやらわがざだばぱぁゃ', i: 'いきしちにひみりぎじぢびぴぃ', u: 'うくすつぬふむゆるぐずづぶぷぅゅ', e: 'えけせてねへめれげぜでべぺぇ', o: 'おこそとのほもよろをごぞどぼぽぉょ' };
const JUNG = 'aaaaeeeeoaaeouoeiuuii';

/** One letter as the Latin letter whose mouth it shares: 'a'..'z', punctuation, ' ', or '' for silence. */
export function sound(c) {
  const code = c.codePointAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) return JUNG[Math.floor((code - 0xac00) % 588 / 28)];
  if (code >= 0x30a1 && code <= 0x30f6) c = String.fromCodePoint(code - 0x60);
  for (const v in KANA) if (KANA[v].includes(c)) return v;
  if (code >= 0x4e00 && code <= 0x9fff) return 'aeiou'[code % 5];              // an ideograph is one syllable; any clear vowel will do
  c = CYRILLIC[c] || ARABIC[c] || c;
  c = { 'ん': 'n', 'ı': 'i', 'ß': 's', 'ø': 'o', 'æ': 'a', 'œ': 'o' }[c] || c.normalize('NFD')[0];
  if ('.!?。！？؟¿¡'.includes(c)) return '.';
  if (',:;，、：،'.includes(c)) return ',';
  return /[a-z]/.test(c) ? c : /\s/.test(c) ? ' ' : '';
}
const syllable = c => /[\u3041-\u30f6\u4e00-\u9fff\uac00-\ud7a3]/.test(c);

/** When which mouth shape is reached, in ms. Vowels and closed lips are shown clearly, other consonants only hint at theirs, so he doesn't flap. */
export function score(text, lang = 'en') {
  const beats = [], chars = [...text.toLocaleLowerCase(lang)], low = chars.map(sound); let at = 0, last = SHAPES.smile;
  low.forEach((c, i) => {
    let s = null, f = 1, len = syllable(chars[i]) ? 125 : 58; const word = low.slice(0, i).join('').split(/[^a-z]/).pop();
    const end = !/[a-z]/.test(low[i + 1] || ' ');
    if (!c || (c === low[i - 1] && !syllable(chars[i]))) s = null;
    else if (lang === 'en' && c === 'e' && end && /..[^aeiou]$/.test(word)) s = null;                   // the silent e of "like"
    else if (c === 'a') [s, f] = ['A', .8]; else if (c === 'e') [s, f] = ['E', .85]; else if (c === 'i' || (c === 'y' && word)) [s, f] = ['I', .9];
    else if (c === 'o') s = 'O'; else if ('uw'.includes(c)) [s, f] = ['U', .85]; else if ('mbp'.includes(c)) s = 'M'; else if ('fv'.includes(c)) [s, f] = ['F', .9];
    else if ('ltdn'.includes(c)) [s, f] = ['L', .4]; else if ('szcxjgkqyh'.includes(c)) [s, f] = ['S', .45]; else if (c === 'r') [s, f] = ['R', .4];
    else if (c === '.') { s = 'smile'; len = 260; } else if (c === ',') { s = 'smile'; f = .7; len = 150; } else if (c === ' ') { s = 'smile'; f = .3; }
    if (s) last = mixOf(last, SHAPES[s], f);
    beats.push({ at, shape: last }); at += len;
  });
  beats.end = at; return beats;
}
