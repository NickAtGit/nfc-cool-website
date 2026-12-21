/* One look per theme code of codec.mjs. `print` draws the wrapping paper on a 512 px tile that repeats.
   ink(color, draw) prints; foil(color, draw) prints and shines like metal. Religious festivities get ornament
   only: no people, no religious figures, no scripture. */

const TAU = Math.PI * 2;
const at = (x, y, size, draw, turn = 0) => (g) => { g.save(); g.translate(x, y); g.rotate(turn); g.scale(size, size); g.beginPath(); draw(g); g.restore(); };
const fill = (path) => (g) => { path(g); g.fill(); };
const line = (width, path) => (g) => { g.lineWidth = width; g.lineCap = g.lineJoin = 'round'; path(g); g.stroke(); };
/** The usual half-drop repeat: two places for a large motif, two for a small one between them. */
const BIG = [[128, 128], [384, 384]], SMALL = [[384, 128], [128, 384]];

// ---- motifs, drawn around 0,0 about 1 unit in radius -------------------------------------------------------------
const dot = (g) => g.arc(0, 0, 1, 0, TAU);
const star = (points, inner) => (g) => {
  for (let i = 0; i < points * 2; i++) {
    const a = (Math.PI * i) / points - Math.PI / 2, r = i % 2 ? inner : 1;
    g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  g.closePath();
};
/** Two squares turned against each other, the eight-pointed star of Islamic tilework. */
const khatam = (g) => { for (const turn of [0, Math.PI / 4]) { for (let i = 0; i < 4; i++) { const a = turn + (i * Math.PI) / 2; g[i ? 'lineTo' : 'moveTo'](Math.cos(a), Math.sin(a)); } g.closePath(); } };
const crescent = (g) => { g.arc(0, 0, 1, 0.62, TAU - 0.62); g.arc(0.36, 0, 0.74, TAU - 0.9, 0.9, true); g.closePath(); };
const heart = (g) => { g.moveTo(0, 0.9); g.bezierCurveTo(-1.5, -0.1, -0.85, -1.15, 0, -0.42); g.bezierCurveTo(0.85, -1.15, 1.5, -0.1, 0, 0.9); };
const flower = (petals, long) => (g) => { for (let i = 0; i < petals; i++) { const a = (TAU * i) / petals; g.moveTo(0, 0); g.ellipse(Math.cos(a) * long, Math.sin(a) * long, long, long * 0.62, a, 0, TAU); } };
const leaf = (g) => { g.moveTo(0, -1); g.quadraticCurveTo(0.75, 0, 0, 1); g.quadraticCurveTo(-0.75, 0, 0, -1); };
const sprig = (g) => { for (const [x, y, a] of [[0, -0.75, 0], [0.32, -0.25, 0.8], [-0.32, -0.25, -0.8], [0.34, 0.25, 0.9], [-0.34, 0.25, -0.9]]) { g.save(); g.translate(x, y); g.rotate(a); g.scale(0.3, 0.34); leaf(g); g.restore(); } };
const stem = (g) => { g.moveTo(0, -0.5); g.lineTo(0, 1); };
const flake = (g) => { for (let i = 0; i < 6; i++) { g.save(); g.rotate((i * Math.PI) / 3); g.moveTo(0, 0); g.lineTo(0, -1); g.moveTo(-0.26, -0.86); g.lineTo(0, -0.6); g.lineTo(0.26, -0.86); g.moveTo(-0.2, -0.52); g.lineTo(0, -0.32); g.lineTo(0.2, -0.52); g.restore(); } };
const fir = (g) => { for (const [y, w] of [[-1, 0.42], [-0.55, 0.62], [-0.05, 0.82]]) { g.moveTo(0, y); g.lineTo(w, y + 0.72); g.lineTo(-w, y + 0.72); g.closePath(); } };
const trunk = (g) => g.rect(-0.12, 0.67, 0.24, 0.3);
const lantern = (g) => { g.moveTo(-0.2, -0.62); g.lineTo(0.2, -0.62); g.lineTo(0.55, -0.2); g.lineTo(0.42, 0.62); g.lineTo(-0.42, 0.62); g.lineTo(-0.55, -0.2); g.closePath(); g.rect(-0.3, 0.68, 0.6, 0.14); g.moveTo(0.13, -0.8); g.arc(0, -0.8, 0.13, 0, TAU); };
const glow = (g) => { g.moveTo(0, -0.36); g.quadraticCurveTo(0.34, 0.02, 0.24, 0.42); g.lineTo(-0.24, 0.42); g.quadraticCurveTo(-0.34, 0.02, 0, -0.36); };
const egg = (g) => { g.moveTo(0, -1); g.bezierCurveTo(0.46, -1, 0.78, -0.3, 0.78, 0.2); g.bezierCurveTo(0.78, 0.67, 0.44, 0.98, 0, 0.98); g.bezierCurveTo(-0.44, 0.98, -0.78, 0.67, -0.78, 0.2); g.bezierCurveTo(-0.78, -0.3, -0.46, -1, 0, -1); };
/** Paint on an egg ends at its shell. */
const onEgg = (draw) => (g) => { egg(g); g.clip(); g.beginPath(); draw(g); };
const hoops = (...hoop) => (g) => { for (const [y, h] of hoop) g.rect(-1, y, 2, h); };
const zigzag = (y) => (g) => { g.moveTo(-1, y); for (let i = 1; i <= 10; i++) g.lineTo(-1 + i * 0.2, i % 2 ? y - 0.2 : y); };
const wave = (y) => (g) => { g.moveTo(-1, y); for (let i = 0; i < 5; i++) g.quadraticCurveTo(-0.8 + i * 0.4, i % 2 ? y + 0.2 : y - 0.2, -0.6 + i * 0.4, y); };
const beads = (y, r) => (g) => { for (let x = -0.6; x < 0.7; x += 0.3) { g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); } };
const balloon = (g) => { g.ellipse(0, -0.3, 0.6, 0.72, 0, 0, TAU); g.moveTo(0, 0.38); g.lineTo(0.12, 0.54); g.lineTo(-0.12, 0.54); g.closePath(); };
const string = (g) => { g.moveTo(0, 0.55); g.bezierCurveTo(0.25, 0.8, -0.2, 1, 0.05, 1.3); };
const diya = (g) => { g.moveTo(-0.95, 0.1); g.quadraticCurveTo(0, 0.3, 0.95, 0.1); g.quadraticCurveTo(0.6, 0.85, 0, 0.85); g.quadraticCurveTo(-0.6, 0.85, -0.95, 0.1); };
const flame = (g) => { g.moveTo(0, -0.95); g.quadraticCurveTo(0.42, -0.3, 0, 0.02); g.quadraticCurveTo(-0.42, -0.3, 0, -0.95); };
const cap = (g) => { g.moveTo(0, -0.6); g.lineTo(1, -0.18); g.lineTo(0, 0.24); g.lineTo(-1, -0.18); g.closePath(); g.moveTo(-0.52, 0.12); g.lineTo(0, 0.34); g.lineTo(0.52, 0.12); g.lineTo(0.52, 0.5); g.quadraticCurveTo(0, 0.8, -0.52, 0.5); g.closePath(); };
const tassel = (g) => { g.moveTo(0, -0.18); g.lineTo(0.78, -0.02); g.lineTo(0.78, 0.6); };
const rings = (g) => { g.moveTo(0.22, 0); g.arc(-0.36, 0, 0.58, 0, TAU); g.moveTo(0.94, 0); g.arc(0.36, 0, 0.58, 0, TAU); };
const cloud = (g) => { g.moveTo(-0.9, 0.4); g.arc(-0.55, 0.1, 0.42, 2.4, 4.7); g.arc(0, -0.15, 0.55, 3.5, 5.9); g.arc(0.55, 0.12, 0.4, 4.6, 0.8); g.closePath(); };
/** A stork in flight with a bundle in its beak, in the parts that take different inks. */
const stork = {
  white: (g) => {
    g.ellipse(-0.05, 0.02, 0.44, 0.19, -0.12, 0, TAU); g.closePath();
    g.moveTo(-0.4, -0.02); g.lineTo(-0.72, 0.02); g.lineTo(-0.42, 0.16); g.closePath();
    g.moveTo(0.2, -0.12); g.bezierCurveTo(0.42, -0.14, 0.38, -0.4, 0.52, -0.5); g.lineTo(0.66, -0.4); g.bezierCurveTo(0.54, -0.26, 0.56, 0.02, 0.28, 0.1); g.closePath();
    g.moveTo(0.73, -0.46); g.arc(0.6, -0.46, 0.13, 0, TAU);
    g.moveTo(0.2, -0.06); g.bezierCurveTo(0.14, -0.5, -0.14, -0.86, -0.5, -1); g.bezierCurveTo(-0.5, -0.6, -0.46, -0.3, -0.26, 0.02); g.closePath();
  },
  dark: (g) => { g.moveTo(-0.5, -1); g.bezierCurveTo(-0.3, -0.92, -0.14, -0.8, -0.03, -0.64); g.lineTo(-0.16, -0.6); g.lineTo(-0.2, -0.46); g.lineTo(-0.31, -0.45); g.lineTo(-0.34, -0.3); g.lineTo(-0.43, -0.32); g.bezierCurveTo(-0.5, -0.55, -0.51, -0.8, -0.5, -1); g.moveTo(0.66, -0.49); g.arc(0.635, -0.49, 0.025, 0, TAU); },
  beak: (g) => { g.moveTo(0.7, -0.53); g.lineTo(1.08, -0.36); g.lineTo(0.7, -0.39); g.closePath(); },
  legs: (g) => { g.moveTo(-0.34, 0.12); g.lineTo(-0.98, 0.26); g.moveTo(-0.3, 0.16); g.lineTo(-0.94, 0.36); },
  bundle: (g) => { g.moveTo(0.98, -0.38); g.bezierCurveTo(1.0, -0.1, 1.3, 0.02, 1.26, 0.26); g.bezierCurveTo(1.22, 0.5, 0.74, 0.5, 0.7, 0.26); g.bezierCurveTo(0.66, 0.02, 0.94, -0.1, 0.98, -0.38); g.moveTo(0.98, -0.36); g.lineTo(0.84, -0.52); g.lineTo(0.94, -0.34); g.closePath(); },
  folds: (g) => { g.moveTo(0.97, -0.2); g.quadraticCurveTo(0.94, 0.04, 0.82, 0.2); g.moveTo(1, -0.2); g.quadraticCurveTo(1.04, 0.02, 1.13, 0.14); },
};
const flip = (draw) => (g) => { g.scale(-1, 1); draw(g); };
const david = (g) => { for (const s of [1, -1]) for (let i = 0; i <= 3; i++) { const a = (TAU * i) / 3 - (s * Math.PI) / 2; g[i ? 'lineTo' : 'moveTo'](Math.cos(a), Math.sin(a)); } };
const coin = (g) => { g.arc(0, 0, 1, 0, TAU); g.moveTo(0.72, 0); g.arc(0, 0, 0.72, 0, TAU); g.rect(-0.28, -0.28, 0.56, 0.56); };
const spread = (places, size, draw, turn) => places.map(([x, y], i) => at(x, y, size, draw, turn ? turn * (i % 2 ? -1 : 1) : 0));
const scatter = (n, size, draw, from = 3) => Array.from({ length: n }, (_, i) => { const a = (i * 0.754877 + from * 0.31) % 1, b = (i * 0.56984 + from * 0.17) % 1; return at(24 + a * 464, 24 + b * 464, size * (0.7 + ((i * 7) % 5) * 0.14), draw, i * 1.7); });

const GOLD = '#d9a441', CREAM = '#fff6e3';

export const THEMES = {
  n: { name: 'neutral', background: '#1d3f8f', glow: '#3f74d6', paper: '#f5f7fb', inside: '#dbe6fb', ribbon: '#2f6fe4', confetti: ['#2f6fe4', '#ffffff', '#ffc94d', '#7fb0ff'],
    print: (ink, foil) => { ink('#cddcf6', scatter(26, 11, fill(dot))); foil('#6b9bf0', scatter(12, 13, fill(star(4, 0.32)), 8)); } },
  b: { name: 'birthday', background: '#0c6076', glow: '#1f8ca0', paper: '#ffd23f', inside: '#fff1c4', ribbon: '#e8315b', confetti: ['#e8315b', '#ffd23f', '#ffffff', '#3bceac'],
    print: (ink, foil) => { ink('#c98b00', spread([...BIG, ...SMALL], 72, line(0.045, string))); ink('#e8315b', spread(BIG, 72, fill(balloon), 0.12)); ink('#0f8b8d', spread(SMALL, 72, fill(balloon), 0.12)); foil('#fff6d6', scatter(14, 12, fill(star(5, 0.45)), 5)); } },
  w: { name: 'wedding', background: '#5b5148', glow: '#85776a', paper: '#fbf8f2', inside: '#efe6d8', ribbon: '#d8c3a0', confetti: ['#ffffff', '#e6d3b1', '#f3dcd8', '#c9a86a'],
    print: (ink, foil) => { foil('#c9a86a', spread(BIG, 60, line(0.1, rings), 0.2)); ink('#dcd2c0', spread(SMALL, 74, fill(sprig), 0.5)); ink('#dcd2c0', spread(SMALL, 74, line(0.05, stem), 0.5)); } },
  y: { name: 'new baby', background: '#3b6a88', glow: '#548bab', paper: '#b9dcee', inside: '#fff5da', ribbon: '#f4b942', confetti: ['#ffffff', '#f8d27a', '#f3b7ad', '#a7d3e6'],
    print: (ink, foil) => {
      const storks = (draw) => [at(116, 136, 94, draw, -0.1), at(396, 392, 94, flip(draw), 0.1)];
      ink('#eaf6fc', spread(SMALL, 62, fill(cloud))); foil('#f0bf55', scatter(9, 11, fill(star(5, 0.5)), 6));
      ink('#e8743b', storks(line(0.045, stork.legs))); ink('#ffffff', storks(fill(stork.white))); ink('#33414d', storks(fill(stork.dark)));
      ink('#e8743b', storks(fill(stork.beak))); ink('#f59aa6', storks(fill(stork.bundle))); ink('#d8707f', storks(line(0.03, stork.folds)));
    } },
  g: { name: 'graduation', background: '#14233f', glow: '#2f4a7a', paper: '#1f3460', inside: '#f1ead9', ribbon: '#d9a441', confetti: ['#d9a441', '#ffffff', '#5f85c9', '#f3dfae'],
    print: (ink, foil) => { ink('#f1ead9', spread(BIG, 66, fill(cap), 0.16)); foil(GOLD, spread(BIG, 66, line(0.07, tassel), 0.16)); foil(GOLD, spread(SMALL, 26, fill(star(5, 0.45)))); foil(GOLD, scatter(10, 6, fill(dot), 9)); } },
  t: { name: 'thank you', background: '#2f4f3c', glow: '#52785f', paper: '#e9dfcb', inside: '#fbf6ea', ribbon: '#c25b3f', confetti: ['#c25b3f', '#fbf6ea', '#7d9a6d', '#e0b15c'],
    print: (ink, foil) => { ink('#6f8c60', spread(BIG, 88, fill(sprig), 0.45)); ink('#6f8c60', spread(BIG, 88, line(0.045, stem), 0.45)); ink('#c25b3f', spread(SMALL, 30, fill(heart), 0.2)); foil('#cf9d49', scatter(9, 7, fill(dot), 4)); } },
  r: { name: 'Ramadan', background: '#2a1c52', glow: '#574093', paper: '#3a2a70', inside: '#f3e4c2', ribbon: '#d9a441', confetti: ['#d9a441', '#f3e4c2', '#8f78cf', '#ffffff'],
    print: (ink, foil) => { foil(GOLD, spread(BIG, 82, fill(lantern))); ink('#ffe9ae', spread(BIG, 82, fill(glow))); foil(GOLD, spread(SMALL, 46, fill(crescent), 0.4)); foil('#cdb9f5', scatter(12, 9, fill(star(4, 0.3)), 5)); } },
  e: { name: 'Eid al-Fitr', background: '#0b4541', glow: '#1b7a70', paper: '#f4ead4', inside: '#dcefe9', ribbon: '#0f7a6e', confetti: ['#d9a441', '#f4ead4', '#2c9c8d', '#ffffff'],
    print: (ink, foil) => { ink('#12776b', spread(BIG, 66, fill(crescent), 0.4)); foil(GOLD, [at(150, 122, 20, fill(star(5, 0.45))), at(406, 378, 20, fill(star(5, 0.45)))]); foil(GOLD, spread(SMALL, 50, line(0.09, khatam))); foil(GOLD, spread(SMALL, 12, fill(khatam))); } },
  a: { name: 'Eid al-Adha', background: '#5a2a1c', glow: '#94513a', paper: '#7a2e2a', inside: '#f6e6cd', ribbon: '#e3b562', confetti: ['#e3b562', '#f6e6cd', '#c4633f', '#ffffff'],
    print: (ink, foil) => { foil('#e3b562', spread([...BIG, ...SMALL], 92, line(0.05, khatam))); ink('#f6e6cd', spread([...BIG, ...SMALL], 46, fill(khatam))); ink('#7a2e2a', spread([...BIG, ...SMALL], 22, fill(flower(8, 0.45)))); foil('#e3b562', [[256, 256], [0, 0], [512, 0], [0, 512], [512, 512], [256, 0], [256, 512], [0, 256], [512, 256]].map(([x, y]) => at(x, y, 15, fill(star(4, 0.4))))); } },
  p: { name: 'Mawlid', background: '#0d4a2b', glow: '#2b7d50', paper: '#14653b', inside: '#f5efdc', ribbon: '#f0e3bd', confetti: ['#f0e3bd', '#d9a441', '#57a878', '#ffffff'],
    print: (ink, foil) => { foil(GOLD, spread(BIG, 80, fill(flower(12, 0.5)))); ink('#14653b', spread(BIG, 38, fill(khatam))); foil(GOLD, spread(BIG, 18, fill(khatam))); ink('#f0e3bd', spread(SMALL, 56, line(0.07, khatam))); foil(GOLD, spread(SMALL, 20, fill(star(8, 0.6)))); } },
  c: { name: 'Christmas', background: '#7d1420', glow: '#b8323a', paper: '#154e38', inside: '#f5e6cb', ribbon: '#c3142a', confetti: ['#f5e6cb', '#c3142a', '#e7b84b', '#2f7d5b'],
    print: (ink, foil) => { ink('#f5e6cb', spread(BIG, 78, line(0.09, flake))); ink('#2f7d5b', spread(SMALL, 66, fill(fir))); ink('#a4763f', spread(SMALL, 66, fill(trunk))); foil('#e7b84b', SMALL.map(([x, y]) => at(x, y - 70, 15, fill(star(5, 0.45))))); foil('#e7b84b', scatter(13, 7, fill(dot), 7)); } },
  o: { name: 'Easter', background: '#44689a', glow: '#5f88bf', paper: '#fdf3d0', inside: '#e5f1d8', ribbon: '#e58fb0', confetti: ['#f6c85f', '#e58fb0', '#9ccf8c', '#ffffff'],
    print: (ink, foil) => {
      const blue = (draw) => [at(128, 128, 80, draw, 0.28)], pink = (draw) => [at(384, 384, 80, draw, -0.28)];
      ink('#6caed8', blue(fill(egg))); ink('#fffaf0', blue(fill(onEgg(hoops([-0.42, 0.1], [0.44, 0.1]))))); ink('#ffd766', blue(line(0.11, onEgg(zigzag(0.16))))); ink('#fffaf0', blue(fill(onEgg(beads(-0.62, 0.055)))));  ink('#fffaf0', blue(fill(onEgg(beads(0.72, 0.055)))));
      ink('#e5799f', pink(fill(egg))); ink('#ffd766', pink(fill(onEgg(hoops([-0.12, 0.34]))))); ink('#fffaf0', pink(fill(onEgg(beads(0.05, 0.085))))); ink('#fffaf0', pink(line(0.09, onEgg(wave(-0.42))))); ink('#fffaf0', pink(line(0.09, onEgg(wave(0.54)))));
      ink('#8fc47e', spread(SMALL, 56, fill(sprig), 0.4)); ink('#8fc47e', spread(SMALL, 56, line(0.05, stem), 0.4)); foil('#f0b93c', scatter(9, 10, fill(flower(5, 0.55)), 6));
    } },
  h: { name: 'Hanukkah', background: '#12265c', glow: '#3558b5', paper: '#f4f6fb', inside: '#cfdcf7', ribbon: '#2450b8', confetti: ['#ffffff', '#8fb1f5', '#c9d3e6', '#e3bd58'],
    print: (ink, foil) => { ink('#2450b8', spread(BIG, 66, line(0.12, david))); foil('#b9c4d9', spread(SMALL, 48, fill(star(8, 0.35)))); foil('#e3bd58', scatter(12, 8, fill(star(4, 0.35)), 5)); } },
  d: { name: 'Diwali', background: '#4d1247', glow: '#8f2f7d', paper: '#8a1c5c', inside: '#ffe7b8', ribbon: '#f08a24', confetti: ['#f08a24', '#ffd35c', '#e84a8a', '#ffffff'],
    print: (ink, foil) => { foil(GOLD, spread(BIG, 84, fill(flower(10, 0.5)))); ink('#8a1c5c', spread(BIG, 46, fill(flower(8, 0.5)))); foil(GOLD, spread(BIG, 14, fill(dot))); ink('#f08a24', spread(SMALL, 56, fill(diya))); foil('#ffd35c', spread(SMALL, 56, fill(flame))); ink('#ffb3cf', scatter(14, 6, fill(dot), 5)); } },
  l: { name: 'Lunar New Year', background: '#7a0f12', glow: '#b8262a', paper: '#c4161c', inside: '#ffe9b5', ribbon: '#dba63c', confetti: ['#dba63c', '#e8332f', '#ffe9b5', '#ffffff'],
    print: (ink, foil) => { ink('#ffd9d2', spread(BIG, 58, fill(flower(5, 0.55)))); foil('#e9bb55', spread(BIG, 16, fill(dot))); foil('#e9bb55', SMALL.map(([x, y]) => at(x, y, 46, (g) => { coin(g); g.fill('evenodd'); }))); foil('#e9bb55', scatter(10, 7, fill(dot), 4)); } },
  v: { name: "Valentine's Day", background: '#86183c', glow: '#c23e68', paper: '#fbd9dd', inside: '#fff3f1', ribbon: '#c81e45', confetti: ['#c81e45', '#f7a8b8', '#ffffff', '#e4b469'],
    print: (ink, foil) => { ink('#d8385e', spread(BIG, 62, fill(heart), 0.2)); foil('#dda15a', spread(SMALL, 36, fill(heart), 0.3)); ink('#f29bb0', scatter(14, 11, fill(heart), 5)); } },
  m: { name: "Mother's Day", background: '#6a3a63', glow: '#9a5f92', paper: '#f6e4ee', inside: '#fff8ec', ribbon: '#a44a86', confetti: ['#e79ab8', '#ffffff', '#b98ad0', '#f2c55c'],
    print: (ink, foil) => { ink('#e07f9f', [at(128, 128, 66, fill(flower(7, 0.5)))]); ink('#a77cc4', [at(384, 384, 66, fill(flower(7, 0.5)))]); foil('#eab848', spread(BIG, 19, fill(dot))); ink('#7fa06f', spread(SMALL, 70, fill(sprig), 0.5)); ink('#7fa06f', spread(SMALL, 70, line(0.05, stem), 0.5)); } },
  f: { name: "Father's Day", background: '#22313d', glow: '#476072', paper: '#33566e', inside: '#efe6d6', ribbon: '#b5532f', confetti: ['#b5532f', '#efe6d6', '#6f9bb8', '#d9a441'],
    print: (ink, foil) => { ink('#284659', [0, 128, 256, 384].map((x) => (g) => g.fillRect(x, 0, 56, 512))); ink('rgba(24,44,58,.45)', [0, 128, 256, 384].map((y) => (g) => g.fillRect(0, y, 512, 56))); foil('#d0a467', [92, 220, 348, 476].flatMap((p) => [(g) => g.fillRect(p, 0, 3, 512), (g) => g.fillRect(0, p, 512, 3)])); } },
};

/** The text colour on every background; the contrast is pinned by a test. */
export const INK = CREAM;

/** Draws one tile of a theme's paper. */
export function printTile(g, theme) {
  const run = (color, shapes) => { g.fillStyle = g.strokeStyle = color; shapes.forEach((shape) => shape(g)); };
  g.fillStyle = theme.paper; g.fillRect(0, 0, 512, 512);
  theme.print(run, run);
}

const light = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

/** The ribbon as a button: its colour, darkened a little where neither light nor dark words would be readable on it. */
export function ribbonButton(theme) {
  let band = theme.ribbon;
  for (;;) {
    const words = ['#ffffff', '#2b1712'].sort((a, b) => contrast(b, band) - contrast(a, band))[0];
    if (contrast(words, band) >= 4.5) return { band, words };
    band = `#${[1, 3, 5].map((i) => Math.round(parseInt(band.slice(i, i + 2), 16) * 0.96).toString(16).padStart(2, '0')).join('')}`;
  }
}
