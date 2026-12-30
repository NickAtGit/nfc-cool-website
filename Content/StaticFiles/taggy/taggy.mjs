/**
 * Taggy floats in a corner of every page and shows NFC.cool's accounts in a circle around him.
 * He can be thrown into any corner, hides behind the edge while the page scrolls and comes back
 * three seconds later. TaggyProcessor puts `<div id="taggy" data-…>` with his translated lines on
 * the page; the accounts are the ones in the page's own footer. Everything else is loaded and
 * built here once the page is idle.
 */
import { SHAPES, drawMouth, score } from './mouth.mjs';
import { figure } from './figure.mjs';
import { handleOf, isFlat, readCorner, spot, thrownTo, writeCorner } from './place.mjs';

const BACK_AFTER = 3000, SPEAK_FROM = 400, LINE_STAYS = 7000;
const store = (area, key, value) => {            // storage can be switched off; then he just doesn't remember
  try { const s = window[area]; if (value === undefined) return s.getItem(key); s.setItem(key, value); } catch { /* fine */ }
  return null;
};

const host = document.getElementById('taggy');
const accounts = [...document.querySelectorAll('footer .sk-social-links a[href^="https://"]')].map(a => ({ name: a.textContent.trim(), href: a.href }));

function start() {
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/taggy/taggy.css';
  css.onload = () => { host.hidden = false; build(); };
  document.head.append(css);
}
if (host && accounts.length) {
  const idle = () => (window.requestIdleCallback || (f => setTimeout(f, 200)))(start, { timeout: 3000 });
  if (document.readyState === 'complete') idle(); else addEventListener('load', idle, { once: true });
}

function build() {
  const lang = document.documentElement.lang.slice(0, 2) || 'en', rtl = document.documentElement.dir === 'rtl';
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  host.className = 'taggy';
  host.innerHTML = `<div class="taggy-at"><button type="button" class="taggy-guy" aria-expanded="false" aria-controls="taggy-ring"><span class="taggy-tilt"><span class="taggy-float">${figure()}</span></span><span class="taggy-hit"></span></button>
    <ul class="taggy-ring sk-social-links" id="taggy-ring"></ul>
    ${['', ' is-above'].map(c => `<div class="taggy-bubble${c}" aria-hidden="true"><svg><path/></svg><div class="taggy-say" dir="auto"></div></div>`).join('')}</div>`;
  const $ = q => host.querySelector(q), t = $('.taggy-at'), guy = $('.taggy-guy'), tilt = $('.taggy-tilt'), face = $('.taggy-body');
  guy.setAttribute('aria-label', host.dataset.label);
  $('.taggy-ring').append(...accounts.map(({ name, href }, i) => {
    const li = document.createElement('li'), a = document.createElement('a');
    li.style.setProperty('--i', i); li.style.setProperty('--a', (i + .5) * 360 / accounts.length + 'deg');
    Object.assign(a, { href, target: '_blank', rel: 'noopener' }); a.setAttribute('aria-label', name);
    for (const ev of ['pointerenter', 'focus']) a.addEventListener(ev, () => { if (open) talk(name, handleOf(href)); });
    li.append(a); return li;
  }));

  let W, H, nav, wide, scale;
  const measure = () => {
    W = host.clientWidth; H = host.clientHeight; wide = W >= 768; scale = wide ? .68 : .58;
    nav = document.querySelector('.sk-site-header')?.offsetHeight || 0;
    t.style.setProperty('--s', scale); t.classList.toggle('flat', isFlat(H, nav));
  };
  measure();

  let corner = readCorner(store('localStorage', 'taggyCorner'), rtl);
  let open = false, held = false, grip = null, quiet = false, tucked = false, behind = true, rest = 0, fresh = 0, bye = 0, spoken = !!store('sessionStorage', 'taggySpoke');
  const home = () => spot(corner, { w: W, h: H, nav, wide, open, tucked });
  const p = { ...home(), vx: 0, vy: 0 };
  p.x = corner.r ? W + 80 : -80;                                                // he comes in from the side

  // ---- floating: the browser plays it by itself, so he costs nothing while he rests. floatAt is the same path, for the tip of his bubble.
  const LOOP = 20000, floatAt = ms => { const a = ms / LOOP * Math.PI * 2; return { x: Math.sin(a * 3) * 6, y: Math.sin(a * 4) * 7 - 5, r: Math.sin(a * 2) * 2.2 }; };
  const floating = $('.taggy-float').animate(Array.from({ length: 121 }, (_, i) => { const f = floatAt(i / 120 * LOOP); return { transform: `translate(${f.x.toFixed(2)}px,${f.y.toFixed(2)}px) rotate(${f.r.toFixed(2)}deg)` }; }), { duration: LOOP, iterations: Infinity });
  const drift = () => { if (held || calm.matches) floating.pause(); else floating.play(); };
  drift(); calm.addEventListener('change', drift);

  // ---- the bubbles
  const low = 7, box = { near: 0, far: 0, top: 0 };
  const say = $('.taggy-bubble:not(.is-above) .taggy-say'), shape = $('.taggy-bubble:not(.is-above) path');
  const say2 = $('.is-above .taggy-say'), shape2 = $('.is-above path');
  const layout = () => {                                                        // shrink-wraps the balanced lines
    say.style.width = ''; const range = document.createRange(); range.selectNodeContents(say);
    const rows = [...range.getClientRects()], k = new DOMMatrix(getComputedStyle(say.parentNode).transform).a || 1;
    say.style.width = Math.ceil((Math.max(...rows.map(r => r.right)) - Math.min(...rows.map(r => r.left))) / k) + 2 + 'px';
    box.near = wide ? 46 : 40; box.far = box.near + say.offsetWidth + 30; box.top = low - say.offsetHeight - 22;
    say.style.left = (corner.r ? -box.far + 15 : box.near + 15) + 'px'; say.style.top = box.top + 10 + 'px';
  };
  const tail = (mx, my) => {                                                    // bubble and tail are one shape; the tip stays at his mouth
    const side = corner.r ? -1 : 1, { near: n, far, top } = box, tip = side * mx + 47 * scale, y = my + 1, r = 17, q = r * .45;
    const P = (u, v) => (side * u).toFixed(1) + ' ' + v.toFixed(1);
    shape.setAttribute('d', `M${P(far - r, top)}L${P(n + r, top)}C${P(n + q, top)} ${P(n, top + q)} ${P(n, top + r)}L${P(n, low - 19)}C${P(n, low - 10)} ${P(n - (n - tip) * .45, y)} ${P(tip, y)}C${P(n - (n - tip) * .5, y + 6)} ${P(n + 2, low)} ${P(n + 22, low)}L${P(far - r, low)}C${P(far - q, low)} ${P(far, low - q)} ${P(far, low - r)}L${P(far, top + r)}C${P(far, top + q)} ${P(far - q, top)} ${P(far - r, top)}Z`);
  };
  const layout2 = () => {
    const a = say2.offsetWidth / 2 + 16, h = say2.offsetHeight + 20, b = -160, top = b - h, r = Math.min(17, h / 2), q = r * .45;
    say2.style.left = -say2.offsetWidth / 2 + 'px'; say2.style.top = top + 9 + 'px';
    shape2.setAttribute('d', `M${-a + r} ${top}H${a - r}C${a - q} ${top} ${a} ${top + q} ${a} ${top + r}V${b - r}C${a} ${b - q} ${a - q} ${b} ${a - r} ${b}H13C7 ${b} 4 ${b + 11} 0 ${b + 11}C-4 ${b + 11} -7 ${b} -13 ${b}H${-a + r}C${-a + q} ${b} ${-a} ${b - q} ${-a} ${b - r}V${top + r}C${-a} ${top + q} ${-a + q} ${top} ${-a + r} ${top}Z`);
  };

  // ---- talking
  const mouth = [...SHAPES.grin], speed = mouth.map(() => 0); let speech = null; drawMouth(face, mouth);
  const hush = () => { speech = null; clearTimeout(bye); t.classList.remove('talks'); };
  const talk = (text, sub = '') => {                                            // types the line while he speaks it
    wake();
    clearTimeout(bye);
    const a = document.createElement('span'), b = document.createElement('span'), into = open ? say2 : say;
    b.className = 'todo'; b.textContent = text; into.replaceChildren(a, b);
    if (sub) { const e = document.createElement('small'); e.textContent = sub; into.append(e); }
    t.classList.add('talks'); if (open) layout2(); else layout();
    if (calm.matches) { a.textContent = text; b.textContent = ''; return; }
    speech = { chars: [...text], a, b, beats: score(text, lang), from: performance.now(), shown: 0 };
  };
  const speak = (now, dt) => {
    let to = SHAPES.grin;
    if (speech) {
      const { beats, chars } = speech, e = now - speech.from; let n = beats.filter(q => q.at <= e).length;
      if (rtl) while (n < chars.length && chars[n] !== ' ') n++;                // Arabic letters join, so a word appears whole
      if (n !== speech.shown) { speech.shown = n; speech.a.textContent = chars.slice(0, n).join(''); speech.b.textContent = chars.slice(n).join(''); }
      const q = beats.filter(k => k.at <= e + 45).at(-1); if (e > beats.end) speech = null; else if (q) to = q.shape;   // the lips are a touch ahead of the letters
    }
    const w = to === SHAPES.grin ? 16 : 34; let moving = 0;
    for (let i = 0; i < mouth.length; i++) { const d = mouth[i] - to[i], c = speed[i] + w * d, x = Math.exp(-w * dt); mouth[i] = to[i] + (d + c * dt) * x; speed[i] = (speed[i] - w * c * dt) * x; moving += Math.abs(d); }
    if (moving > .05) drawMouth(face, mouth);
    return moving > .05;
  };

  // ---- opening and closing
  const set = on => {
    if (on === open) return;
    open = on; wake(); if (open) { tucked = false; clearTimeout(rest); }
    t.classList.toggle('open', open); t.classList.toggle('waving', open); host.classList.toggle('is-front', open && isFlat(H, nav));
    guy.setAttribute('aria-expanded', open); hush();
    if (!open) return;
    talk(host.dataset.pick);                                                    // the tap that opens him must not land on an account
    t.classList.add('fresh'); clearTimeout(fresh); fresh = setTimeout(() => t.classList.remove('fresh'), 350);
  };
  guy.addEventListener('dragstart', e => e.preventDefault());
  guy.addEventListener('pointerdown', e => {
    if (e.button) return;
    guy.setPointerCapture(e.pointerId);
    grip = { x: e.clientX, y: e.clientY, dx: p.x - e.clientX, dy: p.y - e.clientY, trail: [{ x: e.clientX, y: e.clientY, at: performance.now() }] };
  });
  guy.addEventListener('pointermove', e => {
    if (!grip) return; const { clientX: x, clientY: y } = e, now = performance.now();
    if (!held && Math.hypot(x - grip.x, y - grip.y) > 6) { held = true; tucked = false; clearTimeout(rest); set(false); hush(); t.classList.add('held'); drift(); }
    if (!held) return;
    wake(); p.x = x + grip.dx; p.y = y + grip.dy;
    grip.trail = [...grip.trail, { x, y, at: now }].filter(q => now - q.at < 90);
    const f = grip.trail[0], dt = Math.max(16, now - f.at) / 1000; p.vx = (x - f.x) / dt; p.vy = (y - f.y) / dt;
  });
  const letGo = e => {
    const g = grip; grip = null; if (!g) return;
    if (!held) { if (e.type === 'pointerup') set(e.pointerType === 'mouse' || !open); return; }
    held = false; t.classList.remove('held'); quiet = true; drift(); wake();
    if (performance.now() - g.trail.at(-1).at > 90) p.vx = p.vy = 0;            // he was put down, not thrown
    corner = thrownTo(p, W, H); store('localStorage', 'taggyCorner', writeCorner(corner));
  };
  guy.addEventListener('pointerup', letGo); guy.addEventListener('pointercancel', letGo);
  guy.addEventListener('click', e => { if (!e.detail) set(!open); });           // Enter or Space
  guy.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !quiet && !grip) set(true); });
  guy.addEventListener('pointerleave', () => { if (!held) quiet = false; });
  addEventListener('pointermove', e => { if (open && !grip && e.pointerType === 'mouse' && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 215) set(false); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', e => { if (!grip && e.pointerType === 'mouse') set(false); });
  addEventListener('pointerdown', e => { if (!t.contains(e.target)) set(false); }, { passive: true });
  addEventListener('keydown', e => { if (e.key === 'Escape' && open) { if (t.contains(document.activeElement)) guy.focus(); set(false); } });
  t.addEventListener('focusout', e => { if (e.relatedTarget && !t.contains(e.relatedTarget)) set(false); });

  // ---- he hides behind the edge while the page scrolls, and leans out to look
  let wasAt = scrollY;
  addEventListener('scroll', () => {
    if (grip || scrollY === wasAt) return; wasAt = scrollY;
    set(false); hush(); tucked = true; clearTimeout(rest); wake();
    rest = setTimeout(() => {
      tucked = false; wake(); if (spoken || scrollY < SPEAK_FROM) return;
      rest = setTimeout(() => {                                                 // his line, once per visit
        if (open || held) return;
        spoken = true; store('sessionStorage', 'taggySpoke', '1'); talk(host.dataset.line); bye = setTimeout(hush, LINE_STAYS);
      }, 700);
    }, BACK_AFTER);
  }, { passive: true });
  addEventListener('resize', () => { measure(); wake(); if (t.classList.contains('talks') && !open) layout(); });

  // ---- every frame while something moves or he talks; at rest the loop stops
  let last = 0, running = false, lean = 0, peek = 0, turn = 0;
  function wake() { if (running) return; running = true; last = performance.now(); requestAnimationFrame(tick); }
  function tick(now) {
    const dt = Math.min(.032, Math.max(0, (now - last) / 1000)); last = now; let busy = held || !!speech;
    if (!held) {
      const to = home(), w = open ? 13 : 9;                                     // settles without bouncing
      if (calm.matches) { p.x = to.x; p.y = to.y; p.vx = p.vy = 0; }
      else for (const a of ['x', 'y']) { const v = 'v' + a, d = p[a] - to[a], c = p[v] + w * d, q = Math.exp(-w * dt); p[a] = to[a] + (d + c * dt) * q; p[v] = (p[v] - w * c * dt) * q; }
      if (tucked) behind = true; else if (p.x >= 30 && p.x <= W - 30) behind = false;   // coming back he glides in, no snapping to the edge
      const rim = behind ? -80 : 30; p.x = Math.max(rim, Math.min(W - rim, p.x)); p.y = Math.max(30, Math.min(H - 30, p.y));
      busy ||= Math.hypot(p.x - to.x, p.y - to.y) > .05 || Math.hypot(p.vx, p.vy) > .5;
    }
    busy = speak(now, dt) || busy;
    if (!open && t.classList.contains('talks')) { const f = floatAt(floating.currentTime || 0); tail(f.x * scale + 1, (f.y - 2) * scale); busy = true; }
    lean += (Math.max(-16, Math.min(16, p.vx * .012)) - lean) * Math.min(1, dt * 12);
    const to = tucked && !held && !calm.matches ? (corner.r ? -17 : 17) : 0, d = peek - to, c = turn + 10 * d, x = Math.exp(-10 * dt);
    peek = to + (d + c * dt) * x; turn = (turn - 10 * c * dt) * x;
    t.style.transform = `translate(${p.x}px,${p.y}px)`;
    tilt.style.transform = `rotate(${(open ? 0 : lean * (1 - Math.min(1, Math.abs(peek) / 17))) + peek}deg)`;
    busy ||= Math.abs(lean) > .02 || Math.abs(d) > .02 || Math.abs(turn) > .05;
    if (busy) requestAnimationFrame(tick); else running = false;
  }
  wake();
}
