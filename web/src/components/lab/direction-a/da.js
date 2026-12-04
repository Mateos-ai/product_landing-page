// LAB Direction A: the page's own motion and its one live thing. Everything here is progressive: without this script
// (or with reduced motion) the page shows its final state, the underlines are drawn, the default goal stands and the
// other sample goals are listed as text (noscript). Transform and opacity only.
export function initDirectionA() {
  const root = document.querySelector('.da');
  if (!root || root.classList.contains('da-ready')) return;
  const motion = document.documentElement.classList.contains('da-motion');
  root.classList.add('da-ready');

  // Signature: draw the underlines of the goal sentence once it is well on screen.
  const goal = root.querySelector('[data-da-goal]');
  const spec = root.querySelector('[data-da-spec]');
  if (goal && spec) {
    if (!motion || !('IntersectionObserver' in window)) goal.classList.add('is-drawn');
    else {
      const io = new IntersectionObserver((es) => {
        es.forEach((e) => { if (e.isIntersecting) { goal.classList.add('is-drawn'); io.disconnect(); } });
      }, { threshold: 0.35, rootMargin: '0px 0px -12% 0px' });
      io.observe(goal);
    }
  }

  // The live thing: the product's own sample goals. Choosing one re-sets the sentence, its chips and its link.
  const pick = root.querySelector('[data-da-pick]');
  const data = root.querySelector('[data-da-goals]');
  if (pick && data && goal) {
    let G = [];
    try { G = JSON.parse(data.textContent || '[]'); } catch (e) { G = []; }
    const chips = root.querySelector('[data-da-chips]');
    const more = root.querySelector('[data-da-more]');
    const moreT = root.querySelector('[data-da-more-t]');
    pick.hidden = false;
    let cur = 0, swapT = 0;
    const show = (i) => {
      if (i === cur || !G[i]) return;
      cur = i;
      const g = G[i];
      const apply = () => {
        goal.innerHTML = g.html;
        if (chips) chips.innerHTML = g.chips;
        if (more) more.setAttribute('href', g.href);
        if (moreT) moreT.innerHTML = g.more;
        goal.classList.remove('is-out');
        if (motion) { goal.classList.remove('is-drawn'); void goal.offsetWidth; goal.classList.add('is-drawn'); }
      };
      clearTimeout(swapT);
      if (!motion) { apply(); return; }
      goal.classList.add('is-out');
      if (chips) chips.classList.add('is-out');
      swapT = setTimeout(() => { apply(); if (chips) chips.classList.remove('is-out'); }, 220);
    };
    pick.addEventListener('change', (e) => {
      const t = e.target;
      if (t && t.name === 'da-goal') show(+t.value);
    });
  }

  // The one moving picture: the full-bleed plate settles from 1.08 to 1 as it crosses the screen.
  const drift = root.querySelector('[data-da-drift]');
  if (drift && motion) {
    const im = drift.querySelector('img');
    let on = false, raf = 0;
    const tick = () => {
      raf = 0;
      const r = drift.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      if (im) im.style.transform = `scale(${(1.08 - 0.08 * p).toFixed(4)}) translateY(${((0.5 - p) * 4).toFixed(2)}%)`;
    };
    const onScroll = () => { if (on && !raf) raf = requestAnimationFrame(tick); };
    new IntersectionObserver((es) => { on = es[0].isIntersecting; if (on) onScroll(); }).observe(drift);
    window.addEventListener('scroll', onScroll, { passive: true });
    tick();
  }
}
