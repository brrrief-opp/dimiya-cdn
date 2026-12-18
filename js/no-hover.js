/* RULE #1 (15 Dec): no hover effects on mobile — anywhere on the site.
   "Mobile" = a touch screen without a real hover pointer, or a viewport ≤ 767px.
   Hover is allowed only where this matches: (hover: hover) and (pointer: fine) and (min-width: 768px).

   How it is enforced (loaded first in <head> on every page, before any other script):
   1. CSS: every rule with :hover — in all stylesheets, inline <style> and styles injected later by JS —
      is moved inside @media (hover: hover) and (pointer: fine) and (min-width: 768px).
      Mixed selectors ("a:hover, a:focus-visible") are split, so focus styles stay everywhere.
   2. JS: mouseenter / mouseover / mouseleave / mouseout and pointer- equivalents are ignored
      on mobile, so scripted hover effects (tilts, magnets, previews, hover menus) never fire there.
   New code needs nothing special: write :hover as usual and this file keeps it off mobile.
   In Webflow: put hover states inside the same media query (custom code) or use this script as-is. */
(function () {
  var Q = '(hover: hover) and (pointer: fine) and (min-width: 768px)';
  var mq = window.matchMedia ? window.matchMedia(Q) : { matches: true };
  var HOVER_EVENTS = { mouseenter: 1, mouseover: 1, mouseleave: 1, mouseout: 1, pointerenter: 1, pointerover: 1, pointerleave: 1, pointerout: 1 };

  /* ---------- 1. JS hover events: ignored on mobile ---------- */
  var ET = window.EventTarget && EventTarget.prototype;
  if (ET && !ET.__noHover) {
    ET.__noHover = true;
    var add = ET.addEventListener, rem = ET.removeEventListener, wraps = new WeakMap();
    var wrap = function (fn) {
      if (!fn) return fn;
      var w = wraps.get(fn);
      if (!w) {
        w = function (e) {
          if (!mq.matches) return;
          return typeof fn === 'function' ? fn.apply(this, arguments) : fn.handleEvent(e);
        };
        wraps.set(fn, w);
      }
      return w;
    };
    ET.addEventListener = function (type, fn, opts) {
      return add.call(this, type, HOVER_EVENTS[type] ? wrap(fn) : fn, opts);
    };
    ET.removeEventListener = function (type, fn, opts) {
      return rem.call(this, type, HOVER_EVENTS[type] && fn ? (wraps.get(fn) || fn) : fn, opts);
    };
  }

  /* ---------- 2. CSS :hover rules: only inside the desktop media query ---------- */
  var MARK = '/*no-hover*/';
  function splitSelectors(sel) {
    var out = [], depth = 0, cur = '';
    for (var i = 0; i < sel.length; i++) {
      var c = sel[i];
      if (c === '(' || c === '[') depth++;
      else if (c === ')' || c === ']') depth--;
      if (c === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += c;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  function fixList(list, owner) {
    if (!list) return;
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      if (r.type === 1 && r.selectorText && r.selectorText.indexOf(':hover') !== -1) {
        var parts = splitSelectors(r.selectorText);
        var hov = parts.filter(function (p) { return p.indexOf(':hover') !== -1; });
        var rest = parts.filter(function (p) { return p.indexOf(':hover') === -1; });
        var body = r.cssText.slice(r.cssText.indexOf('{'));
        var wrapped = '@media ' + Q + ' { ' + MARK + hov.join(', ') + ' ' + body + ' }';
        try {
          if (rest.length) { r.selectorText = rest.join(', '); owner.insertRule(wrapped, i + 1); i++; }
          else { owner.deleteRule(i); owner.insertRule(wrapped, i); }
        } catch (e) {}
        continue;
      }
      if (r.type === 4 && r.conditionText && r.conditionText.indexOf('hover: hover') !== -1 && r.conditionText.indexOf('768px') !== -1) continue;
      if (r.cssRules) fixList(r.cssRules, r);
    }
  }
  var done = new WeakSet();
  function fixSheet(s) {
    if (done.has(s)) return;
    var rules; try { rules = s.cssRules; } catch (e) { return; } /* cross-origin (fonts) */
    if (!rules) return;
    done.add(s);
    fixList(rules, s);
  }
  function fixAll() { for (var i = 0; i < document.styleSheets.length; i++) fixSheet(document.styleSheets[i]); }

  /* sheets load at different times: fix each as it arrives, and anything injected later */
  document.addEventListener('load', function (e) { if (e.target && e.target.sheet) fixSheet(e.target.sheet); }, true);
  var mo = new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      m.addedNodes.forEach(function (n) {
        if (n.nodeName === 'STYLE' && n.sheet) fixSheet(n.sheet);
        else if (n.nodeName === 'LINK' && n.sheet) fixSheet(n.sheet);
      });
      if (m.type === 'characterData' || (m.target && m.target.nodeName === 'STYLE')) {
        var st = m.target.nodeName === 'STYLE' ? m.target : m.target.parentNode;
        if (st && st.sheet) { done.delete(st.sheet); fixSheet(st.sheet); }
      }
    });
  });
  mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  document.addEventListener('DOMContentLoaded', fixAll);
  window.addEventListener('load', fixAll);
  fixAll();
})();
