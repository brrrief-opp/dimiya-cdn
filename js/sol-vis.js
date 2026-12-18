/* Homepage "Enterprise Solutions" visual (option B · Product preview on the D · dot field): one UI card per solution.
   The active solution follows the list on the left (its highlighted row). */
(() => {
  'use strict';
  const box = document.querySelector('.solutions-diagram'); if (!box) return;
  const list = document.querySelector('#solList');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const S = [
    { k: 'n1', name: 'Salesforce CRM', short: 'Salesforce', c: '#FF7A3D', p: '#FFF1E6,#FFC9A3,#FF9A2E,#FF7448,#F44B86' },
    { k: 'n2', name: 'Dynamics 365 CRM', short: 'D365 CRM', c: '#F44B86', p: '#FFE8F1,#FFB3CF,#F44B86,#D945B5,#A050E6' },
    { k: 'n3', name: 'Dynamics 365 ERP', short: 'D365 ERP', c: '#8463F5', p: '#EEE9FF,#C3B2FF,#8463F5,#5B7CFF,#2F98FF' },
    { k: 'n4', name: 'Power BI & Analytics', short: 'Power BI', c: '#2F98FF', p: '#E6F3FF,#9FD0FF,#2F98FF,#1FA9E0,#5B7CFF' },
    { k: 'n5', name: 'Digital Platforms', short: 'Digital', c: '#1FA9E0', p: '#E3F7FB,#9EE3F0,#1FA9E0,#2F98FF,#8463F5' }
  ];
  const CHK = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- product previews (illustrative mock UI) ---------- */
  const bars = a => a.map(h => `<i style="height:${h}%"></i>`).join('');
  const MOCK = {
    n1: `<div class="sv-ui"><div class="sv-ui-h"><b>Pipeline</b><span class="t-caption">This quarter</span></div>
      <div class="sv-kan">${[['Qualify', ['Northwind', 'Fabrikam']], ['Proposal', ['Contoso', 'Litware']], ['Won', ['Adatum']]].map(([h, d], i) => `<div><span class="t-caption">${h}</span>${d.map(x => `<em class="${i === 2 ? 'is-won' : ''}">${x}</em>`).join('')}</div>`).join('')}</div></div>
      <div class="sv-chip"><span class="sv-chk">${CHK}</span><span><b class="t-caption">Sales Cloud</b>Opportunity won</span></div>`,
    n2: `<div class="sv-ui"><div class="sv-ui-h"><b>Northwind Ltd</b><span class="t-caption">Customer</span></div>
      <ul class="sv-tl">${[['Email', 'Renewal terms sent'], ['Case', 'Billing question resolved'], ['Meeting', 'Quarterly review booked'], ['Order', 'Licences added']].map(([a, b]) => `<li><span class="t-caption">${a}</span>${b}</li>`).join('')}</ul></div>
      <div class="sv-chip"><span class="sv-chk">${CHK}</span><span><b class="t-caption">One view</b>Sales and service in sync</span></div>`,
    n3: `<div class="sv-ui"><div class="sv-ui-h"><b>Operations</b><span class="t-caption">Today</span></div>
      <div class="sv-rows">${[['Orders', '1,284', 72], ['Inventory', '96%', 96], ['Invoices', '342', 54], ['Cost per order', '−12%', 38]].map(([a, b, w]) => `<div><span>${a}</span><i><u style="width:${w}%"></u></i><b>${b}</b></div>`).join('')}</div></div>
      <div class="sv-chip"><span class="sv-chk">${CHK}</span><span><b class="t-caption">Finance</b>Month closed</span></div>`,
    n4: `<div class="sv-ui"><div class="sv-ui-h"><b>Sales performance</b><span class="t-caption">Report</span></div>
      <div class="sv-kpi"><div><span class="t-caption">Revenue</span><b>£2.4m</b></div><div><span class="t-caption">Margin</span><b>31%</b></div></div>
      <div class="sv-bars">${bars([38, 52, 46, 64, 58, 72, 80, 76, 90])}</div></div>
      <div class="sv-chip"><span class="sv-chk">${CHK}</span><span><b class="t-caption">Power BI</b>Report refreshed</span></div>`,
    n5: `<div class="sv-ui sv-web"><div class="sv-web-bar"><i></i><i></i><i></i><span>portal.yourcompany.com</span></div>
      <div class="sv-web-hero"><b>Welcome back, Anna</b><span>3 open requests</span></div>
      <div class="sv-web-grid"><i></i><i></i><i></i></div></div>
      <div class="sv-chip"><span class="sv-chk">${CHK}</span><span><b class="t-caption">Customer portal</b>Live</span></div>`
  };
  const prev = `<div class="sv sv-prev">${S.map(s => `<div class="sv-p" data-k="${s.k}" style="--c:${s.c}"><i class="sv-bg"></i>${MOCK[s.k]}</div>`).join('')}</div>`;

  box.insertAdjacentHTML('beforeend', prev);

  box.dataset.v = 'b'; box.dataset.bg = 'dots';
  const dotsCv = document.createElement('canvas'); dotsCv.className = 'sv-dots'; dotsCv.setAttribute('aria-hidden', 'true'); box.insertBefore(dotsCv, box.firstChild);
  /* the event chip becomes the card's footer */
  box.querySelectorAll('.sv-p').forEach(p => { const ui = p.querySelector('.sv-ui'), ch = p.querySelector('.sv-chip'); if (ui && ch) { ch.className = 'sv-foot'; ui.appendChild(ch); } });

  /* dot field: same engine as the engagement models (brand-gradient wave drifting, dots step aside from the pointer) */
  const dctx = dotsCv.getContext('2d'); let draf = 0, dvis = false, P = null, pts = [], DW = 0, DH = 0;
  const STOPS = ['#FF9A2E', '#F44B86', '#D945B5', '#8463F5', '#2F98FF'].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
  const GR = [...Array(64)].map((_, i) => { const t = i / 63 * 4, j = Math.min(3, Math.floor(t)), f = t - j, a = STOPS[j], b = STOPS[j + 1]; return `rgb(${a.map((v, n) => Math.round(v + (b[n] - v) * f)).join(',')})`; });
  const build = () => { const w = dotsCv.clientWidth, h = dotsCv.clientHeight, d = Math.min(2, devicePixelRatio || 1); DW = w; DH = h; dotsCv.width = Math.round(w * d); dotsCv.height = Math.round(h * d); dctx.setTransform(d, 0, 0, d, 0, 0);
    pts = []; for (let y = 8; y < h; y += 16) for (let x = 8; x < w; x += 16) pts.push({ bx: x, by: y, ox: 0, oy: 0, vx: 0, vy: 0 }); };
  box.addEventListener('pointermove', e => { const b = dotsCv.getBoundingClientRect(); P = [e.clientX - b.left, e.clientY - b.top]; });
  box.addEventListener('pointerleave', () => { P = null; });
  const ddraw = t => { draf = 0; if (dotsCv.clientWidth !== DW || dotsCv.clientHeight !== DH) build(); dctx.clearRect(0, 0, DW, DH); const s = t / 1000;
    for (const q of pts) { let fx = 0, fy = 0;
      if (P) { const dx = q.bx + q.ox - P[0], dy = q.by + q.oy - P[1], dd = Math.hypot(dx, dy), R = 110; if (dd < R && dd > .01) { const f = Math.pow(1 - dd / R, 2) * 3.2; fx += dx / dd * f; fy += dy / dd * f; } }
      q.vx = (q.vx + fx - q.ox * .08) * .82; q.vy = (q.vy + fy - q.oy * .08) * .82; q.ox += q.vx; q.oy += q.vy;
      const X = q.bx + q.ox, Y = q.by + q.oy, v = Math.sin(q.bx * .012 + s * .9) + Math.sin(q.by * .016 - s * .7) + Math.sin((q.bx + q.by) * .008 + s * .5), k = Math.max(0, (v + .6) / 3.6);
      if (k > .5) { const a = (k - .5) * 2; dctx.globalAlpha = .22 + .7 * a; dctx.fillStyle = GR[Math.min(63, Math.max(0, Math.round(q.bx / DW * 63)))]; dctx.beginPath(); dctx.arc(X, Y, 1 + 1.9 * a, 0, 6.2832); dctx.fill(); }
      else { dctx.globalAlpha = .14; dctx.fillStyle = '#04032D'; dctx.beginPath(); dctx.arc(X, Y, 1, 0, 6.2832); dctx.fill(); } }
    dctx.globalAlpha = 1; if (dvis && !RM) draf = requestAnimationFrame(ddraw); };
  const dots = () => { if (!draf) draf = requestAnimationFrame(ddraw); };
  new IntersectionObserver(e => { dvis = e[0].isIntersecting; dots(); }).observe(box);

  /* list fixes: every open description takes the same height (no jumps), and while rows open/close the pointer
     cannot re-trigger the row that slides under it */
  const rows = list ? [...list.querySelectorAll('.solutions-row')] : [];
  const measure = () => { let m = 0; rows.forEach(r => { const t = r.querySelector('.solutions-row-text'); if (t) m = Math.max(m, t.scrollHeight); }); if (m) list.style.setProperty('--sol-tx', m + 'px'); };
  measure(); addEventListener('resize', measure); if (document.fonts) document.fonts.ready.then(measure);
  let lockUntil = 0, lastXY = null;
  if (list) {
    list.addEventListener('pointermove', e => { lastXY = [e.clientX, e.clientY]; });
    list.addEventListener('pointerenter', e => { if (performance.now() < lockUntil && e.target !== list) e.stopPropagation(); }, true);
  }
  const onChange = () => { lockUntil = performance.now() + 620; setTimeout(() => {
    if (!lastXY) return; const el = document.elementFromPoint(lastXY[0], lastXY[1]), r = el && el.closest('.solutions-row');
    if (r && !r.classList.contains('is-highlighted') && list.matches(':hover')) r.dispatchEvent(new PointerEvent('pointerenter')); }, 640); };

  /* active solution = highlighted row on the left */
  const set = k => {
    box.querySelectorAll('[data-k]').forEach(el => el.classList.toggle('is-on', el.dataset.k === k));
  };
  let cur = '';
  const read = () => { const r = list && list.querySelector('.solutions-row.is-highlighted'); const k = r ? r.dataset.node : 'n1'; if (k !== cur) { if (cur) onChange(); cur = k; set(k); } };
  if (list) new MutationObserver(read).observe(list, { subtree: true, attributes: true, attributeFilter: ['class'] });
  read();
})();
