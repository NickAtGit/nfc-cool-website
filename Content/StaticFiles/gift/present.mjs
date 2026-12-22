/* The present: a wrapped box with a bow whose ends can be pulled, drawn with three.js and built entirely in code.
   createPresent(canvas) gives { wrap, open, skipLine, still, start, stop }; gift.mjs owns everything around it. */

import {
  BackSide, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, DirectionalLight,
  DoubleSide, ExtrudeGeometry, Group, InstancedMesh, Mesh, MeshBasicMaterial, MeshPhysicalMaterial,
  MeshStandardMaterial, NeutralToneMapping, Object3D, PCFShadowMap, Path, PerspectiveCamera, Plane, PlaneGeometry,
  PMREMGenerator, Raycaster, RepeatWrapping, RoundedBoxGeometry, Scene, ShadowMaterial, Shape, SphereGeometry,
  SRGBColorSpace, TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from './vendor/three.gift.min.mjs';
import { bandPath, bandRows, clamp, layStrip, LET_GO, pullFor, reachFor, smooth, span, springBack, stripBuffers, threadPart, LOOP_LENGTH } from './ribbon.mjs';

const V = (x, y, z) => new Vector3(x, y, z);
const UP = V(0, 1, 0);
const HALF = 1, HEIGHT = 1.42, WALL = 0.03, LID = 0.05, RIM = 0.018; // the lid stands RIM out over the sides
const TOP = HEIGHT + LID;
const WIDTH = 0.19;                                  // half the ribbon's width
const KNOT = V(0, TOP + 0.13, 0);
const TILE = 1.05;                                   // size of one repeat of the paper

/** Seconds after the bow comes undone. gift.mjs shows the line and the card by these. */
export const TIMES = { line: 2.3, card: 4.4, again: 5.2 };
/** The ribbon runs out of the bow first; the box moves after that. */
const UNTIED = 0.45;

/** Falls, then bounces twice. */
function drop(x) {
  const n = 7.5625, d = 2.75;
  if (x < 1 / d) return n * x * x;
  if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375;
  return n * (x -= 2.625 / d) * x + 0.984375;
}

const sheet = (w, h = w) => {
  const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
  return [canvas, canvas.getContext('2d')];
};
const textured = (canvas, { color = false, repeat = false } = {}) => {
  const map = new CanvasTexture(canvas);
  if (color) map.colorSpace = SRGBColorSpace;
  if (repeat) map.wrapS = map.wrapT = RepeatWrapping;
  map.anisotropy = 8;
  return map;
};

/** Blurs a canvas in place. Safari has no `filter` on a canvas, and without it soft shade turns into hard frames. */
function soften(g, radius) {
  const { width: w, height: h } = g.canvas, image = g.getImageData(0, 0, w, h);
  let from = Float32Array.from(image.data), to = new Float32Array(from.length);
  const line = (start, step, n) => {
    const at = (i) => start + Math.min(n - 1, Math.max(0, i)) * step;
    for (let c = 0; c < 4; c++) {
      let sum = 0;
      for (let i = -radius; i <= radius; i++) sum += from[at(i) + c];
      for (let i = 0; i < n; i++) { to[at(i) + c] = sum / (radius * 2 + 1); sum += from[at(i + radius + 1) + c] - from[at(i - radius) + c]; }
    }
  };
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 0; y < h; y++) line(y * w * 4, 4, w);
    [from, to] = [to, from];
    for (let x = 0; x < w; x++) line(x * 4, w * 4, h);
    [from, to] = [to, from];
  }
  image.data.set(from);
  g.putImageData(image, 0, 0);
}

/** A photo studio, rendered once into the reflections: a dim room, big softboxes, a bright strip for the satin. */
function studio(renderer) {
  const room = new Scene();
  const panel = (w, h, power, x, y, z, tint = [1, 1, 1]) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(...tint.map((c) => c * power)) }));
    m.position.set(x, y, z); m.lookAt(0, 0.6, 0); room.add(m);
  };
  room.add(new Mesh(new BoxGeometry(16, 16, 16), new MeshBasicMaterial({ color: new Color(0.3, 0.29, 0.29), side: BackSide })));
  panel(5, 4, 7, -4.5, 5, 4, [1, 0.96, 0.9]);
  panel(1.2, 7, 7, 6, 2.5, 1, [0.92, 0.96, 1]);
  panel(6, 5, 0.8, 0, 7, -1);
  panel(8, 1.6, 1.3, 0, 0.8, 7);
  panel(4, 3, 0.7, -6, 2, -4);
  const maker = new PMREMGenerator(renderer), map = maker.fromScene(room, 0.03).texture;
  maker.dispose();
  room.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return map;
}

/** Prints wrap over edges at one scale: every face takes its place on the paper from its position, not its size. */
function paperUV(geometry) {
  const p = geometry.attributes.position, n = geometry.attributes.normal, uv = geometry.attributes.uv;
  const whole = new Float32Array(p.count * 2);
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)], [a, b, c] = [n.getX(i), n.getY(i), n.getZ(i)].map(Math.abs);
    // On the edges, go on along the face the edge belongs to.
    const flat = max.z - min.z < 0.2 ? [x + (a > c && a > b ? z : 0), y + (b > c && b > a ? z : 0)] : [x + (a > b ? y : 0), -z + (c > b ? y : 0)];
    uv.setXY(i, flat[0] / TILE + 0.5, flat[1] / TILE + 0.5);
    whole[i * 2] = (x - min.x) / (max.x - min.x);
    whole[i * 2 + 1] = max.z - min.z < 0.2 ? (y - min.y) / (max.y - min.y) : 1 - (z - min.z) / (max.z - min.z);
  }
  geometry.setAttribute('uv1', new BufferAttribute(whole, 2));
  return geometry;
}

/** Soft darkness where the ribbon lies on the paper and where paper meets paper. */
function shade(kind) {
  const [canvas, g] = sheet(256);
  g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = 'rgba(0,0,0,.72)';
  const w = (WIDTH / HALF) * 256 * 0.56;
  g.fillRect(128 - w, -20, w * 2, 300);
  if (kind === 'lid') { g.fillRect(-20, 128 - w, 300, w * 2); g.beginPath(); g.arc(128, 128, 58, 0, 7); g.fill(); }
  if (kind === 'side') { g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(-20, -14, 300, 24); g.fillRect(-20, 246, 300, 30); }
  soften(g, 9);
  const map = textured(canvas); map.channel = 1;
  return map;
}

function insideShade() {
  const [canvas, g] = sheet(128);
  g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 16; g.strokeRect(0, 0, 128, 128);
  soften(g, 9);
  const map = textured(canvas); map.channel = 1;
  return map;
}

/** Fine paper tooth. */
function tooth() {
  const [canvas, g] = sheet(256), image = g.createImageData(256, 256);
  let seed = 11;
  for (let i = 0; i < image.data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const c = 118 + (seed % 20);
    image.data.set([c, c, c, 255], i);
  }
  g.putImageData(image, 0, 0);
  const map = textured(canvas, { repeat: true }); map.repeat.set(3, 3);
  return map;
}

/** Satin: threads across the ribbon as a normal map, and a woven edge a touch darker than the middle. */
function weave() {
  const [colour, c] = sheet(8, 128);
  c.fillStyle = '#fff'; c.fillRect(0, 0, 8, 128);
  for (const y of [0, 118]) { c.fillStyle = '#c9c9c9'; c.fillRect(0, y, 8, 10); }
  for (const y of [11, 115]) { c.fillStyle = '#9d9d9d'; c.fillRect(0, y, 8, 2); }
  const [normals, n] = sheet(64, 64);
  for (let x = 0; x < 64; x++) {
    n.fillStyle = `rgb(${Math.round(128 + 46 * Math.sin((x / 64) * Math.PI * 8))},128,250)`;
    n.fillRect(x, 0, 1, 64);
  }
  const map = textured(colour, { color: true, repeat: true }), normalMap = textured(normals, { repeat: true });
  normalMap.repeat.set(22, 1);
  return { map, normalMap };
}

export function createPresent(canvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2.5));
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  scene.environment = studio(renderer);
  scene.environmentIntensity = 0.62;
  const camera = new PerspectiveCamera(30, 1, 0.5, 60);
  const sun = new DirectionalLight('#fff0da', 2.1);
  sun.position.set(-3.2, 7, 4.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  // Wide enough for the whole ribbon once it streams off: outside of this it would lose its shadow in mid-air.
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 20 });
  sun.shadow.radius = 2.5; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.022;
  scene.add(sun);
  const rim = new DirectionalLight('#dfe9ff', 0.6);
  rim.position.set(6, 1.6, 1.5);
  scene.add(rim);

  const floor = new Mesh(new PlaneGeometry(40, 40), new ShadowMaterial({ opacity: 0.34 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  scene.add(floor);

  const gift = new Group();
  scene.add(gift);
  const solid = (geometry, material, parent = gift) => {
    const m = new Mesh(geometry, material);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // The dark, soft patch right under the box. It lies on the floor: when the box leans into a pull, the patch must not
  // lean with it, or half of it dips under the floor and leaves a hard edge.
  const [groundCanvas, gg] = sheet(256);
  gg.fillStyle = '#000'; gg.fillRect(52, 52, 152, 152); soften(gg, 20);
  const ground = new Mesh(new PlaneGeometry(3.4, 3.4), new MeshBasicMaterial({ map: textured(groundCanvas), transparent: true, depthWrite: false, opacity: 0.6 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = 0.002;
  const underBox = new Group();
  underBox.add(ground); scene.add(underBox);

  // ---- paper ------------------------------------------------------------------------------------------------------
  const [printCanvas, print] = sheet(512), [shineCanvas, shine] = sheet(512);
  const printMap = textured(printCanvas, { color: true, repeat: true }), shineMap = textured(shineCanvas, { repeat: true });
  const bumpMap = tooth();
  const paper = (aoMap) => new MeshPhysicalMaterial({
    map: printMap, metalnessMap: shineMap, roughnessMap: shineMap, metalness: 1, roughness: 1, bumpMap, bumpScale: 0.35, aoMap,
    clearcoat: 0.18, clearcoatRoughness: 0.45,
  });
  const papers = [paper(shade('side')), paper(shade('lid'))];
  const inside = new MeshStandardMaterial({ roughness: 0.92, aoMap: insideShade(), aoMapIntensity: 0.9, bumpMap, bumpScale: 0.3 });

  // ---- box: a base, four sides hinged to it, and a lid hinged to the back side ------------------------------------
  const slab = (w, h, d, r, faces) => solid(paperUV(new RoundedBoxGeometry(w, h, d, 3, r)), faces);
  // The base reaches into the walls, so the opened box is one sheet with folds and no gaps.
  const base = slab(2 * HALF - 0.008, WALL, 2 * HALF - 0.008, 0.01, inside);
  const sides = [0, 1, 2, 3].map((i) => {
    const turn = new Group(), hinge = new Group();
    turn.rotation.y = (i * Math.PI) / 2;
    hinge.position.set(0, 0.012, HALF);
    // Faces in three's order: +x -x +y -y +z -z. The lining also covers the two edges that become folds.
    const panel = slab(2 * HALF - (i % 2 ? 2 * WALL : 0), HEIGHT - 0.012, WALL, 0.012, [papers[0], papers[0], inside, inside, papers[0], inside]);
    panel.position.set(0, (HEIGHT - 0.012) / 2, -WALL / 2);
    hinge.add(panel); turn.add(hinge); gift.add(turn);
    return hinge;
  });
  const lid = new Group();
  lid.position.set(0, HEIGHT - 0.012, RIM);
  const lidPanel = slab(2 * (HALF + RIM), LID, 2 * (HALF + RIM), 0.022, [papers[1], papers[1], papers[1], inside, papers[1], papers[1]]);
  lidPanel.position.set(0, LID / 2, -HALF - RIM);
  lid.add(lidPanel); sides[2].add(lid);

  // ---- ribbon -----------------------------------------------------------------------------------------------------
  const threads = weave();
  const satin = new MeshPhysicalMaterial({
    ...threads, normalScale: new Vector2(0.09, 0.09), roughness: 0.42, specularIntensity: 0.4, anisotropy: 0.6, anisotropyRotation: Math.PI / 2,
    sheen: 0.2, sheenRoughness: 0.5,
  });
  const strip = (us) => {
    const buffers = stripBuffers(us.length), geometry = new BufferGeometry();
    geometry.setIndex(buffers.index);
    for (const [name, size] of [['position', 3], ['normal', 3], ['uv', 2]]) geometry.setAttribute(name, new BufferAttribute(buffers[name], size));
    const m = solid(geometry, satin);
    m.frustumCulled = false;
    return {
      mesh: m,
      lay(shape) { layStrip(buffers, us, shape); for (const a of Object.values(geometry.attributes)) a.needsUpdate = true; },
    };
  };
  const even = (n) => Array.from({ length: n }, (_, i) => i / (n - 1));
  const BAND = { half: HALF + RIM, height: TOP }, BAND_LENGTH = HALF + HEIGHT + 0.02;
  const bands = [0, 1, 2, 3].map(() => strip(bandRows(BAND_LENGTH, HALF - 0.03, 63)));
  const ROWS = 340, thread = strip(even(ROWS));
  const wrapStrip = strip(even(40));
  const core = solid(new SphereGeometry(0.12, 24, 16), satin);
  core.position.copy(KNOT);

  const REST = [-1, 1].map((s) => new CatmullRomCurve3([
    KNOT.clone(), V(s * 0.22, TOP + 0.13, 0.28), V(s * 0.45, TOP + 0.055, 0.62), V(s * 0.58, TOP + 0.05, 0.92),
    V(s * 0.635, TOP - 0.02, 1.075), V(s * 0.66, TOP - 0.2, 1.1), V(s * 0.7, TOP - 0.46, 1.085), V(s * 0.75, TOP - 0.76, 1.12),
  ], false, 'centripetal'));
  const TAIL_LENGTH = REST[0].getLength();
  const restPoint = REST.map((curve) => { const table = curve.getSpacedPoints(120); return (u) => { const q = u * 120, i = Math.min(119, Math.floor(q)); return table[i].clone().lerp(table[i + 1], q - i); }; });

  const [LEFT, RIGHT] = [-1, 1].map((s) => {
    const lift = 0.5, yaw = 0.12 * s, fat = 0.4, [cl, sl, cy, sy] = [Math.cos(lift), Math.sin(lift), Math.cos(yaw), Math.sin(yaw)];
    const at = (u, size) => {
      const x = size * Math.sin(Math.PI * u) ** 0.92, y = fat * size * Math.sin(2 * Math.PI * u) * (1 + 0.12 * Math.sin(Math.PI * u));
      const X = x * cl - y * sl, Y = Math.max(-0.075, x * sl + y * cl);
      return V(KNOT.x + s * X * cy, KNOT.y + Y, KNOT.z + X * sy + (u - 0.5) * 0.05);
    };
    // Even steps along the loop, whatever its size.
    const table = [0];
    for (let i = 1; i <= 200; i++) table.push(table[i - 1] + at(i / 200, 1).distanceTo(at((i - 1) / 200, 1)));
    const share = (q) => { const l = q * table[200]; let i = 1; while (i < 200 && table[i] < l) i++; return (i - 1 + (l - table[i - 1]) / (table[i] - table[i - 1])) / 200; };
    return (distance, length) => {
      const u = share(clamp(distance / length)), size = length / table[200], open = Math.sin(Math.PI * u);
      return {
        p: at(u, size), a: V(-s * sy, 0.1 * Math.sin(2 * Math.PI * u), cy),
        half: WIDTH * (0.46 + 0.62 * open ** 0.55) * (0.6 + 0.4 * Math.min(1, size)),
        // Gathered into a fold where it enters the knot.
        curl: 0.05 + 0.55 * (1 - span(open, 0, 0.6)) * (u < 0.5 ? 1 : -1),
      };
    };
  });

  // ---- name tag ---------------------------------------------------------------------------------------------------
  const TAG_AT = V(0.02, TOP + 0.1, 0.72);
  const TAG = { w: 0.74, h: 0.4, r: 0.05 };
  const outline = new Shape();
  {
    const { w, h, r } = TAG, x = w / 2, y = h / 2, c = 0.11;
    outline.moveTo(-x + c, -y); outline.lineTo(x - r, -y); outline.quadraticCurveTo(x, -y, x, -y + r); outline.lineTo(x, y - r);
    outline.quadraticCurveTo(x, y, x - r, y); outline.lineTo(-x + c, y); outline.lineTo(-x, y - c); outline.lineTo(-x, -y + c); outline.closePath();
    const hole = new Path(); hole.absarc(-x + 0.085, 0, 0.032, 0, Math.PI * 2, true); outline.holes.push(hole);
  }
  const [tagCanvas, tagInk] = sheet(740, 400), tagMap = textured(tagCanvas, { color: true });
  tagMap.repeat.set(1 / TAG.w, 1 / TAG.h); tagMap.offset.set(0.5, 0.5);
  const tag = new Group();
  const tagCard = solid(new ExtrudeGeometry(outline, { depth: 0.008, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2, curveSegments: 10 }),
    [new MeshStandardMaterial({ map: tagMap, roughness: 0.85, bumpMap, bumpScale: 0.25 }), new MeshStandardMaterial({ color: '#efe3cc', roughness: 0.85 })], tag);
  tagCard.rotation.x = -Math.PI / 2;
  tag.position.copy(TAG_AT); tag.rotation.set(0.1, 0.05, 0);
  gift.add(tag);
  // The string goes down through the hole, round the tag's edge and back up into the knot.
  tag.updateMatrix();
  const toTag = tag.matrix.clone().invert(), eye = -TAG.w / 2 + 0.085, edge = -TAG.w / 2;
  const fromKnot = (x, y, z) => V(x, y, z).applyMatrix4(toTag);
  const string = new CatmullRomCurve3([
    fromKnot(-0.02, TOP + 0.13, 0.1), fromKnot(-0.1, TOP + 0.22, 0.25), fromKnot(-0.2, TOP + 0.21, 0.47),
    V(eye + 0.012, 0.055, -0.03), V(eye, 0.004, 0), V(eye - 0.03, -0.022, 0.004), V(edge + 0.01, -0.024, 0), V(edge - 0.026, 0.004, -0.008),
    V(edge + 0.02, 0.05, -0.06), fromKnot(-0.26, TOP + 0.2, 0.44), fromKnot(-0.15, TOP + 0.2, 0.22), fromKnot(-0.04, TOP + 0.12, 0.08),
  ], false, 'centripetal');
  solid(new TubeGeometry(string, 120, 0.0085, 8), new MeshStandardMaterial({ color: GOLD_CORD, roughness: 0.45, metalness: 0.7 }), tag);

  function writeTag(name) {
    const g = tagInk, { width: w, height: h } = tagCanvas;
    g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#d9b978'; g.lineWidth = 5; g.beginPath(); g.roundRect(128, 26, w - 156, h - 52, 24); g.stroke();
    g.fillStyle = '#3a2420'; g.textAlign = 'center'; g.textBaseline = 'middle';
    let size = 216;
    const font = () => { g.font = `400 ${size}px Caveat, "Titillium Web", system-ui, sans-serif`; };
    font();
    while (g.measureText(name).width > w - 200 && size > 60) { size -= 6; font(); }
    let text = name;
    while (g.measureText(text).width > w - 200) text = `${[...text.replace(/…$/, '')].slice(0, -1).join('')}…`;
    g.fillText(text, 128 + (w - 156) / 2, h / 2 + size * 0.04);
    tagMap.needsUpdate = true;
  }

  // ---- the card that comes out ------------------------------------------------------------------------------------
  const letter = solid(new RoundedBoxGeometry(1.15, 0.012, 0.8, 2, 0.006), new MeshStandardMaterial({ color: '#fffaf2', roughness: 0.8 }));
  // The official logo file, printed on it: unlit, so its colours stay exactly as they are.
  const logo = new Image();
  logo.onload = () => {
    const [canvas, g] = sheet(1024, Math.round((1024 * logo.naturalHeight) / logo.naturalWidth)), wide = 0.78;
    g.drawImage(logo, 0, 0, canvas.width, canvas.height);
    const print = new Mesh(new PlaneGeometry(wide, (wide * canvas.height) / canvas.width),
      new MeshBasicMaterial({ map: textured(canvas, { color: true }), transparent: true, depthWrite: false, toneMapped: false }));
    print.rotation.x = -Math.PI / 2; print.position.y = 0.008;
    letter.add(print);
  };
  logo.src = new URL('./nfc-cool-logo-black.webp', import.meta.url).href;

  // ---- confetti ---------------------------------------------------------------------------------------------------
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const flakes = Array.from({ length: 150 }, (_, i) => {
    const a = random() * Math.PI * 2, r = 0.5 + random() * 2.9;
    return { v: V(Math.cos(a) * r, 4 + random() * 4, Math.sin(a) * r), spin: V(random() * 9, random() * 9, random() * 9), sway: random() * 6, size: 0.7 + random() * 0.7, ink: i % 4 };
  });
  const confetti = new InstancedMesh(new PlaneGeometry(0.075, 0.12), new MeshPhysicalMaterial({ side: DoubleSide, roughness: 0.32, metalness: 0.35 }), flakes.length);
  confetti.castShadow = true; confetti.frustumCulled = false; confetti.visible = false;
  scene.add(confetti);
  const dummy = new Object3D();

  // ---- state ------------------------------------------------------------------------------------------------------
  const S = { phase: 'wait', side: 1, pull: 0, speed: 0, hold: 0, end: V(0, 0, 0), time: 0, yaw: -0.42, clock: 0, zoom: 1, frozen: false };
  const events = { open() {}, time() {} };
  let grab = null, auto = null, laid = '';

  function tailPoint(i, u) {
    const s = i ? 1 : -1, held = S.side === i ? S.hold : 0, p = restPoint[i](u);
    const sway = S.frozen ? 0 : Math.sin(S.clock * 2.2 + i * 1.9) * 0.05 * u * u * (1 - held);
    p.x += sway; p.z += Math.abs(sway) * 0.7;
    if (held < 0.001) return p;
    // Pulled: from the knot to the finger, hanging a little until the ribbon is tight.
    const slack = Math.max(0, reachFor(TAIL_LENGTH, S.pull) - S.end.distanceTo(KNOT));
    const q = KNOT.clone().lerp(S.end, u);
    q.y += Math.sin(Math.PI * u) * Math.min(0.26, 0.06 + slack * 0.16);
    p.lerp(q, smooth(held));
    // Over the lid it lies on the lid, and past the edge it eases down instead of cutting the corner.
    return underTag(overLid(p, tailAcross(i, u)), 0);
  }

  /** `a` is the direction of the ribbon's width: its inner edge has to clear the lid too, not only its middle. */
  function overLid(p, a) {
    const past = Math.max(Math.abs(p.x) - WIDTH * Math.abs(a.x), Math.abs(p.z) - WIDTH * Math.abs(a.z)) - HALF - RIM;
    const least = past < 0.05 ? TOP + 0.05 : TOP + 0.05 - (past - 0.05) * 1.5;
    if (past < 0.6) p.y = Math.max(p.y, least);
    return p;
  }

  /** The name tag lies on the ribbon and stays put, so a pulled end slides out under it. `t` as in layThread. */
  function underTag(p, t) {
    const away = Math.hypot(Math.max(0, Math.abs(p.x - TAG_AT.x) - TAG.w / 2), Math.max(0, Math.abs(p.z - TAG_AT.z) - TAG.h / 2));
    if (S.name) p.y = Math.min(p.y, TOP + 0.055 + Math.max(0, away - 0.16) * 0.55 + Math.max(0, t - 0.42) * 6);
    return p;
  }

  /** Lays the whole bow, end to end. `drawn` is the ribbon that has come out of the knot, `t` the time since it let go. */
  function layThread(drawn, t) {
    const side = S.side, loops = side ? [RIGHT, LEFT] : [LEFT, RIGHT], total = 2 * (TAIL_LENGTH + LOOP_LENGTH);
    const reach = S.end.clone().sub(KNOT), way = reach.clone().normalize();
    // Let go, the ribbon is pulled tight and streams off the way it was going, a little upwards.
    const tight = t > 0 ? smooth(span(t, 0, 0.22)) : 0, before = reachFor(TAIL_LENGTH, S.pull);
    way.lerp(way.clone().setY(Math.max(way.y, 0.1)).normalize(), tight).normalize();
    const taut = (reach.length() / before) * (1 - tight) + tight;
    const sag = Math.min(0.26, 0.06 + Math.max(0, before - reach.length()) * 0.16) * (1 - tight);
    const rows = Array.from({ length: ROWS }, (_, r) => {
      const [part, k, length] = threadPart((r / (ROWS - 1)) * total, drawn, TAIL_LENGTH);
      if (part === 'mine' || part === 'other') return loops[part === 'mine' ? 0 : 1](k, length);
      const i = part === 'held' ? side : 1 - side, u = part === 'held' ? k / length : k / TAIL_LENGTH;
      const row = { p: null, a: tailAcross(i, u), half: WIDTH * (0.5 + 0.5 * smooth(span(k, 0, 0.48))), curl: 0.05 + 0.4 * (1 - span(k, 0, 0.45)) };
      if (part === 'held' && t > 0) {
        row.p = KNOT.clone().addScaledVector(way, k * taut);
        row.p.y += Math.sin(Math.PI * u) * sag + Math.sin(k * 3.2 - t * 13) * 0.07 * tight * span(k, 0, 0.8);
        underTag(overLid(row.p, row.a), t);
      } else row.p = tailPoint(i, u);
      return row;
    });
    // Through the knot the ribbon turns over: keep one face up along its length and turn it over a few rows.
    for (let r = 1; r < ROWS; r++) if (rows[r].a.dot(rows[r - 1].a) < 0) { rows[r].a.negate(); rows[r].curl *= -1; }
    const turned = rows.map((_, r) => { const a = V(0, 0, 0); for (let i = -3; i <= 3; i++) a.add(rows[clamp(r + i, 0, ROWS - 1)].a); return a.toArray(); });
    const at = (u) => Math.round(u * (ROWS - 1));
    thread.lay({
      point: (u) => rows[at(u)].p.toArray(), across: (u) => turned[at(u)], half: (u) => rows[at(u)].half, curl: (u) => rows[at(u)].curl,
      notch: (u) => 0.17 * (span(u * total, total - 0.45, total) - (1 - span(u * total, 0, 0.45))),
    });
  }

  function tailAcross(i, u) {
    const s = i ? 1 : -1, held = S.side === i ? S.hold : 0;
    const rest = V(-1, 0, s * 0.6 * (1 - smooth(span(u, 0.4, 0.65)))).normalize();
    if (held < 0.001) return rest;
    const way = S.end.clone().sub(KNOT).setY(0).normalize();
    return rest.lerp(V(0, 0, 0).crossVectors(way, UP), smooth(held)).normalize();
  }

  function layBands(t) {
    const key = t <= 0 ? 'tied' : String(t);
    if (key === laid) return;
    laid = key;
    bands.forEach((band, i) => {
      const q = span(t, 0.1 + i * 0.04, 1.15 + i * 0.05), slide = (q * q * (2.2 - 1.2 * q)) * 3.15, loose = Math.sin(Math.PI * q);
      const a = (i * Math.PI) / 2, out = [Math.sin(a), Math.cos(a)];
      const box = { ...BAND, lift: i % 2 ? 0.013 : 0.006 };
      band.lay({
        point: (u) => {
          const [x, y] = bandPath(u * BAND_LENGTH + slide, box);
          const swing = loose * (0.22 * Math.sin(Math.PI * clamp(y / TOP)) + 0.02 * Math.sin(u * 9 + i));
          return [out[0] * (x + swing), y + loose * 0.03 * Math.abs(Math.sin(u * 7)), out[1] * (x + swing)];
        },
        across: () => [-out[1], 0, out[0]], half: () => WIDTH, curl: () => 0.02 + loose * 0.07,
      });
    });
  }

  function pose() {
    const open = S.phase === 'open', since = open ? S.time : 0, t = Math.max(0, since - UNTIED);

    // One ribbon: what the loops lose comes out at the pulled end, until all of it has run through the knot.
    const drawn = S.pull * LOOP_LENGTH + (open ? since * 2.4 + since * since * 8 : 0);
    thread.mesh.visible = since < 1.5;
    if (thread.mesh.visible) layThread(drawn, since);

    const kept = (1 - S.pull * 0.22) * (1 - smooth(span(drawn, 1.35 * LOOP_LENGTH, 2 * LOOP_LENGTH)));
    wrapStrip.mesh.visible = core.visible = kept > 0.05;
    if (kept > 0.05) {
      core.scale.set(1.0 * kept, 0.95 * kept, 1.25 * kept);
      wrapStrip.lay({
        point: (u) => { const a = u * Math.PI * 2 + Math.PI; return [KNOT.x, KNOT.y + Math.cos(a) * 0.125 * kept, KNOT.z + Math.sin(a) * 0.165 * kept]; },
        across: () => [-1, 0, 0.06], half: () => 0.125 * kept, curl: () => 0.22,
      });
    }

    layBands(t);

    // The box opens: lid first, then the sides, one just after another.
    const free = smooth(span(t, 0.05, 0.5));
    for (const p of papers) p.aoMapIntensity = 1 - free * 0.85;
    lid.rotation.x = (smooth(span(t, 0.62, 1.25)) * Math.PI) / 2;
    let flat = 1;
    sides.forEach((hinge, i) => {
      const at = [1.05, 1.16, 0.92, 1.1][i], down = drop(span(t, at, at + 0.85));
      hinge.rotation.x = (down * Math.PI) / 2;
      hinge.position.set(0, 0.012 + down * 0.03, HALF - down * 0.016);
      if (i % 2) hinge.scale.x = 1 + down * down * (HALF / (HALF - WALL) - 1);
      flat = Math.min(flat, down);
    });
    // Flat on the floor, base, sides and lid share one surface.
    base.position.y = WALL / 2 + 0.014 + flat * 0.013;
    const tipped = smooth(span(t, 0.62, 1.25));
    lid.position.set(0, HEIGHT - 0.012 - tipped * 0.02, RIM - tipped * (RIM + WALL));
    inside.aoMapIntensity = 0.9 - 0.45 * flat;
    ground.material.opacity = 0.6 * (1 - smooth(span(t, 0.9, 1.5)));
    // The tag is tied to the knot. When that comes loose, it slides off the lid and lands in front of the box.
    const slide = span(since, 0.42, 1.15), fall = span(slide, 0.16, 0.85);
    tag.visible = !!S.name;
    tag.position.set(TAG_AT.x + slide * 0.5, TAG_AT.y - (TAG_AT.y - 0.045) * fall * fall, TAG_AT.z + slide * 2.4);
    tag.rotation.set(0.1 * (1 - fall) + Math.sin(Math.PI * fall) * 0.8, 0.05 + smooth(slide) * 2.4, 0);

    // The card lifts off the base; the page's own card takes over from it.
    const rise = smooth(span(since, TIMES.card - 0.75, TIMES.card + 0.15));
    letter.visible = t > 0.6 && rise < 1;
    letter.position.set(0, 0.08 + rise * 1.5, rise * 0.6); letter.rotation.set(rise * 1.15, 0.12 * (1 - rise), 0);

    const settle = !open && !S.frozen ? Math.sin(S.clock * 3) * Math.max(0, Math.sin(S.clock * 0.9)) ** 6 * 0.03 : 0;
    gift.rotation.set(0, S.yaw, settle + (S.side ? -1 : 1) * S.pull * S.hold * 0.03);
    underBox.rotation.y = S.yaw;

    const q = t - 0.72;
    confetti.visible = q > 0 && q < 4.2;
    if (confetti.visible) {
      const air = (1 - Math.exp(-1.7 * q)) / 1.7, fade = 1 - smooth(span(q, 3.2, 4.2));
      flakes.forEach((f, i) => {
        const y = 0.7 + f.v.y * air - 0.85 * q * q, turn = Math.min(q, (0.7 + f.v.y * 0.55) * 0.85 + 0.6);
        dummy.position.set(f.v.x * air + Math.sin(q * 3 + f.sway) * 0.06, Math.max(0.05, y), f.v.z * air);
        dummy.rotation.set(f.spin.x * turn, f.spin.y * turn, f.spin.z * turn);
        dummy.scale.setScalar(f.size * fade + 0.0001); dummy.updateMatrix();
        confetti.setMatrixAt(i, dummy.matrix);
      });
      confetti.instanceMatrix.needsUpdate = true;
    }
  }

  // ---- camera -----------------------------------------------------------------------------------------------------
  let width = 0, height = 0;
  function fit() {
    const box = canvas.getBoundingClientRect();
    if (box.width === width && box.height === height) return;
    ({ width, height } = box);
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height; camera.updateProjectionMatrix();
  }
  function look() {
    const back = smooth(span(S.phase === 'open' ? S.time - UNTIED : 0, 0.5, 1.7)), tall = 1 / camera.aspect;
    const near = Math.max(8.9, 6 * tall), far = Math.max(11.2, 8.3 * tall);
    const target = V(0, 0.82 + back * 0.7, 0);
    camera.position.set(0, 0.56, 1).normalize().multiplyScalar((near + (far - near) * back) / S.zoom).add(target);
    camera.lookAt(target);
  }
  function draw() { fit(); look(); pose(); renderer.render(scene, camera); }

  // ---- pulling ----------------------------------------------------------------------------------------------------
  const ray = new Raycaster(), plane = new Plane(), mouse = new Vector2();
  const toScreen = (v) => { const q = gift.localToWorld(v.clone()).project(camera); return [((q.x + 1) / 2) * width, ((1 - q.y) / 2) * height]; };
  const place = (e) => { const box = canvas.getBoundingClientRect(); return [e.clientX - box.left, e.clientY - box.top]; };
  const gap = (e, v) => { const [x, y] = toScreen(v), [a, b] = place(e); return Math.hypot(x - a, y - b); };
  function fingerAt(e, through) { // on a plane that faces the camera through `through`
    const [x, y] = place(e);
    mouse.set((x / width) * 2 - 1, 1 - (y / height) * 2);
    ray.setFromCamera(mouse, camera);
    plane.setFromNormalAndCoplanarPoint(camera.getWorldDirection(V(0, 0, 0)).negate(), gift.localToWorld(through.clone()));
    const hit = ray.ray.intersectPlane(plane, V(0, 0, 0));
    return hit ? gift.worldToLocal(hit) : through.clone();
  }
  function begin() {
    if (S.phase === 'open') return;
    S.phase = 'open'; S.time = 0; S.hold = 1; auto = grab = null;
    events.open();
  }
  /** Pulls the bow by itself, for a tap, the keyboard and VoiceOver. */
  function open() {
    if (S.phase !== 'wait' || auto) return;
    const from = restPoint[S.side](1);
    grab = null;
    auto = { q: 0, from, to: from.clone().add(V((S.side ? 1 : -1) * 0.9, 0.4, 0.8)) };
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (S.phase !== 'wait' || grab || auto || S.frozen) return;
    canvas.setPointerCapture(e.pointerId);
    const reach = [0, 1].map((i) => Math.min(...[0.3, 0.5, 0.65, 0.8, 0.9, 1].map((u) => gap(e, restPoint[i](u)))));
    const nearest = reach[0] < reach[1] ? 0 : 1, onEnd = reach[nearest] < 58, onBow = gap(e, KNOT.clone().setY(KNOT.y + 0.2)) < 100;
    const common = { id: e.pointerId, x: e.clientX, y: e.clientY, last: e.clientX, moved: 0 };
    if (!onEnd && !onBow) { grab = { ...common, kind: 'turn' }; return; }
    // On the bow itself, the finger takes the end on its own side.
    S.side = onEnd ? nearest : place(e)[0] > toScreen(KNOT)[0] ? 1 : 0;
    const end = restPoint[S.side](1), from = fingerAt(e, end);
    S.end.copy(end);
    grab = { ...common, kind: 'bow', end, from, off: end.clone().sub(from) };
  });
  // Where the page around a demo can scroll, a finger on the bow pulls it instead. Comes right after pointerdown.
  canvas.addEventListener('touchstart', (e) => { if (grab?.kind === 'bow') e.preventDefault(); }, { passive: false });
  canvas.addEventListener('pointermove', (e) => {
    if (!grab || e.pointerId !== grab.id) return;
    grab.moved = Math.max(grab.moved, Math.hypot(e.clientX - grab.x, e.clientY - grab.y));
    if (grab.kind === 'turn') { S.yaw += (e.clientX - grab.last) * 0.006; grab.last = e.clientX; return; }
    if (grab.moved < 8) return;
    const finger = fingerAt(e, grab.end);
    S.pull = pullFor(finger.distanceTo(grab.from));
    S.end.copy(finger).add(grab.off);
    const reach = S.end.clone().sub(KNOT), most = reachFor(TAIL_LENGTH, S.pull);
    if (reach.length() > most) S.end.copy(KNOT).add(reach.setLength(most));
    S.end.y = Math.max(S.end.y, 0.1);
    if (S.pull >= LET_GO) begin();
  });
  const letGo = (e) => {
    if (!grab || e.pointerId !== grab.id) return;
    const tapped = e.type === 'pointerup' && grab.kind === 'bow' && grab.moved < 8;
    grab = null;
    if (tapped) open();
  };
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(type, letGo);

  // ---- time -------------------------------------------------------------------------------------------------------
  function step(dt) {
    S.clock += dt;
    if (S.phase === 'open') { S.time += dt; events.time(S.time); return; }
    if (auto) {
      auto.q += dt / 0.8; S.hold = clamp(S.hold + dt * 8); S.pull = smooth(clamp(auto.q));
      S.end.copy(auto.from).lerp(auto.to, S.pull);
      if (auto.q >= 1) begin();
      return;
    }
    if (grab?.kind === 'bow' && grab.moved >= 8) { S.hold = clamp(S.hold + dt * 9); S.speed = 0; return; }
    springBack(S, dt);
    S.hold = Math.max(0, S.hold - dt * 5);
    if (S.hold) S.end.lerp(restPoint[S.side](1), 1 - Math.exp(-dt * 12));
  }
  let last = 0;
  const loop = (now) => { const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; step(dt); draw(); };

  return {
    /** Wraps a new present and waits for the pull. */
    wrap(theme, name) {
      Object.assign(S, { phase: 'wait', pull: 0, speed: 0, hold: 0, time: 0, name });
      grab = auto = null; laid = '';
      print.fillStyle = theme.paper; print.fillRect(0, 0, 512, 512);
      shine.fillStyle = 'rgb(0,150,0)'; shine.fillRect(0, 0, 512, 512); // green is roughness, blue is metal
      const run = (g, color, shapes) => { g.fillStyle = g.strokeStyle = color; shapes.forEach((shape) => shape(g)); };
      theme.print((color, shapes) => { run(print, color, shapes); run(shine, 'rgb(0,150,0)', shapes); },
        (color, shapes) => { run(print, color, shapes); run(shine, 'rgb(0,88,118)', shapes); });
      printMap.needsUpdate = shineMap.needsUpdate = true;
      inside.color.set(theme.inside); satin.color.set(theme.ribbon);
      // Light on satin keeps the ribbon's colour. White highlights turn a red ribbon pink.
      satin.sheenColor.set(theme.ribbon); satin.specularColor.set(theme.ribbon).lerp(new Color('#fff'), 0.25);
      const ink = theme.confetti.map((c) => new Color(c));
      flakes.forEach((f, i) => confetti.setColorAt(i, ink[f.ink]));
      confetti.instanceColor.needsUpdate = true;
      if (name) writeTag(name);
    },
    open,
    /** Jumps from the line to the card. */
    skipLine() { if (S.phase === 'open' && S.time > TIMES.line && S.time < TIMES.card - 0.75) S.time = TIMES.card - 0.75; },
    on(name, handler) { events[name] = handler; },
    /** Loads the shaders and shows the first picture before anything moves. */
    async start() {
      fit(); look(); pose();
      await renderer.compileAsync(scene, camera);
      last = performance.now();
      renderer.setAnimationLoop(loop);
    },
    stop() { renderer.setAnimationLoop(null); },
    /** One fixed position, for Scripts/gift/still.html. */
    still({ pull, side, time, yaw, zoom }) {
      const s = side ? 1 : -1, p = time === null ? pull : 1;
      Object.assign(S, { side, zoom, frozen: true, pull: p, hold: p ? 1 : 0 });
      if (yaw !== null) S.yaw = yaw;
      if (p) S.end.copy(restPoint[side](1)).add(V(s * 0.9 * p, 0.4 * p, 0.8 * p));
      if (time !== null) Object.assign(S, { phase: 'open', time });
      renderer.setAnimationLoop(draw);
    },
  };
}

const GOLD_CORD = '#c99a45';
