/* DIMIYA dot field (same engine as the homepage Enterprise Solutions panel and the engagement models):
   16px dot grid, a slow brand-gradient wave drifts through it, dots step aside from the pointer and spring back.
   Optional story nodes: larger gradient dots with a soft halo; the active one is marked. */
window.DMYDotField = (cv, opt = {}) => {
  const host = opt.host || cv.parentElement, ctx = cv.getContext('2d'), RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STOPS = ['#FF9A2E', '#F44B86', '#D945B5', '#8463F5', '#2F98FF'].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
  const GR = [...Array(64)].map((_, i) => { const t = i / 63 * 4, j = Math.min(3, Math.floor(t)), f = t - j, a = STOPS[j], b = STOPS[j + 1]; return `rgb(${a.map((v, n) => Math.round(v + (b[n] - v) * f)).join(',')})`; });
  let raf = 0, vis = false, P = null, pts = [], W = 0, H = 0, X0 = 0;
  const api = { nodes: opt.nodes || [], active: -1, fade: opt.fade || null };
  const build = () => { const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1); W = w; H = h; cv.width = Math.round(w * d); cv.height = Math.round(h * d); ctx.setTransform(d, 0, 0, d, 0, 0);
    X0 = (opt.anchor || 0); pts = []; for (let y = 8; y < h; y += 16) for (let x = 8; x < w; x += 16) pts.push({ bx: x, by: y, ox: 0, oy: 0, vx: 0, vy: 0 }); };
  host.addEventListener('pointermove', e => { const b = cv.getBoundingClientRect(); P = [e.clientX - b.left, e.clientY - b.top]; go(); });
  host.addEventListener('pointerleave', () => { P = null; });
  api.nodeXY = i => { const n = api.nodes[i]; return [Math.round(n.x * W / 16 - .5) * 16 + 8, Math.round(n.y * H / 16 - .5) * 16 + 8]; };
  const draw = t => { raf = 0; if (cv.clientWidth !== W || cv.clientHeight !== H) build(); ctx.clearRect(0, 0, W, H); const s = (RM ? 0 : t) / 1000;
    for (const q of pts) { let fx = 0, fy = 0;
      if (P) { const dx = q.bx + q.ox - P[0], dy = q.by + q.oy - P[1], dd = Math.hypot(dx, dy), R = 110; if (dd < R && dd > .01) { const f = Math.pow(1 - dd / R, 2) * 3.2; fx += dx / dd * f; fy += dy / dd * f; } }
      q.vx = (q.vx + fx - q.ox * .08) * .82; q.vy = (q.vy + fy - q.oy * .08) * .82; q.ox += q.vx; q.oy += q.vy;
      const X = q.bx + q.ox, Y = q.by + q.oy, v = Math.sin(q.bx * .012 + s * .9) + Math.sin(q.by * .016 - s * .7) + Math.sin((q.bx + q.by) * .008 + s * .5), k = Math.max(0, (v + .6) / 3.6);
      const m = api.fade ? api.fade(X / W, Y / H) : 1; if (m <= 0.01) continue;
      if (k > .5) { const a = (k - .5) * 2; ctx.globalAlpha = (.22 + .7 * a) * m; ctx.fillStyle = GR[Math.min(63, Math.max(0, Math.round(q.bx / W * 63)))]; ctx.beginPath(); ctx.arc(X, Y, 1 + 1.9 * a, 0, 6.2832); ctx.fill(); }
      else { ctx.globalAlpha = .14 * m; ctx.fillStyle = '#04032D'; ctx.beginPath(); ctx.arc(X, Y, 1, 0, 6.2832); ctx.fill(); } }
    api.nodes.forEach((n, i) => { const [x, y] = api.nodeXY(i), c = GR[Math.round(x / W * 63)], on = i === api.active, p = (Math.sin(s * 2.2 + i) + 1) / 2;
      ctx.globalAlpha = on ? .16 + .1 * p : .1; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, on ? 14 + 4 * p : 9, 0, 6.2832); ctx.fill();
      ctx.globalAlpha = 1; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, on ? 6 : 4.5, 0, 6.2832); ctx.fill();
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, on ? 4 : 3, 0, 6.2832); ctx.fill(); });
    ctx.globalAlpha = 1; if (vis && !RM) raf = requestAnimationFrame(draw); };
  const go = () => { if (!raf) raf = requestAnimationFrame(draw); };
  new IntersectionObserver(e => { vis = e[0].isIntersecting; go(); }).observe(cv);
  addEventListener('resize', go); api.redraw = go; return api;
};

/* Hero dot field (14 Dec, chosen on Client Success, also Insights and FAQ): the field covers the first screen
   and fades out under the text on the left, so the heading always sits on clean white. No cards on top. */
document.querySelectorAll('.dmy-field').forEach(el => {
  const cv = el.querySelector('canvas'); if (!cv) return;
  const x0 = +(el.dataset.from || .38), w = +(el.dataset.width || .22);   // where the fade starts and how long it takes (share of the field width)
  // keep the dots off the hero's bottom line (and the menu line): fade out over the last ~28px top and bottom
  const H = () => cv.clientHeight || 1, edge = y => Math.min(1, Math.max(0, (y * H() - 6) / 22), Math.max(0, ((1 - y) * H() - 6) / 22));
  DMYDotField(cv, { host: el.closest('header') || el, fade: (x, y) => Math.min(1, Math.max(0, (x - x0) / w)) * edge(y) });
});
