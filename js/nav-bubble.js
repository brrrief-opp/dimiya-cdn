/* DIMIYA Tech — sliding "bubble" highlights: main navbar hover + Insights category pills. No text animation. */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function place(b, el, instant) {
    if (!el) return;
    if (instant || reduce) b.classList.add('is-instant');
    b.style.width = el.offsetWidth + 'px';
    b.style.height = el.offsetHeight + 'px';
    b.style.transform = 'translate3d(' + el.offsetLeft + 'px,' + el.offsetTop + 'px,0)';
    if (instant || reduce) { b.offsetWidth; b.classList.remove('is-instant'); }
  }
  // offsetLeft/Top must be measured against the bubble's container
  function rel(el, box) {
    var r = el.getBoundingClientRect(), c = box.getBoundingClientRect();
    return { offsetLeft: r.left - c.left + box.scrollLeft, offsetTop: r.top - c.top + box.scrollTop, offsetWidth: r.width, offsetHeight: r.height };
  }

  /* ---------- navbar ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.nav-menu'), function (menu) {
    var links = menu.querySelectorAll('.nav-link'); if (!links.length) return;
    var b = document.createElement('span'); b.className = 'nav-bubble'; b.setAttribute('aria-hidden', 'true'); menu.insertBefore(b, menu.firstChild);
    var shown = false;
    function to(l) { place(b, rel(l, menu), !shown); shown = true; b.classList.add('is-on'); }
    function off() { shown = false; b.classList.remove('is-on'); }
    Array.prototype.forEach.call(links, function (l) {
      l.addEventListener('mouseenter', function () { to(l); });
      l.addEventListener('focus', function () { if (l.matches(':focus-visible')) to(l); });
      l.addEventListener('blur', off);
    });
    // while a mega menu is open, keep the bubble on its trigger; drop it when the menu closes
    menu.addEventListener('mouseleave', function () { var t = menu.querySelector('.mm-trigger.is-open'); if (t) to(t); else off(); });
    menu.addEventListener('mm:close', function () { if (!menu.matches(':hover')) off(); });
  });

  /* ---------- Insights category pills ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.blog-tabs-inner'), function (box) {
    var tabs = box.querySelectorAll('.blog-tab'); if (!tabs.length) return;
    var act = document.createElement('span'); act.className = 'blog-tab-bubble is-active-bubble'; act.setAttribute('aria-hidden', 'true');
    var hov = document.createElement('span'); hov.className = 'blog-tab-bubble is-hover-bubble'; hov.setAttribute('aria-hidden', 'true');
    box.insertBefore(hov, box.firstChild); box.insertBefore(act, box.firstChild); box.classList.add('has-bubble');
    var cur = box.querySelector('.blog-tab.is-active') || tabs[0], hShown = false;
    function sync() { place(act, rel(cur, box), true); act.classList.add('is-on'); }
    sync(); addEventListener('resize', sync); if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
    Array.prototype.forEach.call(tabs, function (t) {
      t.addEventListener('mouseenter', function () { if (t === cur) { hov.classList.remove('is-on'); hShown = false; return; } place(hov, rel(t, box), !hShown); hShown = true; hov.classList.add('is-on'); });
      t.addEventListener('click', function (e) {
        if (t === cur || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        e.preventDefault(); hov.classList.remove('is-on');
        cur.classList.remove('is-active'); cur.removeAttribute('aria-current'); cur = t; t.classList.add('is-active');
        place(act, rel(t, box), false);
        var href = t.getAttribute('href'); setTimeout(function () { location.href = href; }, reduce ? 0 : 320);
      });
    });
    box.addEventListener('mouseleave', function () { hShown = false; hov.classList.remove('is-on'); });
  });

  /* ---------- Client Stories / explorer pills: hover bubble flows between pills (active pill keeps its own indicator) ---------- */
  function pillHover(box) {
    if (box.querySelector('.cs-pill-hov')) return;
    var hov = document.createElement('span'); hov.className = 'cs-pill-hov'; hov.setAttribute('aria-hidden', 'true');
    box.insertBefore(hov, box.firstChild);
    var shown = false;
    box.addEventListener('mouseover', function (e) {
      var t = e.target.closest && e.target.closest('.cs-pill'); if (!t || !box.contains(t)) return;
      if (t.classList.contains('is-on')) { hov.classList.remove('is-on'); shown = false; return; }
      place(hov, rel(t, box), !shown); shown = true; hov.classList.add('is-on');
    });
    box.addEventListener('click', function () { hov.classList.remove('is-on'); shown = false; });
    box.addEventListener('mouseleave', function () { hov.classList.remove('is-on'); shown = false; });
  }
  function initPills() { Array.prototype.forEach.call(document.querySelectorAll('.cs-pills'), pillHover); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPills); else initPills();
  setTimeout(initPills, 600);
})();
