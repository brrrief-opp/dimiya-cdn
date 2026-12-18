/* v2 Managed Services page: DIMIYA 3D coin icons (variant 1 recipe) + hero panel parallax. */
import { sample, CoinRenderer } from './coin-icons.js';

const ORIG = {"shield": [[50, 8, 5.4], [57.8, 10.6, 5.36], [65.7, 13.2, 5.25], [73.5, 15.8, 5.07], [80, 19.4, 4.84], [80, 27.7, 4.55], [80, 35.9, 4.23], [80, 44.2, 3.89], [79.5, 52.4, 3.54], [78.1, 60.5, 3.21], [75.8, 68.4, 2.9], [72.4, 75.9, 2.64], [67.7, 82.7, 2.43], [61.6, 88.3, 2.28], [54.1, 91.5, 2.21], [45.9, 91.5, 2.21], [38.4, 88.3, 2.28], [32.3, 82.7, 2.43], [27.6, 75.9, 2.64], [24.2, 68.4, 2.9], [21.9, 60.5, 3.21], [20.5, 52.4, 3.54], [20, 44.2, 3.89], [20, 35.9, 4.23], [20, 27.7, 4.55], [20, 19.4, 4.84], [26.5, 15.8, 5.07], [34.3, 13.2, 5.25], [42.2, 10.6, 5.36], [50, 44, 6.2], [50, 57, 3.6], [50, 66, 3]], "cycle": [[66.3, 17.9, 2], [73.4, 22.6, 2.06], [79.1, 28.8, 2.24], [83.3, 36.2, 2.53], [85.6, 44.4, 2.9], [85.9, 52.8, 3.33], [84.2, 61.1, 3.8], [80.7, 68.8, 4.27], [75.5, 75.5, 4.7], [68.8, 80.7, 5.07], [61.1, 84.2, 5.36], [52.8, 85.9, 5.54], [44.4, 85.6, 5.6], [36.2, 83.3, 5.54], [28.8, 79.1, 5.36], [22.6, 73.4, 5.07], [17.9, 66.3, 4.7], [15, 58.4, 4.27], [14, 50, 3.8], [15, 41.6, 3.33], [17.9, 33.7, 2.9], [22.6, 26.6, 2.53], [28.8, 20.9, 2.24], [36.2, 16.7, 2.06], [44.4, 14.4, 2], [53, 14, 3.8], [47, 7.5, 3], [47, 20.5, 3], [41, 3.5, 2.2], [41, 24.5, 2.2], [64, 50, 3.6], [61.3, 58.2, 3.49], [54.3, 63.3, 3.19], [45.7, 63.3, 2.81], [38.7, 58.2, 2.51], [36, 50, 2.4], [38.7, 41.8, 2.51], [45.7, 36.7, 2.81], [54.3, 36.7, 3.19], [61.3, 41.8, 3.49]], "target": [[90, 50, 4.6], [88.9, 59.2, 4.56], [85.7, 68, 4.46], [80.6, 75.7, 4.3], [73.9, 82.1, 4.08], [65.8, 86.7, 3.81], [56.9, 89.4, 3.53], [47.7, 89.9, 3.22], [38.5, 88.3, 2.93], [30, 84.6, 2.65], [22.6, 79.1, 2.41], [16.6, 72, 2.21], [12.4, 63.7, 2.08], [10.3, 54.6, 2.01], [10.3, 45.4, 2.01], [12.4, 36.3, 2.08], [16.6, 28, 2.21], [22.6, 20.9, 2.41], [30, 15.4, 2.65], [38.5, 11.7, 2.93], [47.7, 10.1, 3.22], [56.9, 10.6, 3.53], [65.8, 13.3, 3.81], [73.9, 17.9, 4.08], [80.6, 24.3, 4.3], [85.7, 32, 4.46], [88.9, 40.8, 4.56], [75, 50, 2.2], [73.5, 58.6, 2.26], [69.1, 66.1, 2.43], [62.5, 71.6, 2.7], [54.3, 74.6, 3.03], [45.7, 74.6, 3.37], [37.5, 71.6, 3.7], [30.9, 66.1, 3.97], [26.5, 58.6, 4.14], [25, 50, 4.2], [26.5, 41.4, 4.14], [30.9, 33.9, 3.97], [37.5, 28.4, 3.7], [45.7, 25.4, 3.37], [54.3, 25.4, 3.03], [62.5, 28.4, 2.7], [69.1, 33.9, 2.43], [73.5, 41.4, 2.26], [50, 50, 6.5]], "globe": [[90, 50, 5.2], [89.1, 58.6, 5.17], [86.3, 66.8, 5.07], [81.8, 74.2, 4.91], [75.9, 80.5, 4.71], [68.7, 85.3, 4.46], [60.7, 88.5, 4.17], [52.2, 89.9, 3.88], [43.5, 89.5, 3.57], [35.2, 87.2, 3.28], [27.6, 83.1, 3.01], [21, 77.5, 2.78], [15.7, 70.6, 2.6], [12.1, 62.8, 2.47], [10.2, 54.3, 2.41], [10.2, 45.7, 2.41], [12.1, 37.2, 2.47], [15.7, 29.4, 2.6], [21, 22.5, 2.78], [27.6, 16.9, 3.01], [35.2, 12.8, 3.28], [43.5, 10.5, 3.57], [52.2, 10.1, 3.88], [60.7, 11.5, 4.17], [68.7, 14.7, 4.46], [75.9, 19.5, 4.71], [81.8, 25.8, 4.91], [86.3, 33.2, 5.07], [89.1, 41.4, 5.17], [67, 50, 2.9], [66.6, 58.5, 2.59], [65.4, 66.8, 2.31], [63.3, 75, 2.07], [59.8, 82.7, 1.9], [54, 88.9, 1.81], [46, 88.9, 1.81], [40.2, 82.7, 1.9], [36.7, 75, 2.07], [34.6, 66.8, 2.31], [33.4, 58.5, 2.59], [33, 50, 2.9], [33.4, 41.5, 3.21], [34.6, 33.2, 3.49], [36.7, 25, 3.73], [40.2, 17.3, 3.9], [46, 11.1, 3.99], [54, 11.1, 3.99], [59.8, 17.3, 3.9], [63.3, 25, 3.73], [65.4, 33.2, 3.49], [66.6, 41.5, 3.21], [12, 50, 2], [21.5, 50, 2.26], [31, 50, 2.9], [40.5, 50, 3.54], [50, 50, 3.8], [59.5, 50, 3.54], [69, 50, 2.9], [78.5, 50, 2.26], [88, 50, 2]]};
const LINES = {"box": "<path d='M12 3 L20.5 7.5 V16.5 L12 21 L3.5 16.5 V7.5 Z'/><path d='M3.5 7.5 L12 12 L20.5 7.5'/><path d='M12 12 V21'/><path d='M7.75 5.25 L16.25 9.75'/>", "bank": "<path d='M3 10 L12 4.5 L21 10 Z'/><path d='M7.5 13.5 V17.5'/><path d='M16.5 13.5 V17.5'/><path d='M4 20.5 H20'/>", "umbrella": "<path d='M2.5 12 A9.5 9.5 0 0 1 21.5 12 Z'/><path d='M12 12 V18.5 A2.2 2.2 0 0 1 7.6 18.5'/>", "pulse": "<path d='M12 20.5 C5 16 2.5 12.5 2.5 8.8 A4.6 4.6 0 0 1 12 6.4 A4.6 4.6 0 0 1 21.5 8.8 C21.5 12.5 19 16 12 20.5 Z'/><path d='M6.5 12 H9.5 L11 9 L13 15 L14.5 12 H17.5'/>", "truck": "<path d='M2.5 16 V7 H13.5 V10.5 H17.5 L21 14 V16'/><circle cx='7' cy='17.5' r='2'/><circle cx='17' cy='17.5' r='2'/>", "briefcase": "<path d='M3 7.5 H21 V19.5 H3 Z'/><path d='M8.5 7.5 V4.5 H15.5 V7.5'/><path d='M3 13 H21'/>", "settings": "<circle cx='12' cy='12' r='3.5'/><circle cx='12' cy='12' r='7.5'/><path d='M12 1.5 V4.5'/><path d='M12 19.5 V22.5'/><path d='M1.5 12 H4.5'/><path d='M19.5 12 H22.5'/><path d='M4.6 4.6 L6.7 6.7'/><path d='M17.3 17.3 L19.4 19.4'/><path d='M4.6 19.4 L6.7 17.3'/><path d='M17.3 6.7 L19.4 4.6'/>", "network": "<circle cx='12' cy='4.5' r='2.5'/><circle cx='4.5' cy='19' r='2.5'/><circle cx='19.5' cy='19' r='2.5'/><path d='M12 7 V12'/><path d='M12 12 L6.3 17.2'/><path d='M12 12 L17.7 17.2'/>", "rocket": "<path d='M12 2.5 C16 5.5 17 10 15.5 16 H8.5 C7 10 8 5.5 12 2.5 Z'/><circle cx='12' cy='9' r='1.8'/><path d='M8.5 12.5 L5 17 H8.5'/><path d='M15.5 12.5 L19 17 H15.5'/><path d='M10.5 19 L12 22 L13.5 19'/>", "headset": "<path d='M4 14 V12 A8 8 0 0 1 20 12 V14'/><rect x='3' y='14' width='4' height='6.5' rx='1.5'/><rect x='17' y='14' width='4' height='6.5' rx='1.5'/>", "users": "<circle cx='9' cy='7.5' r='3.5'/><path d='M2.5 20.5 A6.5 6.5 0 0 1 15.5 20.5'/><circle cx='17.5' cy='8.5' r='2.5'/><path d='M17.5 13.5 A5 5 0 0 1 22 19'/>", "layers": "<path d='M12 3 L21 8 L12 13 L3 8 Z'/><path d='M3 12.5 L12 17.5 L21 12.5'/><path d='M3 17 L12 22 L21 17'/>", "check": "<circle cx='12' cy='12' r='9.5'/><path d='M8 12.5 L11 15.5 L16.5 9.5'/>", "monitor": "<rect x='2.5' y='3.5' width='19' height='13' rx='2'/><path d='M8 21 H16'/><path d='M12 16.5 V21'/>", "server": "<rect x='3' y='3.5' width='18' height='7.5' rx='2'/><rect x='3' y='13' width='18' height='7.5' rx='2'/><circle cx='7' cy='7.2' r='0.01'/><circle cx='7' cy='16.7' r='0.01'/>", "chart-line": "<path d='M3 3 V21 H21'/><path d='M6.5 16 L10 11.5 L13.5 14 L20 6.5'/>", "lock": "<rect x='4' y='11' width='16' height='10.5' rx='2'/><path d='M8 11 V7.5 A4 4 0 0 1 16 7.5 V11'/><circle cx='12' cy='16.2' r='0.01'/>", "wallet": "<rect x='3' y='5.5' width='18' height='14' rx='2'/><path d='M3 9.5 H21'/><circle cx='16.5' cy='14.5' r='0.01'/>", "cloud": "<path d='M7 18.5 H17.5 A4 4 0 0 0 17.5 10.5 A5.5 5.5 0 0 0 7 9.5 A4.5 4.5 0 0 0 7 18.5 Z'/>", "eye": "<path d='M2 12 C5 6.5 19 6.5 22 12 C19 17.5 5 17.5 2 12 Z'/><circle cx='12' cy='12' r='3'/>", "bot": "<rect x='4' y='8' width='16' height='12.5' rx='3'/><path d='M12 8 V4.5'/><circle cx='12' cy='3.2' r='0.01'/><circle cx='9' cy='14' r='0.01'/><circle cx='15' cy='14' r='0.01'/>", "file": "<path d='M14 2.5 H6 V21.5 H18 V6.5 Z'/><path d='M14 2.5 V6.5 H18'/><path d='M9 12 H15'/><path d='M9 16 H15'/>", "key": "<circle cx='7.5' cy='15.5' r='4.5'/><path d='M10.7 12.3 L20.5 2.5'/><path d='M16.5 6.5 L19.5 9.5'/><path d='M14 9 L16 11'/>", "zap": "<path d='M13 2 L4 14 H12 L11 22 L20 10 H12 Z'/>", "refresh": "<path d='M20 12 A8 8 0 1 1 17.7 6.3'/><path d='M20.5 2.5 V6.8 H16.2'/>", "search": "<circle cx='10.5' cy='10.5' r='7'/><path d='M15.5 15.5 L21 21'/>", "sparkles": "<path d='M12 3 L13.8 9.2 L20 11 L13.8 12.8 L12 19 L10.2 12.8 L4 11 L10.2 9.2 Z'/><circle cx='19.5' cy='4' r='0.01'/><circle cx='5' cy='19.5' r='0.01'/>", "gauge": "<path d='M3.5 17.5 A9.5 9.5 0 1 1 20.5 17.5'/><path d='M12 14 L16.5 8.5'/><circle cx='12' cy='14.5' r='0.01'/>", "cpu": "<rect x='5.5' y='5.5' width='13' height='13' rx='2'/><rect x='9.5' y='9.5' width='5' height='5'/><path d='M9 2 V5'/><path d='M15 2 V5'/><path d='M9 19 V22'/><path d='M15 19 V22'/><path d='M2 9 H5'/><path d='M2 15 H5'/><path d='M19 9 H22'/><path d='M19 15 H22'/>", "globe": "<circle cx='12' cy='12' r='10'/><ellipse cx='12' cy='12' rx='4.2' ry='10'/><path d='M2 12 H22'/>", "shield": "<path d='M12 2.5 L20 5.5 V11.5 C20 16.5 16.5 20 12 21.5 C7.5 20 4 16.5 4 11.5 V5.5 Z'/><path d='M8.5 12 L11 14.5 L15.5 9.5'/>", "database": "<ellipse cx='12' cy='5' rx='8' ry='3'/><path d='M4 5 V19 A8 3 0 0 0 20 19 V5'/><path d='M4 12 A8 3 0 0 0 20 12'/>", "workflow": "<rect x='3' y='3' width='7' height='7' rx='1.5'/><rect x='14' y='14' width='7' height='7' rx='1.5'/><path d='M6.5 10 V17.5 H14'/>", "code": "<path d='M8 6.5 L2.5 12 L8 17.5'/><path d='M16 6.5 L21.5 12 L16 17.5'/><path d='M14 4 L10 20'/>", "terminal": "<rect x='2.5' y='4' width='19' height='16' rx='2'/><path d='M6.5 9 L10 12 L6.5 15'/><path d='M12.5 15.5 H17.5'/>", "lightbulb": "<path d='M9 15.5 C7 14 6 12 6 9.5 A6 6 0 0 1 18 9.5 C18 12 17 14 15 15.5 V18 H9 Z'/><path d='M10 21.5 H14'/>", "target": "<circle cx='12' cy='12' r='10'/><circle cx='12' cy='12' r='6'/><circle cx='12' cy='12' r='0.01'/>", "chart-bar": "<path d='M3 21 H21'/><path d='M6 18 V13'/><path d='M10.5 18 V8'/><path d='M15 18 V11'/><path d='M19.5 18 V4'/>", "pie": "<circle cx='12' cy='12' r='9.5'/><path d='M12 2.5 V12 H21.5'/>", "trending": "<path d='M2.5 17.5 L9 11 L13 15 L21 7'/><path d='M15 7 H21 V13'/>", "mail": "<rect x='2.5' y='5' width='19' height='14' rx='2'/><path d='M3 6.5 L12 13 L21 6.5'/>", "calendar": "<rect x='3' y='4.5' width='18' height='17' rx='2'/><path d='M3 9.5 H21'/><path d='M8 2.5 V6'/><path d='M16 2.5 V6'/><circle cx='8' cy='14.5' r='0.01'/><circle cx='12' cy='14.5' r='0.01'/><circle cx='16' cy='14.5' r='0.01'/>", "clock": "<circle cx='12' cy='12' r='9.5'/><path d='M12 7 V12 L15.5 14.5'/>", "building": "<path d='M4 21.5 V3.5 H14 V21.5'/><path d='M14 9 H20 V21.5'/><path d='M2.5 21.5 H21.5'/><circle cx='7.5' cy='8' r='0.01'/><circle cx='10.5' cy='8' r='0.01'/><circle cx='7.5' cy='12.5' r='0.01'/><circle cx='10.5' cy='12.5' r='0.01'/><circle cx='7.5' cy='17' r='0.01'/><circle cx='10.5' cy='17' r='0.01'/>", "cart": "<path d='M2 3 H5 L7.5 15.5 H19 L21 7 H6'/><circle cx='9' cy='20' r='0.01'/><circle cx='17.5' cy='20' r='0.01'/>", "link": "<path d='M10 14 L14 10'/><path d='M8.5 11 L6.5 13 A3.5 3.5 0 0 0 11 17.5 L13 15.5'/><path d='M15.5 13 L17.5 11 A3.5 3.5 0 0 0 13 6.5 L11 8.5'/>"};

function coinsFor(id) { return ORIG[id] || sample(LINES[id]); }

const canvases = [...document.querySelectorAll('canvas[data-coin]')];
let R = null;
if (canvases.length) {
  const r = R = new CoinRenderer(320);
  if (r.gl) canvases.forEach(c => r.mount(c, coinsFor(c.dataset.coin)));
  else canvases.forEach(c => c.classList.add('is-fallback'));
}

/* hero panel: glass cards drift a little with the pointer (off for reduced motion / touch) */
const panel = document.querySelector('.ms-hero-panel');
if (panel && matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
  const cards = [...panel.querySelectorAll('.ms-glass')];
  let raf = 0, tx = 0, ty = 0;
  document.querySelector('.ms-hero').addEventListener('pointermove', e => {
    const b = panel.getBoundingClientRect();
    tx = (e.clientX - (b.left + b.width / 2)) / innerWidth; ty = (e.clientY - (b.top + b.height / 2)) / innerHeight;
    if (!raf) raf = requestAnimationFrame(() => { raf = 0;
      cards.forEach((c, i) => { const k = 6 + i * 4; c.style.translate = `${(-tx * k).toFixed(1)}px ${(-ty * k).toFixed(1)}px`; });
    });
  });
}

const track = document.querySelector('.ms-ob-track');
if (track) {
  const btns = [...document.querySelectorAll('.ms-ob-btn')];
  const step = () => { const c = track.querySelector('.ms-ob-card'); return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : 300; };
  const upd = () => { btns[0].disabled = track.scrollLeft < 4; btns[1].disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4; };
  btns.forEach(b => b.addEventListener('click', () => track.scrollBy({ left: step() * +b.dataset.dir, behavior: 'smooth' })));
  track.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();

  /* 15 Dec (comment): ≤991px one card per slide (no peek), and the site's standard pagination under the slider
     (gradient dots left, round arrows right) instead of the arrows in the heading */
  const cards = [...track.querySelectorAll('.ms-ob-card')], n = cards.length;
  if (n > 1) {
    const ctrl = document.createElement('div');
    ctrl.className = 'cases-controls ms-ob-ctrl';
    ctrl.innerHTML = `<div aria-label="Previous" role="button" tabindex="0" class="cases-arrow tag-button is-disabled" aria-disabled="true" data-d="-1"><svg aria-hidden="true" viewBox="0 0 16 16"><path d="M10 3 5 8l5 5"></path></svg></div>` +
      `<div role="tablist" aria-label="Slides" class="cases-dots min-height-0">${cards.map((c, i) => `<button type="button" role="tab" class="tag-button${i ? '' : ' is-active'}" data-i="${i}" aria-label="Slide ${i + 1} of ${n}" aria-selected="${!i}"></button>`).join('')}</div>` +
      `<div aria-label="Next" role="button" tabindex="0" class="cases-arrow tag-button" aria-disabled="false" data-d="1"><svg aria-hidden="true" viewBox="0 0 16 16"><path d="M6 3l5 5-5 5"></path></svg></div>`;
    track.after(ctrl);
    const dots = [...ctrl.querySelectorAll('.cases-dots button')], arws = [...ctrl.querySelectorAll('.cases-arrow')];
    let ci = -1;
    const go = i => { i = Math.max(0, Math.min(n - 1, i)); track.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
    const mark = i => { if (i === ci) return; ci = i;
      dots.forEach((d, k) => { d.classList.toggle('is-active', k === i); d.setAttribute('aria-selected', k === i); });
      [[arws[0], i === 0], [arws[1], i === n - 1]].forEach(([a, off]) => { a.classList.toggle('is-disabled', off); a.setAttribute('aria-disabled', off); }); };
    let raf = 0;
    const sync = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const w = cards[1].offsetLeft - cards[0].offsetLeft || 1; mark(Math.max(0, Math.min(n - 1, Math.round(track.scrollLeft / w)))); }); };
    track.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync);
    dots.forEach(d => d.addEventListener('click', () => go(+d.dataset.i)));
    arws.forEach(a => { const f = () => { if (!a.classList.contains('is-disabled')) go(ci + +a.dataset.d); };
      a.addEventListener('click', f); a.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); });
    mark(0);
  }
}

/* Managed service popup: cards [data-ms-open] open #msModal; content as in v1 (window.DMY_MS) */
const DMY_MS = window.DMY_SVC || [
    {
      slug: 'it-support', label: 'IT Support & Service Desk', color: '#EF0091',
      title: 'IT Support & Service Desk',
      summary: 'Responsive support for end users, devices, applications and business technology.',
      included: ['Level 1, 2 & 3 support', 'End user support', 'Remote & onsite support', 'Incident & request management', 'Service desk operations'],
      steps: [
        { t: 'Log', d: 'Requests arrive by portal, email, phone or Teams and are captured in one queue.', sla: '24/7' },
        { t: 'Triage', d: 'Priority, impact and owner are set so urgent issues move first.', sla: '< 15 min' },
        { t: 'Resolve', d: 'L1–L3 engineers fix remotely, or send someone onsite when needed.', sla: 'SLA-tracked' },
        { t: 'Improve', d: 'Monthly reviews turn recurring tickets into permanent fixes.', sla: 'Monthly' }
      ],
      outcomes: [
        { t: 'Reduced disruption', d: 'Faster resolution of incidents and service requests.' },
        { t: 'Improved productivity', d: 'Responsive support that keeps employees focused.' },
        { t: 'Consistent support experience', d: 'Structured support across users, devices and applications.' }
      ],
      ecosystem: ['Microsoft 365', 'Microsoft Intune', 'Microsoft Entra ID', 'ManageEngine', 'N-able']
    },
    {
      slug: 'cloud-infrastructure', label: 'Cloud & Infrastructure', color: '#0094FF',
      title: 'Cloud & Infrastructure',
      summary: 'Proactive management of cloud platforms, networks, servers and hybrid environments.',
      included: ['Microsoft 365 management', 'Azure management', 'AWS management', 'Server & infrastructure support', 'Network management'],
      steps: [
        { t: 'Monitor', d: 'Platforms, servers and networks are watched around the clock.', sla: '24/7' },
        { t: 'Alert', d: 'Anomalies are triaged by engineers before users notice them.', sla: '< 15 min' },
        { t: 'Remediate', d: 'Fixes, patches and capacity changes follow agreed change control.', sla: 'SLA-tracked' },
        { t: 'Optimise', d: 'Cost, performance and resilience are reviewed every quarter.', sla: 'Quarterly' }
      ],
      outcomes: [
        { t: 'Higher availability', d: 'Less downtime across cloud, servers and networks.' },
        { t: 'Controlled cloud spend', d: 'Right-sized resources and regular cost reviews.' },
        { t: 'Stronger resilience', d: 'Tested backups and recovery for critical workloads.' }
      ],
      ecosystem: ['Microsoft 365', 'Microsoft Azure', 'AWS', 'VMware', 'Veeam']
    },
    {
      slug: 'endpoint-device', label: 'Endpoint & Device Management', color: '#FF9500',
      title: 'Endpoint & Device Management',
      summary: 'Protect and manage business devices through centralised patching, provisioning and compliance.',
      included: ['Endpoint management', 'Patch management', 'Device provisioning', 'Endpoint security operations', 'Compliance monitoring'],
      steps: [
        { t: 'Enrol', d: 'Every laptop and phone is registered and policy-managed.', sla: 'Day 1' },
        { t: 'Provision', d: 'New devices ship ready to work with apps and settings applied.', sla: 'Zero-touch' },
        { t: 'Patch', d: 'OS and app updates roll out in tested, staged rings.', sla: 'Weekly' },
        { t: 'Report', d: 'Compliance and risk posture are reported every month.', sla: 'Monthly' }
      ],
      outcomes: [
        { t: 'Fewer vulnerabilities', d: 'Devices stay patched and aligned with policy.' },
        { t: 'Faster onboarding', d: 'New starters productive from their first hour.' },
        { t: 'Clear compliance view', d: 'Up-to-date evidence for audits and insurers.' }
      ],
      ecosystem: ['Microsoft Intune', 'Microsoft Defender', 'Microsoft Entra ID', 'ManageEngine', 'N-able']
    },
    {
      slug: 'application-support', label: 'Managed Application Support', color: '#7A4DFF',
      title: 'Managed Application Support',
      summary: 'Support and optimise critical applications, websites and enterprise platforms.',
      included: ['Salesforce support', 'Dynamics 365 support', 'ERP support', 'Power BI support', 'Web application & CMS support', 'Application support & maintenance'],
      steps: [
        { t: 'Onboard', d: 'We document your apps, integrations, owners and known issues.', sla: '2–4 weeks' },
        { t: 'Support', d: 'Users raise issues and change requests through one desk.', sla: 'Business hours+' },
        { t: 'Maintain', d: 'Releases, upgrades and integrations are tested before go-live.', sla: 'Planned' },
        { t: 'Enhance', d: 'A prioritised backlog keeps platforms improving over time.', sla: 'Monthly' }
      ],
      outcomes: [
        { t: 'Stable platforms', d: 'Fewer incidents after releases and upgrades.' },
        { t: 'Better adoption', d: 'Systems that keep up with how teams actually work.' },
        { t: 'One point of contact', d: 'One partner across CRM, ERP, data and web.' }
      ],
      ecosystem: ['Salesforce', 'Microsoft Dynamics 365', 'Power BI', 'ERP platforms', 'Webflow & CMS']
    }
  ];
const ICON = { 'it-support': 'headset', 'cloud-infrastructure': 'cloud', 'endpoint-device': 'monitor', 'application-support': 'layers' };
const DOT = { 'it-support': 'var(--c-green)', 'cloud-infrastructure': 'var(--c-blue)', 'endpoint-device': 'var(--c-orange)', 'application-support': 'var(--c-violet)' };
const modal = document.getElementById('msModal');
if (modal) {
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const q = k => modal.querySelector('[data-m="' + k + '"]');
  let cur = 0, last = null;
  const CHECK = '<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.2 4.2 7.3 8 2.8"/></svg>';
  let INT = {}; try { INT = JSON.parse(document.querySelector('.ms-int-grid').dataset.all || '{}'); } catch (e) {}
  INT['Microsoft Dynamics 365'] = INT['Dynamics 365'];
  const render = i => {
    cur = (i + DMY_MS.length) % DMY_MS.length; const s = DMY_MS[cur];
    modal.style.setProperty('--dot', s.dot || DOT[s.slug] || 'var(--c-green)');
    if (s.foot) { const fh = modal.querySelector('.msm-foot h4'), fp = modal.querySelector('.msm-foot p'); if (fh) fh.textContent = s.foot[0]; if (fp) fp.textContent = s.foot[1]; }
    q('count').textContent = (cur + 1) + ' / ' + DMY_MS.length;
    q('title').textContent = s.title; q('summary').textContent = s.summary;
    q('included').innerHTML = s.included.map(x => '<li class="t-body-m"><i>' + CHECK + '</i><span>' + esc(x) + '</span></li>').join('');
    q('outcomes').innerHTML = s.outcomes.map(x => '<div class="msm-out"><h4 class="t-body-m">' + esc(x.t) + '</h4><p class="t-body-s">' + esc(x.d) + '</p></div>').join('');
    const cells = s.ecosystem.map(x => { const it = INT[x];
      return '<div class="ms-int"><span class="ms-logo ms-logo-lg" style="--b:' + (it ? it.b : '#04032D') + '">' + esc(it ? it.m : x.replace(/[^A-Za-z]/g, '').slice(0, 2)) + '</span><span class="t-body-s">' + esc(x) + '</span></div>'; });
    while (cells.length % 3) cells.push('<div class="ms-int msm-int-empty" aria-hidden="true"></div>');
    q('ecosystem').innerHTML = cells.join('');
    modal.querySelector('.msm-body').scrollTop = 0;
  };
  const dialog = modal.querySelector('.msm-dialog'), swap = modal.querySelector('.msm-swap');
  const isOpen = () => modal.classList.contains('is-open');
  const setHash = slug => { try { history.replaceState(null, '', slug ? '#service-' + slug : location.pathname + location.search); } catch (e) {} };
  const lock = on => { const ss = window.smoothScroll; if (ss) on ? ss.stop() : ss.start(); else document.documentElement.classList.toggle('msm-lock', on); };
  const open = (slug, from) => {
    last = from || document.activeElement; render(Math.max(0, DMY_MS.findIndex(s => s.slug === slug)));
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); lock(true); setHash(DMY_MS[cur].slug);
    setTimeout(() => dialog.focus({ preventScroll: true }), 60);
  };
  const close = () => {
    if (!isOpen()) return;
    modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); lock(false); setHash('');
    if (last && last.focus) last.focus({ preventScroll: true });
  };
  const go = d => { swap.classList.add('is-swapping'); setTimeout(() => { render(cur + d); setHash(DMY_MS[cur].slug); swap.classList.remove('is-swapping'); }, 220); };
  document.querySelectorAll('[data-ms-open]').forEach(c => {
    c.addEventListener('click', e => { e.preventDefault(); open(c.dataset.msOpen, c); });
    c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(c.dataset.msOpen, c); } });
  });
  modal.addEventListener('click', e => {
    if (e.target.closest('[data-ms-close]')) close();
    else if (e.target.closest('[data-ms-prev]')) go(-1);
    else if (e.target.closest('[data-ms-next]')) go(1);
    else { const a = e.target.closest('a[href]'); if (a) { if (a.getAttribute('href').charAt(0) === '#') close(); else lock(false); } }
  });
  document.addEventListener('keydown', e => {
    if (!isOpen()) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'Tab') { const f = [...modal.querySelectorAll('button,a[href]')]; const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  const m = location.hash.match(/^#service-(.+)$/); if (m) open(m[1]);
}

/* ---------- Services cards: silk waves on hover (homepage Managed Services wave engine), parallax + pointer depth ---------- */
(() => {
  const cards = [...document.querySelectorAll('.ms-svc')]; if (!cards.length) return;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const PAL = {
    'it-support':           { a: ['#5FD3A8', '#6FD6E0', '#6CB8FF'], b: ['#BFF0DC', '#BCE6FF', '#CBD6FF'] },
    'cloud-infrastructure': { a: ['#6CB8FF', '#5FA8FF', '#8A7CFF'], b: ['#CDE6FF', '#D6E2FF', '#E2DAFF'] },
    'endpoint-device':      { a: ['#FFB35C', '#FF9A6B', '#F58BB5'], b: ['#FFE2C2', '#FFD9D0', '#FCD6E6'] },
    'application-support':  { a: ['#A58BFF', '#8463F5', '#6CB8FF'], b: ['#E2D9FF', '#D9DEFF', '#CDE6FF'] }
  };
  const W = [{ y0: 350, y1: 120, a: 26, k: .006, s: .35, ph: 0, th: 120 }, { y0: 335, y1: 85, a: 22, k: .0075, s: .45, ph: 1.2, th: 58 },
             { y0: 368, y1: 140, a: 18, k: .009, s: .55, ph: 2.6, th: 38 }, { y0: 322, y1: 72, a: 22, k: .0075, s: .45, ph: 1.2, th: 5 }];
  const BLUR = [18, 7, 7, 2.2], OP = [.45, .66, .41, .8];
  const wave = (c, t, off) => { const top = [], bot = [];
    for (let x = -40; x <= 940; x += 28) { const r = (x + 40) / 980;
      const y = c.y0 + (c.y1 - c.y0) * (r * r * (3 - 2 * r) * .6 + .4 * r) + c.a * Math.sin(x * c.k + t * c.s + c.ph) + .45 * c.a * Math.sin(x * c.k * 2.1 - t * c.s * 1.4 + 2 * c.ph) + off;
      const h = c.th * (.6 + .4 * Math.sin(.004 * x + .3 * t + c.ph)) * (.55 + .45 * r); top.push([x, y - h / 2]); bot.push([x, y + h / 2]); }
    const q = p => { let d = ''; for (let n = 1; n < p.length - 1; n++) d += ' Q' + p[n][0].toFixed(1) + ' ' + p[n][1].toFixed(1) + ' ' + ((p[n][0] + p[n + 1][0]) / 2).toFixed(1) + ' ' + ((p[n][1] + p[n + 1][1]) / 2).toFixed(1); const l = p[p.length - 1]; return d + ' L' + l[0].toFixed(1) + ' ' + l[1].toFixed(1); };
    bot.reverse(); return 'M' + top[0][0] + ' ' + top[0][1].toFixed(1) + q(top) + ' L' + bot[0][0] + ' ' + bot[0][1].toFixed(1) + q(bot) + 'Z'; };
  const grad = (id, cols, white) => { const g = document.createElementNS(NS, 'linearGradient'); g.id = id; g.setAttribute('x1', '0'); g.setAttribute('x2', '1');
    const st = white ? [[0, '#fff', 0], [.45, '#fff', .67], [1, '#fff', .15]] : [[0, cols[0], 1], [cols === 'b' ? .66 : .39, cols[1], 1], [1, cols[2], 1]];
    st.forEach(([o, c, a]) => { const s = document.createElementNS(NS, 'stop'); s.setAttribute('offset', o); s.setAttribute('stop-color', c); s.setAttribute('stop-opacity', a); g.appendChild(s); }); return g; };
  const silks = cards.map((card, ci) => {
    const cs = card.dataset.silk; const pal = cs ? { a: cs.split('|')[0].split(','), b: cs.split('|')[1].split(',') } : (PAL[card.dataset.msOpen] || PAL['it-support']);
    const wrap = document.createElement('div'); wrap.className = 'ms-svc-silk'; wrap.setAttribute('aria-hidden', 'true');
    const defs = document.createElementNS(NS, 'svg'); defs.setAttribute('width', 0); defs.setAttribute('height', 0); defs.style.position = 'absolute';
    const d = document.createElementNS(NS, 'defs'); d.append(grad('msvA' + ci, pal.a), grad('msvB' + ci, pal.b), grad('msvC' + ci, null, true)); defs.appendChild(d); wrap.appendChild(defs);
    const fills = ['msvB', 'msvA', 'msvB', 'msvC'];
    const paths = W.map((c, i) => { const sv = document.createElementNS(NS, 'svg'); sv.setAttribute('viewBox', '0 0 900 380'); sv.setAttribute('preserveAspectRatio', 'none');
      sv.style.transform = 'scaleX(-1)'; sv.dataset.b = BLUR[i]; const p = document.createElementNS(NS, 'path'); p.setAttribute('fill', 'url(#' + fills[i] + ci + ')'); p.setAttribute('opacity', OP[i]);
      sv.appendChild(p); wrap.appendChild(sv); return p; });
    card.prepend(wrap);
    const fit = () => { const r = wrap.getBoundingClientRect(); if (!r.width) return; const k = (r.width / 900 + r.height / 380) / 2; wrap.querySelectorAll('svg[data-b]').forEach(s => s.style.filter = 'blur(' + (s.dataset.b * k).toFixed(2) + 'px)'); };
    fit(); addEventListener('resize', fit);
    const st = { card, paths, t: Math.random() * 20, on: false, until: 0 };
    const draw = () => paths.forEach((p, i) => p.setAttribute('d', wave(W[i], st.t, i === 3 ? -14 : 0)));
    st.draw = draw; draw();
    card.addEventListener('pointerenter', () => { st.on = true; kick(); });
    card.addEventListener('focus', () => { st.on = true; kick(); });
    card.addEventListener('pointerleave', () => { st.on = false; st.until = performance.now() + 700; });
    card.addEventListener('blur', () => { st.on = false; st.until = performance.now() + 700; });
    return st;
  });
  let running = false, lastT = 0, lastDraw = 0;
  const loop = now => {
    const live = silks.filter(s => s.on || now < s.until);
    if (!live.length) { running = false; return; }
    requestAnimationFrame(loop);
    if (now - lastDraw < 33) return;
    const dt = Math.min(.1, (now - (lastT || now)) / 1000); lastT = now; lastDraw = now;
    live.forEach(s => { s.t += dt; s.draw(); });
  };
  function kick() { if (RM || running) return; running = true; lastT = 0; requestAnimationFrame(loop); }
  if (RM) return;
  /* pointer depth + small tilt */
  cards.forEach(card => {
    card.addEventListener('pointermove', e => { const r = card.getBoundingClientRect();
      card.style.setProperty('--cx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); card.style.setProperty('--cy', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
    card.addEventListener('pointerleave', () => { card.style.setProperty('--cx', 0); card.style.setProperty('--cy', 0); });
    card.querySelectorAll('[data-mx]').forEach(el => el.style.setProperty('--mx', el.dataset.mx));
  });
  /* scroll parallax (homepage factors) */
  const par = cards.flatMap(c => [...c.querySelectorAll('[data-par]')].map(el => [el, c, +el.dataset.par]).concat([[c.querySelector('.ms-svc-silk'), c, -.05]]));
  let q = false;
  const upd = () => { q = false; const h = innerHeight;
    par.forEach(([el, c, f]) => { const r = c.getBoundingClientRect(); if (r.bottom < -50 || r.top > h + 50) return; el.style.setProperty('--py', ((r.top + r.height / 2 - h / 2) * f).toFixed(1)); }); };
  addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(upd); } }, { passive: true }); addEventListener('resize', upd); upd();
})();

/* ---------- Engagement models: auto-play list (left) driving the content panel (right) ---------- */
(() => {
  const root = document.querySelector('.ms-eng'); if (!root) return;
  const tabs = [...root.querySelectorAll('.ms-eng-tab')], panels = [...root.querySelectorAll('.ms-eng-panel')];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.style.setProperty('--eng-dur', (+root.dataset.dur || 7000) + 'ms');
  let cur = 0, inView = false, hover = false, manual = false;
  const set = i => {
    cur = (i + tabs.length) % tabs.length;
    tabs.forEach((t, k) => { const on = k === cur; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      const pr = t.querySelector('.ms-eng-prog'); pr.classList.remove('x'); void pr.offsetWidth; });
    panels.forEach((p, k) => { const on = k === cur; p.classList.toggle('is-active', on); if (on) p.removeAttribute('hidden'); else p.setAttribute('hidden', ''); });
  };
  /* 15 Dec (comment): ≤991px the list becomes an accordion — each model's panel opens right under its row,
     no auto-play (content would jump), tapping a row opens it and keeps it in view */
  const MQ = matchMedia('(max-width: 991px)'), rpane = root.querySelector('.ms-eng-r');
  const place = () => { panels.forEach((p, k) => { if (MQ.matches) tabs[k].after(p); else rpane.appendChild(p); }); root.classList.toggle('is-acc', MQ.matches); play(); };
  const play = () => root.classList.toggle('is-playing', inView && !hover && !RM && !manual && !MQ.matches);
  /* UX: a picked item stays selected (full gradient line) while the user is engaged; auto-play resumes from it
     a moment after the pointer leaves the section, or after 10 s of no interaction on touch */
  let rt = 0;
  const resume = () => { clearTimeout(rt); if (!manual) return; manual = false; root.classList.remove('is-manual'); play(); };
  const later = ms => { clearTimeout(rt); rt = setTimeout(resume, ms); };
  const pick = k => { manual = true; root.classList.add('is-manual'); set(k); play();
    if (MQ.matches) { const t = tabs[cur], top = t.getBoundingClientRect().top; if (top < 72) scrollTo({ top: scrollY + top - 88, behavior: RM ? 'auto' : 'smooth' }); return; }
    if (!hover) later(10000); };
  if (RM) root.classList.add('is-static');
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => pick(k));
    t.querySelector('.ms-eng-prog').addEventListener('animationend', e => { if (!RM && !manual && e.animationName === 'msEngLine') set(cur + 1); });
    t.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); pick(cur + 1); tabs[cur].focus(); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); pick(cur - 1); tabs[cur].focus(); } });
  });
  root.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; hover = true; clearTimeout(rt); play(); });
  root.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse') return; hover = false; if (manual) later(1500); play(); });
  root.addEventListener('focusin', () => { if (root.matches(':focus-within:has(:focus-visible)')) { hover = true; clearTimeout(rt); play(); } });
  root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget)) { hover = false; if (manual) later(1500); play(); } });
  new IntersectionObserver(es => { inView = es[0].isIntersecting; play(); }, { threshold: .35 }).observe(root);
  set(0); place(); MQ.addEventListener('change', place);
})();

/* FAQ: only one answer open at a time (native name="ms-faq" + fallback for older browsers) */
/* 14 Dec: open and close are animated: the item eases to its new height while the answer fades and rises in */
(() => {
  const all = [...document.querySelectorAll('details.ms-q')];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'cubic-bezier(.22,.8,.24,1)';
  all.forEach(d => d.removeAttribute('name')); /* exclusivity handled here so the closing item can animate too */
  const run = (d, open) => {
    const sum = d.querySelector('summary'), body = d.querySelector('summary ~ *');
    if (d._anim) { d._anim.cancel(); d._anim = null; }
    if (RM) { d.open = open; return; }
    const from = d.offsetHeight;
    if (open) d.open = true;
    const to = open ? d.scrollHeight : sum.offsetHeight + parseFloat(getComputedStyle(d).borderBottomWidth || 0);
    const dur = Math.min(800, Math.max(560, Math.abs(to - from) * 2.4));
    d.classList.toggle('is-opening', open); d.classList.toggle('is-closing', !open);
    d.style.overflow = 'hidden';
    d._anim = d.animate({ height: [from + 'px', to + 'px'] }, { duration: dur, easing: EASE });
    if (body) body.animate(open ? { opacity: [0, 1], transform: ['translateY(-.5rem)', 'none'] } : { opacity: [1, 0], transform: ['none', 'translateY(-.25rem)'] },
      { duration: open ? dur : dur * .6, delay: open ? dur * .15 : 0, easing: EASE, fill: 'backwards' });
    d._anim.onfinish = () => { d._anim = null; if (!open) d.open = false; d.style.overflow = ''; d.classList.remove('is-opening', 'is-closing'); };
  };
  all.forEach(d => d.querySelector('summary').addEventListener('click', ev => {
    ev.preventDefault();
    const opening = !d.open || d.classList.contains('is-closing');
    if (opening) all.forEach(o => { if (o !== d && o.open && !o.classList.contains('is-closing')) run(o, false); });
    run(d, opening);
  }));
})();

/* Technology ecosystem: tag switcher */
document.querySelectorAll('.pg-eco').forEach(sec => {
  const tabs = [...sec.querySelectorAll('.pg-eco-tab')], pans = [...sec.querySelectorAll('.pg-eco-panel')];
  const ind = sec.querySelector('.pg-eco-ind'), bar = sec.querySelector('.pg-eco-tabs');
  const place = () => { const t = tabs.find(x => x.classList.contains('is-active')); if (!ind || !t || !t.offsetWidth) return;
    ind.style.width = t.offsetWidth + 'px'; ind.style.transform = 'translateX(' + t.offsetLeft + 'px)'; bar.classList.add('is-ready'); };
  const set = i => { tabs.forEach((t, k) => { const on = k === i; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; }); place(); tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    pans.forEach((p, k) => { const on = k === i; p.classList.toggle('is-active', on); if (on) p.removeAttribute('hidden'); else p.setAttribute('hidden', ''); }); };
  tabs.forEach((t, k) => { t.addEventListener('click', () => set(k));
    t.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); const n = (k + d + tabs.length) % tabs.length; set(n); tabs[n].focus(); } }); });
  place(); addEventListener('resize', place); if (document.fonts) document.fonts.ready.then(place);
});

/* Process timeline (A · Progress line): scroll-linked, eased; --p for the line, --s (0→1) per stage */
document.querySelectorAll('.pg-tl').forEach(tl => {
  const steps = [...tl.querySelectorAll('.pg-tl-step')], n = steps.length;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let target = 0, cur = 0, raf = 0;
  const measure = () => {
    const r = tl.getBoundingClientRect(), h = innerHeight;
    const start = h * .85, end = h * .35;                 // progress runs while the row travels from 85% to 35% of the screen
    target = Math.min(1, Math.max(0, (start - r.top) / Math.max(1, (start - end) + r.height * .5)));
  };
  const paint = v => {
    tl.style.setProperty('--p', v.toFixed(4));
    steps.forEach((st, i) => { const s = Math.min(1, Math.max(0, v * n - i + .15)); st.style.setProperty('--s', s.toFixed(3));
      st.classList.toggle('is-done', s >= 1); st.classList.toggle('is-current', s > 0 && s < 1); });
  };
  const loop = () => { cur += (target - cur) * .12; if (Math.abs(target - cur) < .0005) cur = target; paint(cur); raf = cur !== target ? requestAnimationFrame(loop) : 0; };
  const tick = () => { measure(); if (RM) { paint(target); return; } if (!raf) raf = requestAnimationFrame(loop); };
  addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); measure(); cur = target; paint(cur);
});
