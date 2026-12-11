// Living brand mark: scattered work (dots in the three role colours) converges into one flow that runs to the goal.
// Along the flow the colour follows the roles: amber (you, the input) -> indigo (Mate does the work) -> teal (on track).
// Canvas 2D, no dependencies. 60 fps cap, renders only while on screen, pauses in hidden tabs.
// prefers-reduced-motion: one settled frame, no loop. Phones (< 768px) keep the loop but the dots ignore touch. Any failure leaves the CSS background as it was.

const ROLE = { you: [255, 140, 66], mate: [127, 121, 237], ok: [23, 190, 187] }; // amber-500, indigo-400, teal-500
const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const flowColor = (s) => (s < 0.5 ? mix(ROLE.you, ROLE.mate, clamp01((s - 0.1) / 0.3)) : mix(ROLE.mate, ROLE.ok, clamp01((s - 0.6) / 0.3)));
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const rnd = (a, b) => a + Math.random() * (b - a);

export function mountGoalField(host) {
  const stage = host.querySelector('[data-gf-stage]');
  const target = host.querySelector('[data-gf-goal]');
  const num = host.querySelector('[data-gf-num]');
  if (!stage || !target) return;
  const cv = document.createElement('canvas');
  cv.className = 'gf-canvas';
  cv.setAttribute('aria-hidden', 'true');
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  host.prepend(cv);

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rtl = getComputedStyle(host).direction === 'rtl';
  const from = Number(num?.dataset.from ?? 0), to = Number(num?.dataset.to ?? 0);
  let W = 0, H = 0, dpr = 1, P = [], curve = null, t0 = 0, last = 0, raf = 0, vis = true, px = -1e4, py = -1e4;

  // Quadratic-ish flow from the far bottom of the stage to the goal chip, sampled as a cubic bezier.
  function layout() {
    const hr = host.getBoundingClientRect(), sr = stage.getBoundingClientRect(), gr = target.getBoundingClientRect();
    const sx = sr.left - hr.left, sy = sr.top - hr.top;
    const gx = gr.left - hr.left + (rtl ? gr.width : 0), gy = gr.top - hr.top + gr.height / 2;
    const x0 = rtl ? sx + sr.width * 0.98 : sx + sr.width * 0.02, y0 = sy + sr.height * 0.92;
    const dir = rtl ? -1 : 1;
    curve = { x0, y0, x1: x0 + dir * sr.width * 0.38, y1: y0 + 10, x2: gx - dir * sr.width * 0.34, y2: gy + sr.height * 0.12, x3: gx - dir * 6, y3: gy, sx, sy, sw: sr.width, sh: sr.height };
  }
  const at = (s) => {
    const c = curve, u = 1 - s;
    const x = u * u * u * c.x0 + 3 * u * u * s * c.x1 + 3 * u * s * s * c.x2 + s * s * s * c.x3;
    const y = u * u * u * c.y0 + 3 * u * u * s * c.y1 + 3 * u * s * s * c.y2 + s * s * s * c.y3;
    const dx = 3 * u * u * (c.x1 - c.x0) + 6 * u * s * (c.x2 - c.x1) + 3 * s * s * (c.x3 - c.x2);
    const dy = 3 * u * u * (c.y1 - c.y0) + 6 * u * s * (c.y2 - c.y1) + 3 * s * s * (c.y3 - c.y2);
    const l = Math.hypot(dx, dy) || 1;
    return [x, y, -dy / l, dx / l];
  };

  function seed() {
    const area = curve.sw * curve.sh;
    const n = Math.round(Math.min(760, Math.max(220, area / 380)));
    const roles = ['you', 'mate', 'mate', 'ok'];
    P = Array.from({ length: n }, (_, i) => {
      const dust = i % 7 === 0; // ambient specks that never join the flow
      return {
        hx: curve.sx + rnd(-0.05, 1.05) * curve.sw, hy: curve.sy + rnd(-0.05, 1.05) * curve.sh,
        role: roles[i % 4], s: Math.random(), off: rnd(-1, 1) * rnd(0, 1), v: rnd(0.035, 0.07),
        r: dust ? rnd(0.6, 1.2) : rnd(1, 2.3), dust, delay: rnd(0, 0.45), ph: rnd(0, 6.28), x: 0, y: 0, ox: 0, oy: 0,
      };
    });
  }

  function size() {
    const r = host.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    layout();
    if (!P.length) seed();
  }

  function draw(time, dt) {
    const T = reduce ? 1 : Math.min(1, (time - t0) / 3400);
    ctx.clearRect(0, 0, W, H);
    // the flow's faint spine, drawn in once the dots arrive
    if (T > 0.55) {
      const k = Math.min(1, (T - 0.55) / 0.45);
      const g = ctx.createLinearGradient(curve.x0, curve.y0, curve.x3, curve.y3);
      g.addColorStop(0, 'rgba(255,140,66,0)'); g.addColorStop(0.45, `rgba(127,121,237,${0.22 * k})`); g.addColorStop(1, `rgba(23,190,187,${0.5 * k})`);
      ctx.strokeStyle = g; ctx.lineWidth = 1; ctx.beginPath();
      for (let s = 0; s <= 1.0001; s += 0.02) { const [x, y] = at(s); s ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke();
    }
    const width = Math.max(14, curve.sh * 0.1);
    for (const p of P) {
      let x, y, col, a;
      if (p.dust) {
        x = p.hx + Math.sin(time / 2400 + p.ph) * 6; y = p.hy + Math.cos(time / 2900 + p.ph) * 6;
        col = ROLE[p.role]; a = 0.35;
      } else {
        if (!reduce && T >= 1) { p.s += p.v * dt; if (p.s > 1) { p.s -= 1; } }
        const k = ease(Math.max(0, Math.min(1, (T - p.delay) / (1 - p.delay))));
        const taper = Math.sin(Math.PI * Math.min(1, p.s * 1.15)) * 0.9 + 0.1; // the flow narrows into the goal
        const [fx, fy, nx, ny] = at(p.s);
        const wob = reduce ? 0 : Math.sin(time / 700 + p.ph) * 1.5;
        const tx = fx + nx * (p.off * width * taper + wob), ty = fy + ny * (p.off * width * taper + wob);
        x = p.hx + (tx - p.hx) * k; y = p.hy + (ty - p.hy) * k;
        col = mix(ROLE[p.role], flowColor(p.s), k);
        a = 0.55 + 0.45 * k;
        if (k > 0.98 && p.s > 0.93) a *= (1 - p.s) / 0.07; // dots arrive and dissolve into the goal
      }
      // the pointer parts the dots
      const dx = x - px, dy = y - py, d2 = dx * dx + dy * dy;
      if (d2 < 8100) { const f = (1 - Math.sqrt(d2) / 90) * 22; const l = Math.sqrt(d2) || 1; p.ox += (dx / l * f - p.ox) * 0.2; p.oy += (dy / l * f - p.oy) * 0.2; }
      else { p.ox *= 0.9; p.oy *= 0.9; }
      ctx.fillStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${a})`;
      ctx.beginPath(); ctx.arc(x + p.ox, y + p.oy, p.r, 0, 6.2832); ctx.fill();
    }
    if (num) num.textContent = String(Math.round(from + (to - from) * ease(Math.min(1, Math.max(0, (T - 0.3) / 0.7)))));
    host.toggleAttribute('data-gf-done', T >= 1);
  }

  function frame(now) {
    raf = 0;
    if (!vis || document.hidden) return;
    if (!t0) t0 = now;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    draw(now, dt);
    raf = requestAnimationFrame(frame);
  }
  const start = () => { if (!raf && !reduce) { last = 0; raf = requestAnimationFrame(frame); } };

  size();
  host.setAttribute('data-gf', reduce ? 'still' : 'live');
  if (reduce) { draw(performance.now(), 0); }
  new IntersectionObserver((es) => { vis = es.some((e) => e.isIntersecting); if (vis) start(); }).observe(host);
  document.addEventListener('visibilitychange', start);
  let rz = 0;
  addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { const ow = W; size(); if (Math.abs(W - ow) > 40) seed(); if (reduce) draw(performance.now(), 0); }); }, { passive: true });
  // Phones: no parting under a finger (a tap jolts the dots and they never settle back smoothly). Bigger screens keep it.
  if (!matchMedia('(max-width: 767px)').matches) {
  host.addEventListener('pointermove', (e) => { const r = host.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; });
  host.addEventListener('pointerleave', () => { px = py = -1e4; });
  }
  start();
}
