/* v2 FAQ + Insights (14 Dec). FAQ: live search (count, highlight, opens matches; "/" or Ctrl/⌘K focuses it),
   topic index with scroll spy. Insights: topic filter with the standard switcher. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- FAQ ---------- */
  const input = $('#utSearch');
  if (input) {
    const secs = $$('.ut-fsec'), links = $$('.ut-topic'), items = $$('.ut-q');
    items.forEach(d => { d.dataset.q = d.querySelector('.t-h4').textContent; d.dataset.a = d.querySelector('p').textContent; });
    addEventListener('keydown', e => { const t = (document.activeElement || {}).tagName;
      if ((e.key === '/' && t !== 'INPUT' && t !== 'TEXTAREA') || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); input.focus(); } });
    const hl = (txt, term) => { const t = esc(txt); if (!term) return t; return t.replace(new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark class="ut-hl">$1</mark>'); };
    input.addEventListener('input', () => {
      const term = input.value.trim(), lt = term.toLowerCase(); let n = 0;
      secs.forEach((s, ci) => { let vis = 0;
        $$('.ut-q', s).forEach(d => { const ok = !lt || (d.dataset.q + ' ' + d.dataset.a).toLowerCase().includes(lt);
          d.hidden = !ok; if (ok) vis++;
          d.querySelector('.t-h4').innerHTML = hl(d.dataset.q, term); d.querySelector('p').innerHTML = hl(d.dataset.a, term);
          if (lt && ok && !d.dataset.q.toLowerCase().includes(lt)) d.open = true; if (!lt) d.open = false; });
        s.hidden = !vis; n += vis; const l = links[ci]; l.classList.toggle('is-dim', !vis); const cc = l.querySelector('.ut-topic-c'); if (cc) cc.textContent = lt ? vis : $$('.ut-q', s).length; });
      $('.ut-empty').hidden = n > 0; $('#utCount').textContent = lt ? n + (n === 1 ? ' result' : ' results') : ''; const tt = $('#utTotal'); if (tt) tt.textContent = lt ? n : items.length; spy();
    });
    links.forEach(a => a.addEventListener('click', e => { e.preventDefault(); const s = $('#t-' + a.dataset.c); if (s && !s.hidden) scrollTo({ top: s.getBoundingClientRect().top + scrollY - 120, behavior: RM ? 'auto' : 'smooth' }); }));
    function spy() { let act = secs.find(s => !s.hidden);
      secs.forEach(s => { if (!s.hidden && s.getBoundingClientRect().top < innerHeight * .35) act = s; });
      links.forEach(a => a.classList.toggle('is-active', !!act && a.dataset.c === act.dataset.c)); }
    addEventListener('scroll', spy, { passive: true }); spy();
  }

  /* ---------- Insights filter ---------- */
  const f = $('.ut-filter');
  if (f) {
    const cards = $$('.ut-item');
    /* 15 Dec: topic chips are real links to the category pages (crawlable); on the hub they filter in place,
       and in a topic only one row shows, then "View all" leads to that topic's own page */
    if (!f.dataset.page) f.addEventListener('click', e => { const b = e.target.closest('button, a'); if (!b) return; e.preventDefault(); const k = b.dataset.f;
      f.querySelectorAll('button, a').forEach(x => { x.classList.toggle('is-on', x === b); x.toggleAttribute('aria-current', x === b); });
      window.utCat = k === 'all' ? null : { k, href: b.getAttribute('href'), name: b.textContent };
      cards.forEach(c => { c.dataset.out = (k === 'all' || c.dataset.cat === k) ? '' : '1'; }); window.utPage && window.utPage('reset'); });
  }
})();

/* ---------- Insights sort dropdown (newest / oldest / quick reads) ---------- */
(() => {
  const w = document.querySelector('[data-sort]'), grid = document.querySelector('.ut-grid'); if (!w || !grid) return;
  const btn = w.querySelector('.ut-sort-btn'), menu = w.querySelector('.ut-sort-menu'), val = w.querySelector('.ut-sort-v'), opts = [...menu.children];
  const RMq = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const open = on => { menu.hidden = !on; btn.setAttribute('aria-expanded', on); if (on) (menu.querySelector('[aria-selected="true"]') || opts[0]).focus(); };
  const pick = o => {
    opts.forEach(x => x === o ? x.setAttribute('aria-selected', 'true') : x.removeAttribute('aria-selected'));
    val.textContent = o.textContent; open(false); btn.focus();
    const k = o.dataset.s, items = [...grid.children];
    const by = { new: (a, b) => b.dataset.date.localeCompare(a.dataset.date), old: (a, b) => a.dataset.date.localeCompare(b.dataset.date), quick: (a, b) => (+a.dataset.min - +b.dataset.min) || b.dataset.date.localeCompare(a.dataset.date) }[k];
    items.sort(by).forEach(el => grid.appendChild(el)); window.utPage && window.utPage('all');
  };
  btn.addEventListener('click', () => open(menu.hidden));
  opts.forEach(o => o.addEventListener('click', () => pick(o)));
  menu.addEventListener('keydown', e => { const i = opts.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); opts[(i + 1) % opts.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); opts[(i - 1 + opts.length) % opts.length].focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i > -1) pick(opts[i]); }
    else if (e.key === 'Escape' || e.key === 'Tab') { open(false); if (e.key === 'Escape') btn.focus(); } });
  document.addEventListener('click', e => { if (!w.contains(e.target)) open(false); });
})();

/* ---------- Insights paging: 9 cards at a time, "Load more insights" shows the next 9 (works with filter and sort) ---------- */
(() => {
  const grid = document.querySelector('.ut-grid'), more = document.querySelector('.ut-more'); if (!grid || !more) return;
  const STEP = 9, RMq = matchMedia('(prefers-reduced-motion: reduce)').matches, btn = more.querySelector('button'), left = more.querySelector('.ut-more-n');
  let limit = STEP;
  const show = (el, i) => { if (!RMq) el.animate([{ opacity: 0, transform: 'translateY(.75rem)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: 40 * (i % 9), easing: 'cubic-bezier(.22,.8,.24,1)', fill: 'backwards' }); };
  const link = more.querySelector('.ut-more-link');
  window.utPage = mode => {
    const cat = window.utCat, step = cat && link ? 3 : STEP;
    if (mode === 'reset') limit = step;
    const pool = [...grid.children].filter(el => !el.dataset.out); let n = 0;
    [...grid.children].forEach(el => { const was = !el.hidden; const on = !el.dataset.out && pool.indexOf(el) < limit; el.hidden = !on;
      if (on && mode !== 'init' && (mode !== 'more' || !was)) show(el, n++); });
    const rest = Math.max(0, pool.length - limit); if (left) left.textContent = rest;
    if (cat && link) { btn.hidden = true; link.hidden = false; link.href = cat.href; link.setAttribute('aria-label', `View all ${cat.name} insights`); more.hidden = false; }
    else { btn.hidden = false; if (link) link.hidden = true; more.hidden = !rest; }
  };
  btn.addEventListener('click', () => { const before = [...grid.children].filter(el => !el.hidden).length; limit += STEP; window.utPage('more');
    const first = [...grid.children].filter(el => !el.hidden)[before]; if (first) first.querySelector('a')?.focus({ preventScroll: true }); });
  window.utPage('init');
})();

/* ---------- Article: table of contents with scroll spy + reading progress, copy-link / share ---------- */
(() => {
  const art = document.querySelector('#articleBody'), toc = document.querySelector('#utToc'); if (!art || !toc) return;
  const hs = [...art.querySelectorAll('h2[id]')];
  toc.innerHTML = hs.map((h, i) => `<li><a href="#${h.id}" class="ut-topic" data-c="${h.id}"><span class="ut-topic-t">${h.dataset.toc || h.textContent}</span></a></li>`).join('');
  const links = [...toc.querySelectorAll('a')], bar = document.querySelector('.ut-toc-bar i'), pct = document.querySelector('.ut-toc-pct');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  links.forEach(a => a.addEventListener('click', e => { e.preventDefault(); const h = document.getElementById(a.dataset.c); scrollTo({ top: h.getBoundingClientRect().top + scrollY - 110, behavior: RM ? 'auto' : 'smooth' }); }));
  const tick = () => { let act = hs[0]; hs.forEach(h => { if (h.getBoundingClientRect().top < innerHeight * .3) act = h; });
    links.forEach(a => a.classList.toggle('is-active', a.dataset.c === act.id));
    const r = art.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .3 - r.top) / Math.max(1, r.height - innerHeight * .4)));
    if (bar) bar.style.transform = `scaleX(${p})`; if (pct) pct.textContent = Math.round(p * 100) + '%'; };
  addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); tick();
  const cp = document.querySelector('[data-copy-link]');
  if (cp) cp.addEventListener('click', () => { try { navigator.clipboard.writeText(location.href); } catch (e) {} cp.classList.add('is-copied'); setTimeout(() => cp.classList.remove('is-copied'), 1600); });
  const u = encodeURIComponent(location.href), t = encodeURIComponent(document.title);
  const S = { linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, x: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}` };
  document.querySelectorAll('[data-share]').forEach(a => { a.href = S[a.dataset.share]; a.target = '_blank'; a.rel = 'noopener'; });
})();

/* Topic lists (FAQ topics, article contents): the selected item is marked on the left page guide (as section tags are),
   by a 2px brand-gradient bar that slides to it. No extra rail line. */
(() => {
  const lists = [...document.querySelectorAll('.ut-topics, .ut-toc ol')]; if (!lists.length) return;
  lists.forEach(list => {
    const ind = document.createElement('i');
    ind.className = 'ut-rail-ind'; ind.setAttribute('aria-hidden', 'true');
    list.append(ind);
    const place = () => {
      const items = [...list.querySelectorAll('.ut-topic')]; if (!items.length) return;
      const top = el => el.getBoundingClientRect().top - list.getBoundingClientRect().top;
      const f = items[0];
      const a = list.querySelector('.ut-topic.is-active') || f;
      ind.style.transform = `translateY(${top(a)}px)`; ind.style.height = a.offsetHeight + 'px';
    };
    new MutationObserver(place).observe(list, { subtree: true, attributes: true, attributeFilter: ['class'] });
    addEventListener('resize', place); if (document.fonts) document.fonts.ready.then(place); place();
  });
})();

/* Reading progress under the menu (article body only — removed from FAQ 15 Dec): a brand-gradient line along the nav's bottom edge,
   guide to guide, filling as you scroll through the content */
(() => {
  const nav = document.querySelector('#nav'), target = document.querySelector('#articleBody'); if (!nav || !target) return;   // 15 Dec: articles only, not FAQ
  const bar = document.createElement('div'); bar.className = 'ut-read'; bar.setAttribute('aria-hidden', 'true'); bar.innerHTML = '<i></i>'; nav.appendChild(bar);
  const fill = bar.firstChild;
  const tick = () => { const r = target.getBoundingClientRect(), navB = nav.getBoundingClientRect().bottom, view = innerHeight - navB;
    const p = Math.min(1, Math.max(0, (navB - r.top) / Math.max(1, r.height - view)));
    fill.style.transform = `scaleX(${p})`; bar.classList.toggle('is-on', r.top < navB && r.bottom > navB); };
  addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); tick();
})();

/* Switcher (.dmy-switch): the selected chip slides to the clicked item */
document.querySelectorAll('.dmy-switch').forEach(sw => {
  const ind = document.createElement('i'); ind.className = 'dmy-switch-ind'; ind.setAttribute('aria-hidden', 'true');
  sw.prepend(ind); sw.classList.add('has-ind');
  const place = () => { const b = sw.querySelector('button.is-on, a.is-on'); if (!b || !b.offsetWidth) return;
    ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`; };
  new MutationObserver(place).observe(sw, { subtree: true, attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', place); if (document.fonts) document.fonts.ready.then(place);
  place(); requestAnimationFrame(() => requestAnimationFrame(() => sw.classList.add('is-ready')));
});

/* ---------- Insights topics on mobile (≤991px, 15 Dec comment): the topic chips become a dropdown on the left,
   the same component as the sort on its right. It drives the chips, so filtering / topic pages work as before. ---------- */
(() => {
  const f = document.querySelector('.ut-filter'); if (!f) return;
  const chips = [...f.querySelectorAll('a, button')]; if (!chips.length) return;
  const CHEV = '<svg viewBox="0 0 10 10" aria-hidden="true" class="ut-sort-chev"><path d="M2 3.75 5 6.75 8 3.75" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const TICK = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const on = () => f.querySelector('.is-on') || chips[0];
  const dd = document.createElement('div');
  dd.className = 'ut-sort ut-topicdd';
  dd.innerHTML = `<button type="button" class="ut-sort-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="Filter by topic"><span class="ut-sort-v">${on().textContent}</span>${CHEV}</button>` +
    `<ul class="ut-sort-menu" role="listbox" aria-label="Filter by topic" hidden>${chips.map(c => `<li role="option" data-f="${c.dataset.f}" tabindex="-1"${c === on() ? ' aria-selected="true"' : ''}>${c.textContent}${TICK}</li>`).join('')}</ul>`;
  f.after(dd);
  const btn = dd.querySelector('.ut-sort-btn'), menu = dd.querySelector('.ut-sort-menu'), val = dd.querySelector('.ut-sort-v'), opts = [...menu.children];
  const sortW = document.querySelector('[data-sort]');
  const open = o => { menu.hidden = !o; btn.setAttribute('aria-expanded', o); if (o) (menu.querySelector('[aria-selected="true"]') || opts[0]).focus(); };
  const sync = () => { const c = on(); opts.forEach(o => o.dataset.f === c.dataset.f ? o.setAttribute('aria-selected', 'true') : o.removeAttribute('aria-selected')); val.textContent = c.textContent; };
  const pick = o => { const c = chips.find(x => x.dataset.f === o.dataset.f); open(false); btn.focus(); if (c) c.click(); requestAnimationFrame(sync); };
  btn.addEventListener('click', () => { if (sortW) { const sm = sortW.querySelector('.ut-sort-menu'); if (sm && !sm.hidden) sortW.querySelector('.ut-sort-btn').click(); } open(menu.hidden); });
  if (sortW) sortW.querySelector('.ut-sort-btn').addEventListener('click', () => open(false));
  opts.forEach(o => o.addEventListener('click', () => pick(o)));
  menu.addEventListener('keydown', e => { const i = opts.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); opts[(i + 1) % opts.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); opts[(i - 1 + opts.length) % opts.length].focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i > -1) pick(opts[i]); }
    else if (e.key === 'Escape' || e.key === 'Tab') { open(false); if (e.key === 'Escape') btn.focus(); } });
  document.addEventListener('click', e => { if (!dd.contains(e.target)) open(false); });
  f.addEventListener('click', () => requestAnimationFrame(sync));
})();
