/* Client Success: industry switcher + service dropdown filter together (works with util.js paging), empty state. */
(() => {
  const sec = document.querySelector('.cs2-list'); if (!sec) return;
  const sw = sec.querySelector('.cs2-filter'), dd = sec.querySelector('[data-svcf]'), empty = sec.querySelector('.cs2-empty');
  const cards = [...sec.querySelectorAll('.cs2-item')], grid = sec.querySelector('.ut-grid');
  let ind = 'all', svc = 'all';
  const apply = () => {
    let n = 0;
    cards.forEach(c => { const on = (ind === 'all' || c.dataset.cat === ind) && (svc === 'all' || c.dataset.svc.split(' ').includes(svc)); c.dataset.out = on ? '' : '1'; if (on) n++; if (!window.utPage) c.hidden = !on; });
    window.utPage && window.utPage('reset');
    empty.hidden = !!n; grid.hidden = !n;
  };
  sw.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ind = b.dataset.f;
    sw.querySelectorAll('button').forEach(x => x.classList.toggle('is-on', x === b)); apply(); });
  // dropdown (same component as the Insights sort)
  const btn = dd.querySelector('.ut-sort-btn'), menu = dd.querySelector('.ut-sort-menu'), val = dd.querySelector('.ut-sort-v'), opts = [...menu.children];
  const open = on => { menu.hidden = !on; btn.setAttribute('aria-expanded', on); if (on) (menu.querySelector('[aria-selected="true"]') || opts[0]).focus(); };
  const pick = (o, focus = true) => { opts.forEach(x => x === o ? x.setAttribute('aria-selected', 'true') : x.removeAttribute('aria-selected'));
    val.textContent = o.textContent; svc = o.dataset.s; open(false); if (focus) btn.focus(); apply(); };
  btn.addEventListener('click', () => open(menu.hidden));
  opts.forEach(o => o.addEventListener('click', () => pick(o)));
  menu.addEventListener('keydown', e => { const i = opts.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); opts[(i + 1) % opts.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); opts[(i - 1 + opts.length) % opts.length].focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i > -1) pick(opts[i]); }
    else if (e.key === 'Escape' || e.key === 'Tab') { open(false); if (e.key === 'Escape') btn.focus(); } });
  document.addEventListener('click', e => { if (!dd.contains(e.target)) open(false); });
  sec.querySelector('.cs2-reset').addEventListener('click', () => { sw.querySelector('[data-f="all"]').click(); pick(opts[0], false); });

  /* 15 Dec (comment): ≤991px the industry switcher does not fit, so it becomes a dropdown on the left
     (same ut-sort component as "All services", which stays on the right). It drives the same switcher buttons. */
  const CHEV = '<svg viewBox="0 0 10 10" aria-hidden="true" class="ut-sort-chev"><path d="M2 3.75 5 6.75 8 3.75" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const TICK = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const sbs = [...sw.querySelectorAll('button')];
  const idd = document.createElement('div');
  idd.className = 'ut-sort cs2-indf';
  idd.innerHTML = `<button type="button" class="ut-sort-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="Filter by industry"><span class="ut-sort-v">${sbs[0].textContent}</span>${CHEV}</button>` +
    `<ul class="ut-sort-menu" role="listbox" aria-label="Filter by industry" hidden>${sbs.map((b, i) => `<li role="option" data-f="${b.dataset.f}" tabindex="-1"${i ? '' : ' aria-selected="true"'}>${b.textContent}${TICK}</li>`).join('')}</ul>`;
  sw.after(idd);
  const ib = idd.querySelector('.ut-sort-btn'), im = idd.querySelector('.ut-sort-menu'), iv = idd.querySelector('.ut-sort-v'), io = [...im.children];
  const iopen = on => { im.hidden = !on; ib.setAttribute('aria-expanded', on); if (on) (im.querySelector('[aria-selected="true"]') || io[0]).focus(); };
  const isync = () => { const on = sw.querySelector('.is-on') || sbs[0]; io.forEach(o => o.dataset.f === on.dataset.f ? o.setAttribute('aria-selected', 'true') : o.removeAttribute('aria-selected')); iv.textContent = on.textContent; };
  const ipick = (o, focus = true) => { const b = sw.querySelector(`[data-f="${o.dataset.f}"]`); if (b) b.click(); iopen(false); if (focus) ib.focus(); };
  sw.addEventListener('click', () => requestAnimationFrame(isync));
  ib.addEventListener('click', () => { open(false); iopen(im.hidden); });
  btn.addEventListener('click', () => iopen(false));
  io.forEach(o => o.addEventListener('click', () => ipick(o)));
  im.addEventListener('keydown', e => { const i = io.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); io[(i + 1) % io.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); io[(i - 1 + io.length) % io.length].focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i > -1) ipick(io[i]); }
    else if (e.key === 'Escape' || e.key === 'Tab') { iopen(false); if (e.key === 'Escape') ib.focus(); } });
  document.addEventListener('click', e => { if (!idd.contains(e.target)) iopen(false); });
})();

/* Where we deliver: industry cells filter the stories; dot map + region list (hover / focus / auto cycle) */
(() => {
  document.querySelectorAll('.cs2-ind[data-goto]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); const b = document.querySelector(`.cs2-filter [data-f="${a.dataset.goto}"]`); if (b) b.click();
    const t = document.getElementById('stories'); scrollTo({ top: t.getBoundingClientRect().top + scrollY - 90, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));
  const path = document.querySelector('.cs2-map-dots'); if (path && window.DMY_WORLD_DOTS) path.setAttribute('d', window.DMY_WORLD_DOTS);
  const rows = [...document.querySelectorAll('.cs2-reg')], pins = [...document.querySelectorAll('.cs2-pin')]; if (!rows.length) return;
  let i = 0, t = 0, user = false;
  const set = k => { rows.forEach(r => r.classList.toggle('is-on', r.dataset.r === k)); pins.forEach(p => p.classList.toggle('is-on', p.dataset.r === k)); };
  const cycle = () => { clearTimeout(t); if (user || matchMedia('(prefers-reduced-motion: reduce)').matches) return; t = setTimeout(() => { i = (i + 1) % rows.length; set(rows[i].dataset.r); cycle(); }, 3000); };
  rows.forEach((r, k) => { const on = () => { user = true; clearTimeout(t); i = k; set(r.dataset.r); }; r.addEventListener('mouseenter', on); r.addEventListener('focus', on); });
  pins.forEach(p => p.addEventListener('mouseenter', () => { user = true; clearTimeout(t); set(p.dataset.r); }));
  set(rows[0].dataset.r); cycle();
})();

/* hero dot field ends exactly where the trust stats begin */
(function(){var h=document.querySelector('.cs2-hero'),t=h&&h.querySelector('.cs2-htrust');if(!t)return;
function f(){h.style.setProperty('--cs2-trust-h',t.offsetHeight+'px')}f();addEventListener('resize',f);
if(window.ResizeObserver)new ResizeObserver(f).observe(t)})();
