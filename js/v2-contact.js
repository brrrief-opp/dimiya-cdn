/* v2 Contact (14 Dec): form validation + success state, topic switcher, copy buttons, London status. */
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const card = document.getElementById('ctCard'), form = document.getElementById('ctForm');
  if (form) {
    const EM = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const check = el => {
      const v = (el.value || '').trim(); let ok = true;
      if (el.type === 'checkbox') ok = el.checked; else if (el.required && !v) ok = false; else if (el.type === 'email' && v && !EM.test(v)) ok = false;
      const box = el.closest('.ct2-field, .ct2-consent'); if (box) box.classList.toggle('is-invalid', !ok); return ok;
    };
    const req = [...form.querySelectorAll('[required]')];
    req.forEach(el => {
      el.addEventListener('blur', () => { if (el.value) check(el); });
      el.addEventListener('input', () => { if (el.closest('.is-invalid')) check(el); });
      el.addEventListener('change', () => { if (el.type === 'checkbox') check(el); });
    });
    /* topics: multi-select chips; "Not sure yet" clears the others and is cleared by any other choice */
    const boxes = [...form.querySelectorAll('.ct2-chip input')];
    boxes.forEach(cb => cb.addEventListener('change', () => { if (!cb.checked) return;
      boxes.forEach(o => { if (o !== cb && (cb.hasAttribute('data-none') || o.hasAttribute('data-none'))) o.checked = false; }); }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const bad = req.filter(el => !check(el)); if (bad.length) { bad[0].focus(); return; }
      const btn = form.querySelector('.ct2-submit'); btn.disabled = true; btn.querySelector('.text-label').textContent = 'Sending…';
      setTimeout(() => { card.classList.add('is-done'); const d = card.querySelector('.ct2-done'); d.hidden = false;
        if (!RM) d.animate([{ opacity: 0, transform: 'translateY(.5rem)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.22,.8,.24,1)' });
        d.focus({ preventScroll: true }); }, 700);
    });
    card.querySelector('.ct2-again').addEventListener('click', () => {
      form.reset();
      const btn = form.querySelector('.ct2-submit'); btn.disabled = false; btn.querySelector('.text-label').textContent = 'Send message';
      card.classList.remove('is-done'); card.querySelector('.ct2-done').hidden = true; form.querySelector('input').focus();
    });
  }
  document.querySelectorAll('.ct2-copy').forEach(b => b.addEventListener('click', ev => { ev.stopPropagation();
    const L = b.querySelector('.ct2-act-l'), T = b.querySelector('.ct2-act-tip'), lab = L ? L.textContent : b.textContent;
    const done = m => { if (L) { L.textContent = m; T.textContent = m; } else b.textContent = m; b.classList.add('is-copied');
      setTimeout(() => { if (L) { L.textContent = lab; T.textContent = lab; } else b.textContent = lab; b.classList.remove('is-copied'); }, 1500); };
    try { navigator.clipboard.writeText(b.dataset.copy).then(() => done('Copied'), () => done('Blocked')); } catch (e) { done('Blocked'); }
  }));

  const st = document.getElementById('ctCall');
  if (st) {
    const tz = st.dataset.tz, o = +st.dataset.open, c = +st.dataset.close, t = st.querySelector('[data-call-time]'), s = st.querySelector('[data-call-status]');
    const tick = () => { try {
      const p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', weekday: 'short', hourCycle: 'h23' }).formatToParts(new Date()).forEach(x => p[x.type] = x.value);
      const h = +p.hour, open = p.weekday !== 'Sat' && p.weekday !== 'Sun' && h >= o && h < c;
      t.textContent = p.hour + ':' + p.minute; s.textContent = open ? 'Open now' : 'Closed · 24/7 desk on'; st.classList.toggle('is-open', open);
    } catch (e) {} };
    tick(); setInterval(tick, 30000);
  }
})();




