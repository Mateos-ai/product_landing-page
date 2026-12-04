// LAB Direction B ("Product precision"): the page's behaviour. Lab pages only.
// 1. The goal reader: the visitor writes a goal; Mate's reading (target, metric, deadline) updates as they type.
// 2. How it works: one range control drives the clause and the MateOS window (M3, M4, M5); auto-advances on screen
//    until the visitor touches it.
// 3. The hero stack: the product planes separate on scroll (transform only, capped, off for reduced motion/phones).
// 4. The three-dot mark as a small WebGL shader on the price, loaded only when it can run (else the SVG stays).
// Without JS every section shows its final state; with reduced motion, nothing travels and nothing auto-advances.

const RM = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. the goal reader ---------- */
const MONTHS_EN = 'January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept|Sep|Oct|Nov|Dec';
const DATE_EN = new RegExp(
  '\\b(?:by|before|until|till|on|in|within)?\\s*(' +
  '(?:' + MONTHS_EN + ')\\.?\\s+\\d{1,2}(?:st|nd|rd|th)?(?:,?\\s*\\d{4})?' +
  '|\\d{1,2}(?:st|nd|rd|th)?\\s+(?:of\\s+)?(?:' + MONTHS_EN + ')(?:,?\\s*\\d{4})?' +
  '|(?:the\\s+)?end\\s+of\\s+(?:the\\s+)?(?:month|quarter|year|Q[1-4]|' + MONTHS_EN + ')' +
  '|Q[1-4](?:\\s*\\d{4})?' +
  '|\\d{1,2}[/.]\\d{1,2}(?:[/.]\\d{2,4})?' +
  '|the\\s+\\d{1,2}(?:st|nd|rd|th)' +
  '|next\\s+(?:week|month|quarter|year)' +
  '|\\d+\\s+(?:weeks?|months?)' +
  '|(?:' + MONTHS_EN + ')(?:\\s+\\d{4})?' +
  ')\\b', 'i');
const MONTHS_HE = 'ינואר|פברואר|מרץ|מרס|אפריל|מאי|יוני|יולי|אוגוסט|ספטמבר|אוקטובר|נובמבר|דצמבר';
const DATE_HE = new RegExp(
  '(?:עד|לפני|ב-|בתוך)?\\s*(' +
  '\\d{1,2}\\s*ב(?:' + MONTHS_HE + ')(?:\\s*\\d{4})?' +
  '|ה-\\d{1,2}\\s*ב(?:חודש|' + MONTHS_HE + ')' +
  '|סוף\\s+(?:ה)?(?:חודש|רבעון|שנה|' + MONTHS_HE + ')' +
  '|\\d{1,2}[/.]\\d{1,2}(?:[/.]\\d{2,4})?' +
  '|(?:' + MONTHS_HE + ')(?:\\s*\\d{4})?' +
  '|רבעון\\s*\\d' +
  '|\\d+\\s+(?:שבועות|חודשים)' +
  ')', 'u');
// The target: a share, an amount or a multiple ("90%", "$2M", "10x"); otherwise a bare count that is not a limit
// ("500 orders", but not "within 4 hours").
const TARGET = /(\$\s?\d[\d,.]*\s?[kKmM]?\b|₪\s?\d[\d,.]*|\d[\d,.]*\s?(?:%|x\b|דולר|ש"ח|₪))/u;
const LIMIT_EN = /(?:within|in|under|over|than|of|per|every|each)\s*$/i;
const LIMIT_HE = /(?:תוך|בתוך|פחות\s+מ-?|יותר\s+מ-?|כל)\s*$/u;

export function readGoal(text, he) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  const out = { target: '', metric: '', date: '' };
  if (!s) return out;
  let rest = s;
  const dm = (he ? DATE_HE : DATE_EN).exec(rest);
  if (dm) { out.date = dm[1].trim(); rest = (rest.slice(0, dm.index) + ' ' + rest.slice(dm.index + dm[0].length)).trim(); }
  let tm = TARGET.exec(rest), ti = tm ? tm.index : -1, tl = tm ? tm[0].length : 0;
  if (!tm) {
    const re = /\d[\d,.]*/g; let m;
    while ((m = re.exec(rest))) {
      if (!(he ? LIMIT_HE : LIMIT_EN).test(rest.slice(0, m.index))) { tm = m; ti = m.index; tl = m[0].length; break; }
    }
  }
  let metric = rest;
  if (tm) {
    out.target = tm[0].trim();
    const after = rest.slice(ti + tl).replace(/[.!?]+$/, '').trim();
    metric = after.length > 3 ? after : rest.slice(0, ti).replace(he ? /\s*ל-?\s*$/u : /\s+(?:to|by|at|of|for)\s*$/i, '');
  }
  metric = metric.replace(/[.!?]+$/, '').trim();
  if (he) metric = metric.replace(/^מ(?=ה)/u, '');
  else metric = metric.replace(/^(?:of\s+(?:the\s+)?|of\s+)/i, '');
  out.metric = metric.replace(/\s+/g, ' ').trim();
  return out;
}

function initSpec(root) {
  const box = root.querySelector('[data-db-spec]');
  const ta = root.querySelector('[data-db-goal]');
  const json = root.querySelector('#db-spec-copy');
  if (!box || !ta || !json) return;
  const C = JSON.parse(json.textContent || '{}');
  const outs = {}; root.querySelectorAll('[data-db-out]').forEach((e) => (outs[e.getAttribute('data-db-out')] = e));
  const status = root.querySelector('[data-db-status]');
  const yours = root.querySelector('[data-db-yours]');
  const samples = [...root.querySelectorAll('.db-sample')];
  const prev = {};
  const fit = () => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; };
  const bdi = (v) => { const b = document.createElement('bdi'); b.textContent = v; return b; };
  function render() {
    const r = readGoal(ta.value, C.he);
    for (const k of ['target', 'metric', 'date']) {
      const e = outs[k]; if (!e) continue;
      const v = r[k];
      if (prev[k] === v) continue;
      prev[k] = v;
      e.replaceChildren(v ? (k === 'metric' ? document.createTextNode(v) : bdi(v)) : document.createTextNode(C.none));
      e.classList.toggle('is-empty', !v);
      if (!RM()) { e.classList.remove('is-new'); void e.offsetWidth; e.classList.add('is-new'); }
    }
    const ok = !!(r.target && r.date);
    const msg = ok ? C.ok : !r.target && !r.date ? C.noBoth : !r.target ? C.noNum : C.noDate;
    if (status) { status.setAttribute('data-ok', String(ok)); const sp = status.querySelector('span'); if (sp && sp.textContent !== msg) sp.textContent = msg; }
    if (yours) yours.textContent = ta.value.replace(/\s+/g, ' ').trim() || samples[0]?.getAttribute('data-goal') || '';
    samples.forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-goal') === ta.value.trim())));
  }
  ta.addEventListener('input', () => { fit(); render(); });
  ta.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); ta.blur(); } });
  samples.forEach((b) => b.addEventListener('click', () => { ta.value = b.getAttribute('data-goal') || ''; fit(); render(); }));
  window.addEventListener('resize', fit, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  fit(); render();
}

/* ---------- 2. how it works ---------- */
function initHow(root, V7) {
  const stage = root.querySelector('[data-db-how]');
  if (!stage) return;
  const clauses = [...stage.querySelectorAll('.db-how-clause')];
  const figs = [...stage.querySelectorAll('.db-how-fig')];
  const range = stage.querySelector('[data-db-range]');
  const rbox = stage.querySelector('[data-db-rbox]');
  const ctl = stage.querySelector('[data-db-ctl]');
  const btns = [...stage.querySelectorAll('[data-go]')];
  if (!clauses.length || clauses.length !== figs.length || !range || !ctl) return;
  const ctrls = figs.map((f) => (V7 && V7.get ? V7.get(f.querySelector('[data-v7-mock]')) : null));
  const names = btns.map((b) => b.textContent.trim());
  const still = RM() || !!(V7 && V7.static);
  let cur = -1, touched = false, visible = false, timer = 0;
  stage.classList.add('is-live'); ctl.hidden = false;

  function activate(i, user) {
    i = Math.max(0, Math.min(clauses.length - 1, i));
    if (user) touched = true;
    clearTimeout(timer);
    if (i === cur) return;
    cur = i;
    stage.setAttribute('data-stop', String(i));
    clauses.forEach((e, k) => e.classList.toggle('is-on', k === i));
    figs.forEach((e, k) => e.classList.toggle('is-on', k === i));
    range.value = String(i);
    range.setAttribute('aria-valuetext', names[i] || String(i + 1));
    if (rbox) rbox.style.setProperty('--p', String(i / (clauses.length - 1)));
    btns.forEach((b, k) => { if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    ctrls.forEach((c, k) => {
      if (!c) return;
      if (k === i) { if (still) c.toFinal(); else { c.restart(); if (!visible) c.pause('dboff'); } }
      else c.pause('host');
    });
  }
  range.addEventListener('input', () => activate(+range.value, true));
  btns.forEach((b) => b.addEventListener('click', () => activate(+b.getAttribute('data-go'), true)));
  // auto-advance: when the active screen finishes, wait, then move on (once through; stops when touched)
  stage.addEventListener('v7:state', (e) => {
    const st = e.detail && e.detail.state;
    if (touched || still || (st !== 'done' && st !== 'holding')) return;
    const k = figs.findIndex((f) => f.contains(e.target));
    if (k !== cur || cur >= clauses.length - 1) return;
    clearTimeout(timer);
    timer = setTimeout(() => { if (!touched && visible) activate(cur + 1); }, st === 'done' ? 1400 : 2200);
  });
  activate(0);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => {
      for (const en of es) {
        visible = en.isIntersecting;
        const c = ctrls[cur];
        if (c && !still) { if (visible) c.resume('dboff'); else c.pause('dboff'); }
      }
    }, { threshold: 0.35 }).observe(stage);
  } else visible = true;
}

/* ---------- 3. the stack's depth on scroll ---------- */
function initDepth(root) {
  const stack = root.querySelector('[data-db-stack]');
  if (!stack || RM()) return;
  const planes = [...stack.querySelectorAll('[data-db-depth]')].map((e) => [e, parseFloat(e.getAttribute('data-db-depth')) || 0]);
  const main = stack.querySelector('.db-hero-main');
  let raf = 0;
  const wide = () => window.innerWidth >= 1024;
  function frame() {
    raf = 0;
    if (!wide()) { planes.forEach(([e]) => (e.style.transform = '')); return; }
    const r = stack.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    const y = Math.max(-200, Math.min(900, window.innerHeight * 0.55 - r.top));
    planes.forEach(([e, d]) => { const v = Math.max(-64, Math.min(64, y * d)); e.style.transform = `translate3d(0,${v.toFixed(1)}px,0)`; });
    if (main) main.style.transform = `translate3d(0,${Math.max(-24, Math.min(24, y * -0.025)).toFixed(1)}px,0)`;
  }
  const on = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', on, { passive: true }); addEventListener('resize', on, { passive: true });
  frame();
}

/* ---------- 4. the WebGL mark ---------- */
function initMark(root) {
  const slot = root.querySelector('[data-db-mark]');
  if (!slot || RM() || window.innerWidth < 900) return;
  const nc = navigator.connection; if (nc && nc.saveData) return;
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting)) return;
    io.disconnect();
    import('./mark-gl.js').then((m) => m.mountMark(slot)).catch(() => {});
  }, { rootMargin: '200px' });
  io.observe(slot);
}

export function initDirectionB() {
  const root = document.querySelector('[data-db]');
  if (!root) return;
  initSpec(root);
  initDepth(root);
  initMark(root);
  const V7 = window.V7;
  if (V7 && V7.ready) V7.ready(() => initHow(root, V7)); else initHow(root, null);
}
