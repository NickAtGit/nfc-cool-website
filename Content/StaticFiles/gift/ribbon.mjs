/* Ribbon as geometry: a strip with real thickness laid along a curve, and the arithmetic of the pull.
   Plain arrays, no three.js, so Scripts/gift/tests can check it. */

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const span = (t, a, b) => clamp((t - a) / (b - a));
export const smooth = (x) => x * x * (3 - 2 * x);

/** The ribbon a loop gives up when its end is pulled, and how far a finger moves to take all of it. */
export const LOOP_LENGTH = 2.45;
export const PULL_DISTANCE = 1.35;
/** Past this share of the pull the bow comes undone by itself. */
export const LET_GO = 0.82;

/** How much of the bow is pulled when the finger has moved `distance` from where it took the ribbon. */
export const pullFor = (distance) => clamp(distance / PULL_DISTANCE);
/** The longest the loose end can be: its own length plus what the loop has given up. */
export const reachFor = (tailLength, pull) => tailLength + LOOP_LENGTH * pull;

/**
 * The bow is one ribbon: end, knot, loop, knot, loop, knot, end. `d` is a place on it, measured from the pulled end, and
 * `drawn` how much ribbon has come through the knot. Returns the part it is on now ('held', 'mine', 'other' or 'rest'),
 * its distance from the knot along that part and the part's present length. Pulling empties the loop on the pulled
 * side, then the other loop, then the other end; nothing is ever added or lost.
 */
export function threadPart(d, drawn, end, loop = LOOP_LENGTH) {
  const held = end + drawn, mine = Math.max(0, loop - drawn), other = clamp(2 * loop - drawn, 0, loop);
  if (d <= held) return ['held', held - d, held];
  d -= held;
  if (d < mine) return ['mine', d, mine];
  d -= mine;
  if (d < other) return ['other', d, other];
  return ['rest', d - other, Math.max(0, end + 2 * loop - Math.max(drawn, 2 * loop))];
}

/** One step of the bow springing back after an early release. Never overshoots below zero. */
export function springBack(state, dt) {
  state.speed += (-state.pull * 150 - state.speed * 15) * dt;
  state.pull = Math.max(0, state.pull + state.speed * dt);
  if (state.pull === 0) state.speed = 0;
}

/**
 * The way a band runs from the middle of the lid over the edge, down the side and out over the floor, by the
 * distance `l` along it. Returns [out, up]. The band follows it when tied and slides along it when undone, so it can
 * never cut through the box.
 */
export function bandPath(l, { half, height, bend = 0.05, lift = 0.008 }) {
  const top = height + lift, x = half + lift;
  const flat = x - bend, arc = (bend * Math.PI) / 2, foot = 0.1, footArc = (foot * Math.PI) / 2;
  const drop = top - bend - foot - 0.006;
  if (l < flat) return [l, top];
  l -= flat;
  if (l < arc) return [flat + Math.sin(l / bend) * bend, top - (1 - Math.cos(l / bend)) * bend];
  l -= arc;
  if (l < drop) return [x, top - bend - l];
  l -= drop;
  if (l < footArc) return [x + (1 - Math.cos(l / foot)) * foot, 0.006 + foot - Math.sin(l / foot) * foot];
  return [x + foot + l - footArc, 0.006];
}

/** Rows for a band, close together where it bends over the edge. */
export function bandRows(length, bendAt, count = 60) {
  const rows = [];
  for (let i = 0; i < count; i++) {
    const q = i / (count - 1);
    // A third of the rows sit within 0.12 of the bend.
    rows.push(q < 1 / 3 ? (q * 3) * (bendAt - 0.03) : q < 2 / 3 ? bendAt - 0.03 + (q * 3 - 1) * 0.15 : bendAt + 0.12 + (q * 3 - 2) * (length - bendAt - 0.12));
  }
  return rows.map((l) => l / length);
}

export const COLS = 9;
const THICK = 0.0055;

/** Vertices per row: the upper face, the lower face and the two cut edges. */
const PER_ROW = COLS * 2 + 4;

export function stripBuffers(rows) {
  const index = [];
  const quad = (a, b, c, d) => index.push(a, b, c, b, d, c);
  for (let r = 0; r < rows - 1; r++) {
    const a = r * PER_ROW, b = a + PER_ROW;
    for (let c = 0; c < COLS - 1; c++) {
      quad(a + c, a + c + 1, b + c, b + c + 1);
      quad(a + COLS + c + 1, a + COLS + c, b + COLS + c + 1, b + COLS + c);
    }
    const e = COLS * 2;
    quad(a + e + 1, a + e, b + e + 1, b + e);
    quad(a + e + 2, a + e + 3, b + e + 2, b + e + 3);
  }
  return {
    index,
    position: new Float32Array(rows * PER_ROW * 3),
    normal: new Float32Array(rows * PER_ROW * 3),
    uv: new Float32Array(rows * PER_ROW * 2),
  };
}

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/**
 * Lays the strip along a curve.
 *   point(u)  -> [x, y, z]     across(u) -> the direction of its width
 *   half(u)   -> half width    curl(u)   -> how far its middle rises over its edges, by half width
 *   notch     -> depth of the V cut into its end, or a function of u (negative cuts into the start)
 */
export function layStrip(buffers, us, { point, across, half, curl = () => 0.04, notch = 0 }) {
  const { position, normal, uv } = buffers, n = us.length;
  const points = us.map(point);
  let run = 0, v = 0, t = 0;
  const put = (p, m, a, b) => {
    position.set(p, v); normal.set(m, v); v += 3;
    uv[t++] = a; uv[t++] = b;
  };
  for (let r = 0; r < n; r++) {
    const P = points[r], w = half(us[r]), k0 = curl(us[r]);
    const D = unit(sub(points[Math.min(n - 1, r + 1)], points[Math.max(0, r - 1)]));
    const A0 = across(us[r]), along = dot(A0, D);
    const A = unit([A0[0] - D[0] * along, A0[1] - D[1] * along, A0[2] - D[2] * along]);
    const N = cross(A, D);
    if (r) run += Math.hypot(...sub(P, points[r - 1]));
    const cut = typeof notch === 'function' ? notch(us[r]) : notch * span(us[r], 0.72, 1);
    const at = (k, s) => {
      const side = k * w, up = (1 - k * k) * w * k0 + s * THICK, back = -(1 - Math.abs(k)) * cut;
      return [P[0] + A[0] * side + N[0] * up + D[0] * back, P[1] + A[1] * side + N[1] * up + D[1] * back, P[2] + A[2] * side + N[2] * up + D[2] * back];
    };
    for (const s of [1, -1]) {
      for (let c = 0; c < COLS; c++) {
        const k = (c / (COLS - 1)) * 2 - 1, slope = 2 * k0 * k;
        put(at(k, s), unit([(N[0] + A[0] * slope) * s, (N[1] + A[1] * slope) * s, (N[2] + A[2] * slope) * s]), run - (1 - Math.abs(k)) * cut, (k + 1) / 2);
      }
    }
    for (const k of [-1, 1]) for (const s of [1, -1]) put(at(k, s), [A[0] * k, A[1] * k, A[2] * k], run, (k + 1) / 2);
  }
}
