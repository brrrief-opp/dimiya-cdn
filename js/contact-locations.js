/* DIMIYA Tech — Contact page "Our offices": Webflow Tabs markup (w-tabs) + live clocks + a dotted world map
   that flies to the selected office. The map is decorative (aria-hidden); the tabs carry all the information. */
(function () {
  'use strict';
  var root = document.getElementById('ctLoc'), map = document.getElementById('ctMap');
  if (!root) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tabs = $$('.ct-loc-tab', root), panes = $$('.ct-loc-pane', root), pill = $('.ct-loc-pill', root);
  var OPEN = 8, CLOSE = 18, cur = 0;

  /* ---------- time helpers ---------- */
  function zoned(tz, d) {
    var p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
    var asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute);
    return { h: +p.hour, m: +p.minute, wd: p.weekday, off: Math.round((asUTC - Math.floor(d / 60000) * 60000) / 60000) };
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function diffText(min) {
    if (!min) return 'Same time as you';
    var a = Math.abs(min), h = Math.floor(a / 60), m = a % 60;
    return (h ? h + ' h' : '') + (h && m ? ' ' : '') + (m ? m + ' min' : '') + (min > 0 ? ' ahead of you' : ' behind you');
  }

  /* ---------- map ---------- */
  var M = null;
  if (map && window.DMY_WORLD_DOTS) {
    var NS = 'http://www.w3.org/2000/svg', svg = $('svg', map), zoom = $('.ct-map-zoom', map), arcs = $('.ct-map-arcs', map), pinsBox = $('.ct-map-pins', map);
    $('.ct-map-land', map).setAttribute('d', window.DMY_WORLD_DOTS);
    var defs = document.createElementNS(NS, 'defs');
    defs.innerHTML = '<linearGradient id="ctArcGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF9500"/><stop offset=".53" stop-color="#EF0091"/><stop offset="1" stop-color="#0094FF"/></linearGradient>';
    svg.insertBefore(defs, svg.firstChild);
    var pts = tabs.map(function (t) { return { x: +t.getAttribute('data-lon') + 180, y: 90 - +t.getAttribute('data-lat'), name: t.getAttribute('data-w-tab'), lat: +t.getAttribute('data-lat'), lon: +t.getAttribute('data-lon') }; });
    var pins = pts.map(function (p, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'ct-pin'; b.tabIndex = -1;
      b.innerHTML = '<span class="ct-pin-dot"></span><span class="ct-pin-label"></span>';
      b.addEventListener('click', function () { select(i); });
      pinsBox.appendChild(b); return b;
    });
    var WORLD = { cx: 180, cy: 90, k: 1 };
    var cam = { cx: WORLD.cx, cy: WORLD.cy, k: WORLD.k }, anim = null, world = false;
    var W = 0, H = 0, S = 1, OX = 0, OY = 0, hudBtn = $('[data-world]', map);
    var measure = function () { W = map.clientWidth; H = map.clientHeight; S = Math.min(W / 360, H / 180); OX = (W - 360 * S) / 2; OY = (H - 180 * S) / 2; };
    var render = function () {
      if (hudBtn) hudBtn.hidden = cam.k < 1.02 && Math.abs(cam.cx - WORLD.cx) < 1 && Math.abs(cam.cy - WORLD.cy) < 1;
      zoom.setAttribute('transform', 'translate(' + (180 - cam.k * cam.cx).toFixed(3) + ' ' + (90 - cam.k * cam.cy).toFixed(3) + ') scale(' + cam.k.toFixed(4) + ')');
      pts.forEach(function (p, i) {
        var x = OX + S * (180 + cam.k * (p.x - cam.cx)), y = OY + S * (90 + cam.k * (p.y - cam.cy));
        pins[i].style.left = x.toFixed(1) + 'px'; pins[i].style.top = y.toFixed(1) + 'px';
      });
    };
    var drawArcs = function (from) {
      var a = pts[from];
      arcs.innerHTML = pts.map(function (b, i) {
        if (i === from) return '';
        var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, d = Math.hypot(b.x - a.x, b.y - a.y);
        return '<path class="ct-map-arc" d="M' + a.x + ' ' + a.y + 'Q' + mx.toFixed(1) + ' ' + (my - d * .32).toFixed(1) + ' ' + b.x + ' ' + b.y + '"/>';
      }).join('');
    };
    var fly = function (to) {
      if (anim) cancelAnimationFrame(anim);
      var from = { cx: cam.cx, cy: cam.cy, k: cam.k }, dist = Math.hypot(to.cx - from.cx, to.cy - from.cy);
      var dur = RM ? 0 : 900 + Math.min(700, dist * 4), t0 = performance.now(), bump = Math.min(.5, dist / 260);
      var step = function (now) {
        var t = dur ? Math.min(1, (now - t0) / dur) : 1, e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        cam.cx = from.cx + (to.cx - from.cx) * e; cam.cy = from.cy + (to.cy - from.cy) * e;
        cam.k = (from.k + (to.k - from.k) * e) * (1 - bump * Math.sin(Math.PI * e));
        render(); if (t < 1) anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    };
    M = {
      go: function (i) {
        pins.forEach(function (b, k) { b.classList.toggle('is-active', k === i); });
        drawArcs(i);
        // full world stays in view; if the visitor has zoomed in, pan to the office at the current zoom
        if (cam.k > 1.05) { var to = { cx: pts[i].x, cy: pts[i].y, k: cam.k }; fly(to); }
      },
      label: function (i, time) {
        var l = $('.ct-pin-label', pins[i]);
        l.innerHTML = i === cur ? '<b>' + pts[i].name + '</b><span>' + time + '</span>' : pts[i].name;
      }
    };
    hudBtn.addEventListener('click', function () { fly(WORLD); });

    /* ---------- drag to pan, +/- and ctrl/⌘-wheel or pinch to zoom ---------- */
    var KMIN = 1, KMAX = 7;
    var clampCam = function () {
      var hw = 180 / cam.k, hh = 90 / cam.k;
      cam.cx = Math.max(hw * .6, Math.min(360 - hw * .6, cam.cx));
      cam.cy = Math.max(Math.min(hh * .6, 90), Math.min(Math.max(180 - hh * .6, 90), cam.cy));
    };
    var stopFly = function () { if (anim) { cancelAnimationFrame(anim); anim = null; } };
    var drag = null;
    map.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || e.target.closest('button, a')) return;
      stopFly(); drag = { x: e.clientX, y: e.clientY, cx: cam.cx, cy: cam.cy, id: e.pointerId, moved: false };
      map.classList.add('is-dragging');
    });
    addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 3) { drag.moved = true; try { map.setPointerCapture(drag.id); } catch (er) {} }
      if (!drag.moved) return;
      cam.cx = drag.cx - dx / (S * cam.k); cam.cy = drag.cy - dy / (S * cam.k); clampCam(); render();
    });
    var endDrag = function () { if (drag) { drag = null; map.classList.remove('is-dragging'); } };
    addEventListener('pointerup', endDrag); addEventListener('pointercancel', endDrag);
    var zoomAt = function (f, px, py) {
      stopFly();
      var k2 = Math.max(KMIN, Math.min(KMAX, cam.k * f)); if (k2 === cam.k) return;
      if (px != null) { // keep the point under the cursor fixed
        var ux = (px - OX) / S - 180, uy = (py - OY) / S - 90;
        cam.cx += ux / cam.k - ux / k2; cam.cy += uy / cam.k - uy / k2;
      }
      cam.k = k2; clampCam(); render();
    };
    map.addEventListener('wheel', function (e) {
      if (!(e.ctrlKey || e.metaKey)) return; // plain wheel keeps scrolling the page
      e.preventDefault(); var r = map.getBoundingClientRect();
      zoomAt(Math.exp(-e.deltaY * .0035), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    $$('[data-zoom]', map).forEach(function (b) {
      b.addEventListener('click', function () {
        var to = { cx: cam.cx, cy: cam.cy, k: Math.max(KMIN, Math.min(KMAX, cam.k * (+b.getAttribute('data-zoom') > 0 ? 1.6 : 1 / 1.6))) };
        fly(to);
      });
    });
    measure(); render();
    if (window.ResizeObserver) new ResizeObserver(function () { measure(); render(); }).observe(map);
  }

  /* ---------- clocks ---------- */
  function tick() {
    var now = new Date(), me = -now.getTimezoneOffset();
    tabs.forEach(function (t, i) {
      var z; try { z = zoned(t.getAttribute('data-tz'), now); } catch (e) { return; }
      var open = z.wd !== 'Sat' && z.wd !== 'Sun' && z.h >= OPEN && z.h < CLOSE, hm = pad(z.h) + ':' + pad(z.m);
      $('time', t).textContent = hm; t.classList.toggle('is-open', open); t.__diff = z.off - me;
      var p = panes[i]; if (p) {
        var st = $('[data-status]', p); st.textContent = open ? 'Open now' : 'Closed · 24/7 desk on'; st.classList.toggle('is-open', open);
        var dt = $('[data-time]', p); if (dt) dt.textContent = hm; $('[data-diff]', p).textContent = diffText(z.off - me);
      }
      if (M) M.label(i, hm);
    });
  }

  /* ---------- tabs ---------- */
  function movePill() {
    var c = tabs[cur]; if (!c || !pill) return;
    pill.style.width = c.offsetWidth + 'px'; pill.style.height = c.offsetHeight + 'px';
    pill.style.transform = 'translate(' + c.offsetLeft + 'px,' + c.offsetTop + 'px)';
  }
  function select(i, focus, noFly) {
    cur = i;
    tabs.forEach(function (t, k) {
      var on = k === i; t.classList.toggle('w--current', on); t.setAttribute('aria-selected', on); t.setAttribute('tabindex', on ? '0' : '-1');
      if (panes[k]) panes[k].classList.toggle('w--tab-active', on);
    });
    movePill(); tick();
    if (M && !noFly) M.go(i);
    root.dispatchEvent(new CustomEvent('ct:office', { detail: i }));
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.id = 'ctLocTab' + i; t.setAttribute('aria-controls', 'ctLocPane' + i); t.setAttribute('href', '#ctLocPane' + i);
    if (panes[i]) { panes[i].id = 'ctLocPane' + i; panes[i].setAttribute('aria-labelledby', t.id); }
    t.addEventListener('click', function (e) { e.preventDefault(); select(i); });
    t.addEventListener('keydown', function (e) {
      var n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (n) { e.preventDefault(); select((i + n + tabs.length) % tabs.length, true); }
      else if (e.key === 'Home') { e.preventDefault(); select(0, true); }
      else if (e.key === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
    });
  });

  tick();
  // Open on the office closest to the visitor's own time zone; the map starts on the whole world and flies there when seen.
  var best = 0; tabs.forEach(function (t, i) { if (Math.abs(t.__diff || 0) < Math.abs(tabs[best].__diff || 0)) best = i; });
  select(best, false, true);
  if (M) M.go(best);
  requestAnimationFrame(function () { root.classList.add('is-ready'); });
  addEventListener('resize', movePill);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);
  setInterval(tick, 15000);

  /* ---------- map / photo switch ---------- */
  var media = document.getElementById('ctMedia');
  if (media) {
    var btns = $$('[data-view-btn]', media), vpill = $('.ct-view-pill', media), photos = $$('.ct-photo', media);
    var placePill = function () { var b = btns.filter(function (x) { return x.classList.contains('is-active'); })[0]; if (!b || !vpill) return; vpill.style.width = b.offsetWidth + 'px'; vpill.style.transform = 'translateX(' + b.offsetLeft + 'px)'; };
    var setView = function (v) {
      media.setAttribute('data-view', v);
      btns.forEach(function (b) { var on = b.getAttribute('data-view-btn') === v; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on); });
      placePill();
    };
    var showPhoto = function (i) { var name = tabs[i] && tabs[i].getAttribute('data-w-tab'); photos.forEach(function (f) { f.classList.toggle('is-active', f.getAttribute('data-office') === name); }); };
    btns.forEach(function (b) { b.addEventListener('click', function () { setView(b.getAttribute('data-view-btn')); }); });
    root.addEventListener('ct:office', function (e) { showPhoto(e.detail); });
    showPhoto(cur); placePill();
    addEventListener('resize', placePill);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(placePill);
  }
})();
