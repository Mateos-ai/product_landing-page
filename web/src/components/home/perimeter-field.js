// Living brand mark, security variant: "inside your environment, a person wherever it's needed".
// A ring is your environment. Indigo dots (Mate's work) move inside it and never cross it; faint dust outside
// bounces off it. Now and then one dot travels to the amber gate on the ring, waits for the person (amber pulse),
// and only then leaves, in teal (approved). Canvas 2D, no dependencies; reduced motion draws one still frame.

const C = { mate: [127, 121, 237], mate2: [165, 160, 242], you: [255, 140, 66], ok: [23, 190, 187] };
const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const rnd = (a, b) => a + Math.random() * (b - a);
const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

export function mountPerimeter(host) {
  const stage = host.querySelector('[data-pf-stage]');
  if (!stage) return;
  const cv = document.createElement('canvas');
  cv.className = 'gf-canvas';
  cv.setAttribute('aria-hidden', 'true');
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  host.prepend(cv);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rtl = getComputedStyle(host).direction === 'rtl';
  const GATE = rtl ? Math.PI + 0.35 : -0.35; // the gate sits on the outer side of the ring, a little above centre
  let W = 0, H = 0, cx = 0, cy = 0, R = 0, gx = 0, gy = 0, inner = [], dust = [], raf = 0, last = 0, vis = true, next = 0, pulse = 0, px = -1e4, py = -1e4;

  function layout() {
    const hr = host.getBoundingClientRect(), sr = stage.getBoundingClientRect();
    cx = sr.left - hr.left + sr.width / 2; cy = sr.top - hr.top + sr.height / 2;
    R = Math.min(sr.width, sr.height) * 0.44;
    gx = cx + Math.cos(GATE) * R; gy = cy + Math.sin(GATE) * R;
    stage.style.setProperty('--pf-gx', `${gx - (sr.left - hr.left)}px`);
    stage.style.setProperty('--pf-gy', `${gy - (sr.top - hr.top)}px`);
    stage.style.setProperty('--pf-r', `${R}px`);
  }
  const inside = () => { const a = rnd(0, 6.2832), r = Math.sqrt(Math.random()) * (R - 14); return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  function seed() {
    const n = Math.round(Math.min(240, Math.max(90, R * R / 260)));
    inner = Array.from({ length: n }, (_, i) => { const [x, y] = inside(); const a = rnd(0, 6.2832); return { x, y, vx: Math.cos(a) * rnd(8, 22), vy: Math.sin(a) * rnd(8, 22), r: rnd(1.1, 2.3), c: i % 5 === 0 ? C.mate2 : C.mate, mode: 0, t: 0, a: 1 }; });
    dust = Array.from({ length: Math.round(n * 0.7) }, () => {
      let x, y; do { x = rnd(0, W); y = rnd(0, H); } while (Math.hypot(x - cx, y - cy) < R + 10);
      const a = rnd(0, 6.2832); return { x, y, vx: Math.cos(a) * rnd(4, 10), vy: Math.sin(a) * rnd(4, 10), r: rnd(0.6, 1.3) };
    });
  }
  function size() {
    const r = host.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height; cv.width = Math.round(W * d); cv.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0);
    layout();
  }

  function step(dt, now) {
    if (now > next) { // send one dot to the gate
      next = now + rnd(1400, 2400);
      const free = inner.filter((p) => p.mode === 0);
      if (free.length) { let best = free[0], bd = 1e9; for (let k = 0; k < 12; k++) { const p = free[(Math.random() * free.length) | 0], d = Math.hypot(p.x - gx, p.y - gy); if (d < bd) { bd = d; best = p; } } best.mode = 1; }
    }
    for (const p of inner) {
      if (p.mode === 0) {
        p.vx += rnd(-30, 30) * dt; p.vy += rnd(-30, 30) * dt;
        const sp = Math.hypot(p.vx, p.vy); if (sp > 26) { p.vx *= 26 / sp; p.vy *= 26 / sp; }
        p.x += p.vx * dt; p.y += p.vy * dt;
        const dx = p.x - cx, dy = p.y - cy, d = Math.hypot(dx, dy), lim = R - 10;
        if (d > lim) { const nx = dx / d, ny = dy / d, dot = p.vx * nx + p.vy * ny; p.vx -= 2 * dot * nx; p.vy -= 2 * dot * ny; p.x = cx + nx * lim; p.y = cy + ny * lim; }
        const qx = p.x - px, qy = p.y - py, q = Math.hypot(qx, qy); if (q < 70) { p.vx += qx / q * 60 * dt * 10; p.vy += qy / q * 60 * dt * 10; }
      } else if (p.mode === 1) { // travel to just inside the gate
        const tx = cx + Math.cos(GATE) * (R - 12), ty = cy + Math.sin(GATE) * (R - 12);
        p.x += (tx - p.x) * Math.min(1, dt * 2.6); p.y += (ty - p.y) * Math.min(1, dt * 2.6);
        if (Math.hypot(tx - p.x, ty - p.y) < 2) { p.mode = 2; p.t = 0; }
      } else if (p.mode === 2) { // the person decides
        p.t += dt; pulse = Math.max(pulse, 1 - p.t / 0.9);
        if (p.t > 0.9) { p.mode = 3; p.t = 0; }
      } else { // approved: out through the gate, in teal, and gone
        p.t += dt; const out = R - 12 + p.t * 90;
        p.x = cx + Math.cos(GATE) * out; p.y = cy + Math.sin(GATE) * out + Math.sin(p.t * 3) * 4;
        p.a = Math.max(0, 1 - p.t / 1.4);
        if (p.t > 1.4) { const [x, y] = inside(); Object.assign(p, { x, y, mode: 0, t: 0, a: 1 }); }
      }
    }
    for (const p of dust) {
      p.x += p.vx * dt; p.y += p.vy * dt;
      const dx = p.x - cx, dy = p.y - cy, d = Math.hypot(dx, dy), lim = R + 12;
      if (d < lim) { const nx = dx / d, ny = dy / d, dot = p.vx * nx + p.vy * ny; if (dot < 0) { p.vx -= 2 * dot * nx; p.vy -= 2 * dot * ny; } p.x = cx + nx * lim; p.y = cy + ny * lim; }
      if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10; if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
    }
    pulse = Math.max(0, pulse - dt * 1.2);
  }

  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    // the boundary: a quiet ring with a slow teal sweep
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,255,255,.14)';
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.stroke();
    const sw = (now / 9000) % 1 * 6.2832 * (rtl ? -1 : 1);
    const g = ctx.createConicGradient ? ctx.createConicGradient(sw, cx, cy) : null;
    if (g) { g.addColorStop(0, 'rgba(23,190,187,.55)'); g.addColorStop(0.18, 'rgba(23,190,187,0)'); g.addColorStop(1, 'rgba(23,190,187,0)'); ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.stroke(); }
    for (const p of dust) { ctx.fillStyle = 'rgba(200,200,220,.28)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill(); }
    for (const p of inner) {
      let c = p.c, a = 0.85 * p.a;
      if (p.mode === 1) c = mix(p.c, C.you, 0.5);
      if (p.mode === 2) c = C.you;
      if (p.mode === 3) c = C.ok;
      ctx.fillStyle = rgba(c, a); ctx.beginPath(); ctx.arc(p.x, p.y, p.mode ? p.r + 0.8 : p.r, 0, 6.2832); ctx.fill();
    }
    // the gate: an amber node on the ring that pulses while the person decides
    ctx.fillStyle = 'rgba(255,140,66,1)'; ctx.beginPath(); ctx.arc(gx, gy, 6, 0, 6.2832); ctx.fill();
    if (pulse > 0) { ctx.strokeStyle = `rgba(255,140,66,${0.6 * pulse})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(gx, gy, 6 + (1 - pulse) * 18, 0, 6.2832); ctx.stroke(); }
    host.toggleAttribute('data-pf-wait', pulse > 0.3);
  }

  function frame(now) {
    raf = 0; if (!vis || document.hidden) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
    step(dt, now); draw(now); raf = requestAnimationFrame(frame);
  }
  const start = () => { if (!raf && !reduce) { last = 0; raf = requestAnimationFrame(frame); } };
  size(); seed();
  host.setAttribute('data-pf', reduce ? 'still' : 'live');
  if (reduce) draw(0);
  new IntersectionObserver((es) => { vis = es.some((e) => e.isIntersecting); if (vis) start(); }).observe(host);
  document.addEventListener('visibilitychange', start);
  let rz = 0;
  addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { const ow = W; size(); if (Math.abs(W - ow) > 40) seed(); if (reduce) draw(0); }); }, { passive: true });
  host.addEventListener('pointermove', (e) => { const r = host.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; });
  host.addEventListener('pointerleave', () => { px = py = -1e4; });
  start();
}
