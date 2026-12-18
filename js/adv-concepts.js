/* Solution Advisor — three concepts to compare (14 Dec). One engine (js/adv-engine.js), three experiences:
   A · Focus        — one question per full screen, keyboard first, a live roadmap that builds as you answer.
   B · Conversation — a guided chat with a DIMIYA specialist; your answers stay in the thread and can be edited.
   C · Roadmap      — one long timeline: each answered step folds into a summary, the result is a Now / Next / Later plan.
   The floating switcher picks the concept (?c=a|b|c); "Current" shows the live advisor. */
(() => {
  'use strict';
  const X = window.DMY_ADV; if (!X) return;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const e = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const CHK = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ARROW = '<svg aria-hidden="true" viewBox="0 0 10 10" class="arrow-icon"><path d="M1 5h8" class="arrow-icon-line"></path><path d="M3 1.5 6.5 5 3 8.5" class="arrow-icon-head"></path></svg>';
  const MARK = '<svg viewBox="0 0 220 96" aria-hidden="true"><use href="#mark"></use></svg>';
  const fresh = () => ({ intent: null, needs: [], explore: null, follow: null, theme: null, ctx: {}, i: 0 });
  const steps = A => [...X.path(A), { id: 'result', stage: 'Roadmap' }];
  const answered = (A, s) => s.id === 'intent' ? !!A.intent : s.id === 'explore' ? !!A.explore : s.id === 'needs' ? A.needs.length > 0
    : s.id === 'follow' ? !!A.follow : s.id === 'context' ? X.CONTEXT.every(c => A.ctx[c.k]) : false;
  const isOn = (A, s, v, k) => s.id === 'intent' ? A.intent === v : s.id === 'explore' ? A.explore === v : s.id === 'needs' ? A.needs.includes(v) : s.id === 'follow' ? A.follow === v : A.ctx[k] === v;
  /* apply a pick; returns true when the step is complete and single-choice (auto-advance) */
  const pick = (A, s, v, k) => {
    if (s.id === 'intent') { if (A.intent !== v) Object.assign(A, { intent: v, needs: [], explore: null, follow: null, theme: null }); return true; }
    if (s.id === 'explore') { A.explore = v; return true; }
    if (s.id === 'needs') {
      if (v === 'unsure') A.needs = A.needs.includes('unsure') ? [] : ['unsure'];
      else { A.needs = A.needs.filter(x => x !== 'unsure'); if (A.needs.includes(v)) A.needs = A.needs.filter(x => x !== v); else if (A.needs.length < (s.max || 9)) A.needs.push(v); }
      A.follow = null; A.theme = X.themeOf(A)[0] || null; return false;
    }
    if (s.id === 'follow') { A.follow = v; A.theme = s.theme; return true; }
    if (s.id === 'context') { A.ctx[k] = v; return X.CONTEXT.every(c => A.ctx[c.k]); }
  };
  const label = (A, s) => {
    if (s.id === 'context') return X.CONTEXT.map(c => (c.o.find(o => o.v === A.ctx[c.k]) || {}).l).filter(Boolean).join(' · ');
    const vs = s.id === 'intent' ? [A.intent] : s.id === 'explore' ? [A.explore] : s.id === 'needs' ? A.needs : [A.follow];
    return vs.map(v => (s.o.find(o => o.v === v) || {}).l).filter(Boolean).join(' · ');
  };
  const live = A => { // top candidates while answering
    if (!A.intent) return [];
    const { sc } = X.score(A);
    const r = Object.entries(sc).filter(([id, v]) => X.C[id] && id !== 'discovery' && v > 0).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const max = Math.max(8, ...(r.map(x => x[1])));
    return r.map(([id, v]) => ({ id, name: X.C[id].name, type: X.C[id].type, p: Math.min(1, v / max) }));
  };
  const resultData = A => { const R = X.recommend(A); return { R, P: X.C[R.primary], comps: R.comps.map(id => X.C[id]), sum: X.understanding(A) }; };
  const anim = (el, kf, o) => { if (!RM && el && el.animate) el.animate(kf, Object.assign({ duration: 420, easing: 'cubic-bezier(.22,.8,.24,1)', fill: 'backwards' }, o)); };

  /* ================= A · Focus ================= */
  function focus(root) {
    let A = fresh();
    const el = root.querySelector('[data-a-stage]'), side = root.querySelector('[data-a-live]'), bar = root.querySelector('.advA-bar i'), cnt = root.querySelector('[data-a-count]'), nav = root.querySelector('[data-a-stages]');
    const render = (dir = 1) => {
      const S = steps(A), s = S[Math.min(A.i, S.length - 1)], total = S.length - 1;
      bar.style.transform = `scaleX(${Math.min(1, A.i / total)})`;
      cnt.textContent = s.id === 'result' ? 'Done' : !A.intent ? 'Step 01' : `${String(A.i + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      nav.innerHTML = S.map((x, k) => `<li class="${k < A.i ? 'is-done' : k === A.i ? 'is-on' : ''}">${e(x.stage)}</li>`).join('');
      if (s.id === 'result') { el.innerHTML = resA(); side.innerHTML = ''; root.classList.add('is-result'); }
      else {
        root.classList.remove('is-result');
        const keys = 'ABCDEFGHIJ';
        const row = (o, k, i) => `<button type="button" class="advA-opt${isOn(A, s, o.v, k) ? ' is-on' : ''}" data-v="${o.v}"${k ? ` data-k="${k}"` : ''}><kbd>${keys[i]}</kbd><span class="advA-opt-t">${e(o.l)}${o.d ? `<small>${e(o.d)}</small>` : ''}${s.id === 'needs' && A.needs[0] === o.v && A.needs.length > 1 ? '<em class="t-caption">Main priority</em>' : ''}</span><i class="advA-ck">${CHK}</i></button>`;
        const body = s.groups ? s.groups.map(g => `<div class="advA-group"><span class="t-caption">${e(g.q)}</span><div class="advA-chips">${g.o.map(o => `<button type="button" class="advA-chip${A.ctx[g.k] === o.v ? ' is-on' : ''}" data-v="${o.v}" data-k="${g.k}">${e(o.l)}</button>`).join('')}</div></div>`).join('')
          : `<div class="advA-opts${s.o.length > 6 ? ' is-two' : ''}">${s.o.map((o, i) => row(o, '', i)).join('')}</div>`;
        const multi = s.id === 'needs';
        el.innerHTML = `<div class="advA-q"><span class="t-caption advA-k">${e(s.stage)}</span><h2 class="t-h2">${e(s.q)}</h2><p class="t-body-l advA-help">${e(s.help || '')}</p></div>${body}
          <div class="advA-foot">${A.i ? '<button type="button" class="advA-back" data-back>Back</button>' : '<span></span>'}
          ${multi || s.groups ? `<span class="advA-enter t-caption">Press Enter ↵</span><button type="button" class="button button-primary" data-next ${answered(A, s) ? '' : 'disabled'}><div class="text-label">${s.groups ? 'See my roadmap' : 'Continue'}</div></button>` : '<span class="advA-enter t-caption">Press a letter to choose</span>'}</div>`;
        side.innerHTML = liveA();
      }
      anim(el, [{ opacity: 0, transform: `translateY(${dir * 24}px)` }, { opacity: 1, transform: 'none' }]);
    };
    const liveA = () => {
      const L = live(A);
      return `<div class="advA-live-h"><span class="t-caption">Your roadmap, live</span><span class="advA-pulse" aria-hidden="true"></span></div>
        ${L.length ? `<ol class="advA-cands">${L.map((c, i) => `<li><div class="advA-cand-t"><b>${e(c.name)}</b><span class="t-caption">${i ? 'Complementary' : 'Leading'} · ${e(c.type)}</span></div><div class="advA-meter"><i style="--p:${c.p.toFixed(3)}"></i></div></li>`).join('')}</ol>
        <p class="t-body-s advA-live-n">Updates with every answer. Nothing is final until the last step.</p>`
        : `<div class="advA-empty"><span class="advA-ghost"></span><span class="advA-ghost"></span><span class="advA-ghost"></span><p class="t-body-s">Answer the first question and your recommendations start to take shape here.</p></div>`}`;
    };
    const resA = () => {
      const { R, P, comps, sum } = resultData(A);
      return `<div class="advA-res"><span class="t-caption advA-k">Your recommended roadmap</span><h2 class="t-h2">${e(P.name)}</h2><p class="t-body-l advA-help">${e(sum)}</p>
        <div class="advA-res-grid"><article class="advA-main"><span class="t-caption">${R.thin ? 'Recommended first step' : 'Primary recommendation'} · ${e(P.type)}</span><p class="t-body-l">${e(P.line)}</p>
          <div class="advA-why"><span class="t-caption">Why</span><p class="t-body-m">${e(P.why)}</p></div>
          <ul class="advA-out">${P.out.map(o => `<li>${CHK}<span>${e(o)}</span></li>`).join('')}</ul>
          <div class="advA-first"><span class="t-caption">First step</span><b>${e(P.first[0])}</b><p class="t-body-s">${e(P.first[1])}</p></div>
          <div class="advA-acts"><a href="contact.html" class="button button-primary"><div class="text-label">Book a free consultation</div></a><a href="${P.url}" class="button button-text"><div class="text-label">Explore ${e(P.name)}</div>${ARROW}</a></div></article>
        <div class="advA-comps">${comps.length ? '<span class="t-caption">Works well with</span>' : ''}${comps.map(c => `<a class="advA-comp" href="${c.url}"><span class="t-caption">${e(c.type)}</span><b>${e(c.name)}</b><p class="t-body-s">${e(c.line)}</p></a>`).join('')}
          <button type="button" class="advA-back" data-restart>Start again</button></div></div></div>`;
    };
    const next = () => { const S = steps(A); if (answered(A, S[A.i])) { A.i++; render(1); } };
    root.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b || !root.contains(b)) return;
      if (b.matches('[data-back]')) { A.i = Math.max(0, A.i - 1); render(-1); return; }
      if (b.matches('[data-restart]')) { A = fresh(); render(-1); return; }
      if (b.matches('[data-next]')) { next(); return; }
      if (b.dataset.v) { const s = steps(A)[A.i], auto = pick(A, s, b.dataset.v, b.dataset.k); if (auto && !s.groups) { render(0); setTimeout(next, 220); } else if (auto && s.groups) { render(0); setTimeout(next, 260); } else render(0); }
    });
    root.addEventListener('keydown', ev => {
      if (ev.target.closest('input,textarea')) return;
      const s = steps(A)[A.i]; if (!s || s.id === 'result') return;
      if (ev.key === 'Enter') { ev.preventDefault(); next(); return; }
      const i = 'abcdefghij'.indexOf(ev.key.toLowerCase());
      if (i > -1 && s.o && s.o[i]) { ev.preventDefault(); root.querySelectorAll('.advA-opt')[i].click(); }
    });
    render(0);
  }

  /* ================= B · Conversation ================= */
  function convo(root) {
    let A = fresh(); const th = root.querySelector('[data-b-thread]'), rail = root.querySelector('[data-b-rail]');
    const bot = html => `<div class="advB-msg is-bot"><span class="advB-av">${MARK}</span><div class="advB-bub">${html}</div></div>`;
    const me = (txt, k) => `<div class="advB-msg is-me"><div class="advB-bub">${e(txt)}</div><button type="button" class="advB-edit t-caption" data-edit="${k}">Change</button></div>`;
    const draw = (typing) => {
      const S = steps(A); let out = bot('<p class="t-body-l">Hi, I’m here to point you to the right place. A few quick questions, about a minute, and you’ll get a recommendation with the reasons behind it.</p>');
      for (let k = 0; k < A.i && k < S.length; k++) { const s = S[k]; out += bot(`<p class="t-body-l">${e(s.q)}</p>`) + me(label(A, s), k); }
      const s = S[A.i];
      if (typing) out += `<div class="advB-msg is-bot"><span class="advB-av">${MARK}</span><div class="advB-bub advB-typing"><i></i><i></i><i></i></div></div>`;
      else if (s.id === 'result') out += resB();
      else {
        const chips = s.groups ? s.groups.map(g => `<div class="advB-grp"><span class="t-caption">${e(g.q)}</span><div class="advB-chips">${g.o.map(o => `<button type="button" class="advB-chip${A.ctx[g.k] === o.v ? ' is-on' : ''}" data-v="${o.v}" data-k="${g.k}"><span class="advB-ck">${CHK}</span>${e(o.l)}</button>`).join('')}</div></div>`).join('')
          : `<div class="advB-chips">${s.o.map(o => `<button type="button" class="advB-chip${isOn(A, s, o.v) ? ' is-on' : ''}" data-v="${o.v}"><span class="advB-ck">${CHK}</span>${e(o.l)}</button>`).join('')}</div>`;
        out += bot(`<p class="t-body-l">${e(s.q)}</p><p class="t-body-s advB-help">${e(s.help || '')}</p>`) + `<div class="advB-ans">${chips}${s.id === 'needs' || s.groups ? `<button type="button" class="button button-primary button-small advB-send" data-next ${answered(A, s) ? '' : 'disabled'}><div class="text-label">${s.groups ? 'Show my recommendation' : 'Send'}</div></button>` : ''}</div>`;
      }
      th.innerHTML = out;
      rail.innerHTML = S.map((x, k) => `<li class="${k < A.i ? 'is-done' : k === A.i ? 'is-on' : ''}"><i></i><span>${e(x.stage)}</span></li>`).join('');
      const last = th.lastElementChild; anim(last, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }]);
      const box = th.closest('.advB-scroll'); box.scrollTo({ top: box.scrollHeight, behavior: RM ? 'auto' : 'smooth' });
    };
    const resB = () => {
      const { R, P, comps, sum } = resultData(A);
      return bot(`<p class="t-body-l">${e(sum)} Here’s what I’d recommend.</p>`) +
        `<div class="advB-msg is-bot is-card"><span class="advB-av">${MARK}</span><article class="advB-card"><span class="t-caption">${R.thin ? 'Recommended first step' : 'Primary recommendation'} · ${e(P.type)}</span><h3 class="t-h3">${e(P.name)}</h3><p class="t-body-m">${e(P.why)}</p>
        <ul class="advA-out">${P.out.map(o => `<li>${CHK}<span>${e(o)}</span></li>`).join('')}</ul>
        <div class="advB-first"><span class="t-caption">First step</span><b>${e(P.first[0])}</b></div>
        <div class="advA-acts"><a href="contact.html" class="button button-primary button-small"><div class="text-label">Book a free consultation</div></a><a href="${P.url}" class="button button-text"><div class="text-label">Learn more</div>${ARROW}</a></div></article></div>` +
        (comps.length ? bot(`<p class="t-body-m">It also works well with ${comps.map(c => `<a href="${c.url}">${e(c.name)}</a>`).join(' and ')}.</p>`) : '') +
        `<div class="advB-ans"><div class="advB-chips"><button type="button" class="advB-chip" data-restart>Start again</button><a class="advB-chip" href="contact.html">Talk to a specialist</a></div></div>`;
    };
    const advance = () => { A.i++; draw(true); setTimeout(() => draw(false), RM ? 0 : 650); };
    root.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b || !root.contains(b)) return;
      if (b.matches('[data-edit]')) { A.i = +b.dataset.edit; draw(false); return; }
      if (b.matches('[data-restart]')) { A = fresh(); draw(false); return; }
      if (b.matches('[data-next]')) { if (answered(A, steps(A)[A.i])) advance(); return; }
      if (b.dataset.v) { const s = steps(A)[A.i], auto = pick(A, s, b.dataset.v, b.dataset.k); draw(false); if (auto) setTimeout(advance, 200); }
    });
    draw(false);
  }

  /* ================= C · Roadmap ================= */
  function roadmap(root) {
    let A = fresh(); const tl = root.querySelector('[data-c-tl]'), sum = root.querySelector('[data-c-sum]'), fill = root.querySelector('.advC-rail i');
    const draw = (scrollTo) => {
      const S = steps(A);
      tl.innerHTML = S.map((s, k) => {
        const st = k < A.i ? 'is-done' : k === A.i ? 'is-on' : 'is-next';
        const head = `<span class="advC-node">${k < A.i ? CHK : String(k + 1).padStart(2, '0')}</span><div class="advC-head"><span class="t-caption">${e(s.stage)}</span>${s.id === 'result' ? '<h3 class="t-h3">Your roadmap</h3>' : `<h3 class="t-h3">${e(s.q)}</h3>`}</div>`;
        if (k < A.i) return `<li class="advC-step ${st}" data-step="${k}">${head}<div class="advC-ans"><span class="t-body-m">${e(label(A, s))}</span><button type="button" class="advC-chg t-caption" data-goto="${k}">Change</button></div></li>`;
        if (k > A.i) return `<li class="advC-step ${st}" data-step="${k}">${head}</li>`;
        if (s.id === 'result') return `<li class="advC-step ${st} is-result" data-step="${k}">${head}${resC()}</li>`;
        const body = s.groups ? s.groups.map(g => `<div class="advC-grp"><span class="t-caption">${e(g.q)}</span><div class="advC-opts is-small">${g.o.map(o => `<button type="button" class="advC-opt${A.ctx[g.k] === o.v ? ' is-on' : ''}" data-v="${o.v}" data-k="${g.k}"><span>${e(o.l)}</span><i class="advC-ck">${CHK}</i></button>`).join('')}</div></div>`).join('')
          : `<div class="advC-opts">${s.o.map(o => `<button type="button" class="advC-opt${isOn(A, s, o.v) ? ' is-on' : ''}" data-v="${o.v}"><span>${e(o.l)}${o.d ? `<small>${e(o.d)}</small>` : ''}</span><i class="advC-ck">${CHK}</i></button>`).join('')}</div>`;
        return `<li class="advC-step ${st}" data-step="${k}">${head}<p class="t-body-m advC-help">${e(s.help || '')}</p>${body}${s.id === 'needs' || s.groups ? `<div class="advC-foot"><button type="button" class="button button-primary" data-next ${answered(A, s) ? '' : 'disabled'}><div class="text-label">${s.groups ? 'Build my roadmap' : 'Continue'}</div></button></div>` : ''}</li>`;
      }).join('');
      const total = S.length - 1; fill.style.setProperty('--p', Math.min(1, A.i / total));
      const ans = S.slice(0, A.i).filter(s => s.id !== 'result');
      sum.innerHTML = `<span class="t-caption">Your answers</span>${ans.length ? `<dl>${ans.map((s, k) => `<div><dt class="t-caption">${e(s.stage)}</dt><dd>${e(label(A, s))}</dd></div>`).join('')}</dl>` : '<p class="t-body-s">Your answers will collect here as you go.</p>'}
        ${A.intent && S[A.i].id !== 'result' ? `<div class="advC-lead"><span class="t-caption">Leading so far</span><b>${e((live(A)[0] || {}).name || 'Discovery consultation')}</b></div>` : ''}`;
      if (scrollTo) { const cur = tl.querySelector('.is-on'); if (cur) { const y = cur.getBoundingClientRect().top + scrollY - 140; scrollTo === 'smooth' && scrollY + innerHeight - 200 < cur.getBoundingClientRect().top + scrollY + 200 || y < scrollY ? window.scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' }) : 0; anim(cur, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }]); } }
    };
    const resC = () => {
      const { R, P, comps, sum: s } = resultData(A);
      const col = (when, t, name, txt, href) => `<div class="advC-col"><span class="advC-when t-caption">${when}</span><span class="t-caption advC-ct">${t}</span><b class="t-h4">${e(name)}</b><p class="t-body-s">${e(txt)}</p>${href ? `<a href="${href}" class="button button-text"><div class="text-label">Learn more</div>${ARROW}</a>` : ''}</div>`;
      return `<p class="t-body-l advC-sumtxt">${e(s)}</p><div class="advC-plan">${col('Now', 'First step', P.first[0], P.first[1])}${col('Next', R.thin ? 'Recommendation' : 'Primary · ' + P.type, P.name, P.why, P.url)}${comps.length ? col('Later', 'Works well with', comps.map(c => c.name).join(' + '), comps[0].line, comps[0].url) : col('Later', 'Then', 'Review and optimise', 'We measure the outcome together and plan what comes next.')}</div>
        <div class="advC-foot"><a href="contact.html" class="button button-primary"><div class="text-label">Book a free consultation</div></a><button type="button" class="advC-chg t-caption" data-restart>Start again</button></div>`;
    };
    root.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b || !root.contains(b)) return;
      if (b.matches('[data-goto]')) { A.i = +b.dataset.goto; draw('smooth'); return; }
      if (b.matches('[data-restart]')) { A = fresh(); draw('smooth'); return; }
      if (b.matches('[data-next]')) { if (answered(A, steps(A)[A.i])) { A.i++; draw('smooth'); } return; }
      if (b.dataset.v) { const s = steps(A)[A.i], auto = pick(A, s, b.dataset.v, b.dataset.k); if (auto && !s.groups) { A.i++; draw('smooth'); } else draw(false); }
    });
    draw(false);
  }

  /* ================= concept switcher ================= */
  const page = document.querySelector('[data-adv-concepts]'); if (!page) return;
  focus(page.querySelector('[data-c="a"]')); convo(page.querySelector('[data-c="b"]')); roadmap(page.querySelector('[data-c="c"]'));
  const sw = document.querySelector('.advx-sw');
  const set = v => { document.body.dataset.advc = v; sw.querySelectorAll('button').forEach(b => b.classList.toggle('is-on', b.dataset.cv === v)); try { history.replaceState(null, '', '?c=' + v); } catch (er) {} window.scrollTo(0, 0); };
  sw.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) set(b.dataset.cv); });
  set(new URLSearchParams(location.search).get('c') || 'a');
})();
