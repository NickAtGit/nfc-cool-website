import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bandPath, bandRows, layStrip, LET_GO, LOOP_LENGTH, pullFor, PULL_DISTANCE, reachFor, springBack, stripBuffers, threadPart } from '../../../Content/StaticFiles/gift/ribbon.mjs';

test('the pulled end gets exactly the ribbon its loop gives up', () => {
  for (const pull of [0, 0.25, 0.5, 1]) assert.equal(reachFor(1.7, pull) + LOOP_LENGTH * (1 - pull), 1.7 + LOOP_LENGTH);
});

test('the pull follows the finger and stops at a full pull', () => {
  assert.equal(pullFor(0), 0);
  assert.equal(pullFor(PULL_DISTANCE / 2), 0.5);
  assert.equal(pullFor(99), 1);
  assert.ok(LET_GO > 0.5 && LET_GO < 1);
});

test('let go early, the bow is back in under a second and never past its rest', () => {
  for (const dt of [1 / 120, 1 / 60, 0.05]) {
    const bow = { pull: 0.8, speed: 0 };
    for (let s = 0; s < 1; s += dt) { springBack(bow, dt); assert.ok(bow.pull >= 0 && bow.pull <= 0.8); }
    assert.ok(bow.pull < 0.01, `${bow.pull} at ${dt}`);
  }
});

test('the band never enters the box, tied or sliding off', () => {
  const box = { half: 1.018, height: 1.47 };
  let before = null;
  for (let l = 0; l < 6; l += 0.004) {
    const [out, up] = bandPath(l, box);
    assert.ok(up > 0, 'under the floor');
    if (up < box.height) assert.ok(out > box.half - 0.02 || up > box.height - 0.03, `inside at ${l}: ${out}, ${up}`);
    if (before) assert.ok(Math.hypot(out - before[0], up - before[1]) < 0.006, `jumps at ${l}`);
    before = [out, up];
  }
});

test('band rows go from one end to the other without doubling back', () => {
  const rows = bandRows(2.4, 0.97, 63);
  assert.equal(rows[0], 0);
  assert.ok(Math.abs(rows.at(-1) - 1) < 1e-9);
  rows.forEach((u, i) => i && assert.ok(u >= rows[i - 1], `row ${i}`));
});

test('a strip faces outward: its triangles turn the way its normals point', () => {
  const us = [0, 0.5, 1], buffers = stripBuffers(us.length);
  layStrip(buffers, us, { point: (u) => [0, 1, u], across: () => [-1, 0, 0], half: () => 0.2 });
  const at = (list, i) => [...list.slice(i * 3, i * 3 + 3)];
  assert.ok(buffers.normal[1] > 0.9);
  for (let i = 0; i < buffers.index.length; i += 3) {
    const [a, b, c] = buffers.index.slice(i, i + 3).map((v) => at(buffers.position, v));
    const p = b.map((x, k) => x - a[k]), q = c.map((x, k) => x - a[k]);
    const n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
    const m = at(buffers.normal, buffers.index[i]);
    assert.ok(n[0] * m[0] + n[1] * m[1] + n[2] * m[2] > 0, `triangle ${i / 3}`);
  }
});

test('the bow is one ribbon: every piece of it stays on it, in order, while it is pulled out', () => {
  const end = 1.5, loop = 2.45, total = 2 * (end + loop), order = ['held', 'mine', 'other', 'rest'];
  for (let drawn = 0; drawn < total + 2; drawn += 0.1) {
    const lengths = {};
    let last = 0;
    for (let d = 0; d <= total; d += 0.01) {
      const [part, k, length] = threadPart(d, drawn, end, loop);
      assert.ok(order.indexOf(part) >= last, `${part} at ${d}, ${drawn} drawn`);
      last = order.indexOf(part); lengths[part] = length;
      assert.ok(k >= -1e-9 && k <= length + 0.011, `${part} ${k} of ${length}`);
    }
    if (drawn < total - end) assert.ok(Math.abs(Object.values(lengths).reduce((a, b) => a + b, 0) - total) < 0.02, `length at ${drawn}`);
  }
  assert.equal(threadPart(end + 0.5, 0, end, loop)[0], 'mine');
  assert.equal(threadPart(end + loop + 0.5, loop + 1, end, loop)[0], 'held');
  assert.equal(threadPart(end + loop + 0.5, 0, end, loop)[0], 'other');
});
