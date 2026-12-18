/*
  Плавный скролл страницы с кастомным скроллбаром и управлением блокировкой.

  - Заменяет нативную прокрутку колесом на плавную инерционную.
  - Прячет системный скроллбар и показывает свой тонкий ползунок справа,
    который появляется при прокрутке и исчезает через паузу. Ползунок можно тянуть.
  - Внутренние блоки со своим скроллом (textarea, модалки, меню) прокручиваются
    плавно; когда блок упирается в край, прокрутка переходит на страницу.
  - Горизонтальная прокрутка (тачпад, Shift+колесо) остаётся нативной — слайдеры работают.
  - Учитывает настройку системы «уменьшить движение» (prefers-reduced-motion).

  Включение / выключение скролла через атрибут на любом элементе (по клику):
    data-scroll="stop"    — выключить скролл (синонимы: off, disable)
    data-scroll="start"   — включить скролл  (синонимы: on, enable)
    data-scroll="toggle"  — переключить

  Атрибут data-scroll-locked на <html> или <body> — страница стартует с выключенным скроллом.

  Управление из JS: smoothScroll.stop(), smoothScroll.start(), smoothScroll.toggle(), smoothScroll.isLocked()
  Событие при смене состояния: window 'scrolllock', в e.detail.locked — true / false.

  Настройки в начале скрипта:
    HIDE_DELAY — через сколько мс без прокрутки скрыть ползунок
    SMOOTH     — плавность (меньше = мягче)
    WHEEL_MULT — скорость колеса
    PAD_REM    — отступ ползунка сверху и снизу, в rem
    EDGE       — ширина зоны у правого края (px): навели мышь — ползунок появляется
*/
(function () {
    var HIDE_DELAY = 1500;
    var SMOOTH = 5;
    var WHEEL_MULT = 1;
    var PAD_REM = 2;
    var EDGE = 16;

    function init() {
      var root = document.documentElement;

      var sb = document.createElement('div');
      sb.id = 'custom-sb';
      sb.setAttribute('aria-hidden', 'true');
      var thumb = document.createElement('div');
      thumb.id = 'custom-sb-thumb';
      sb.appendChild(thumb);
      document.body.appendChild(sb);

      function pickScroller() {
        var se = document.scrollingElement || document.documentElement;
        if (se.scrollHeight - se.clientHeight > 1) return se;
        var b = document.body;
        if (b.scrollHeight - b.clientHeight > 1) return b;
        return se;
      }
      var scroller = pickScroller();

      var maxScroll = 0, vh = 0, thumbH = 0, pad = 0, track = 1;
      function measure() {
        scroller = pickScroller();
        maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
        vh = window.innerHeight;
        pad = PAD_REM * parseFloat(getComputedStyle(root).fontSize);
        thumbH = thumb.offsetHeight;
        track = Math.max(1, vh - thumbH - pad * 2);
      }

      function render(pos) {
        if (maxScroll <= 1) { sb.style.display = 'none'; return; }
        sb.style.display = '';
        var p = Math.min(1, Math.max(0, pos / maxScroll));
        thumb.style.transform = 'translate3d(0,' + (pad + p * track) + 'px,0)';
      }

      var reduce = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      var locked = false;
      var current = 0, target = 0, animating = false, last = 0;
      var hideTimer = null, dragging = false, hovering = false, nearEdge = false;
      var prevBehavior = '';

      function startAnim() {
        if (animating) return;
        animating = true;
        prevBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto'; // иначе CSS scroll-behavior:smooth борется с анимацией
        last = performance.now();
        requestAnimationFrame(loop);
      }
      function stopAnim() {
        if (!animating) return;
        animating = false;
        root.style.scrollBehavior = prevBehavior;
        current = target = scroller.scrollTop;
      }

      function lock() {
        if (locked) return;
        stopAnim();
        locked = true;
        dragging = false;
        sb.classList.remove('dragging');
        root.classList.remove('sb-dragging');
        root.classList.add('scroll-locked');
        sb.classList.remove('visible');
        window.dispatchEvent(new CustomEvent('scrolllock', { detail: { locked: true } }));
      }

      function unlock() {
        if (!locked) return;
        locked = false;
        root.classList.remove('scroll-locked');
        measure();
        current = target = scroller.scrollTop;
        render(current);
        window.dispatchEvent(new CustomEvent('scrolllock', { detail: { locked: false } }));
      }

      function toggle() { locked ? unlock() : lock(); }

      document.addEventListener('click', function (e) {
        var el = e.target.closest && e.target.closest('[data-scroll]');
        if (el) {
          var v = (el.getAttribute('data-scroll') || '').trim().toLowerCase();
          if (v === 'stop' || v === 'off' || v === 'disable') lock();
          else if (v === 'start' || v === 'on' || v === 'enable') unlock();
          else if (v === 'toggle' || v === '') toggle();
        }
        // клик по якорной ссылке во время инерции — отдаём прокрутку браузеру/Webflow
        if (e.target.closest && e.target.closest('a[href*="#"]')) stopAnim();
      });

      window.smoothScroll = {
        stop: lock,
        start: unlock,
        toggle: toggle,
        isLocked: function () { return locked; }
      };

      function loop(now) {
        if (!animating) return;
        var dt = Math.min(0.05, (now - last) / 1000);
        last = now;

        var diff = target - current;
        if (Math.abs(diff) < 0.5) {
          current = target;
          scroller.scrollTop = current;
          render(current);
          stopAnim();
          return;
        }
        current += diff * (1 - Math.exp(-SMOOTH * dt));
        scroller.scrollTop = current;
        render(current);
        requestAnimationFrame(loop);
      }

      var inner = { el: null, current: 0, target: 0, animating: false, last: 0 };

      function innerLoop(now) {
        if (!inner.animating || !inner.el) return;
        var dt = Math.min(0.05, (now - inner.last) / 1000);
        inner.last = now;

        var diff = inner.target - inner.current;
        if (Math.abs(diff) < 0.5) {
          inner.current = inner.target;
          inner.animating = false;
        } else {
          inner.current += diff * (1 - Math.exp(-SMOOTH * dt));
        }
        inner.el.scrollTop = inner.current;
        if (inner.animating) requestAnimationFrame(innerLoop);
      }

      // Ближайший блок со своим вертикальным скроллом, который ещё может прокрутиться в сторону dy
      function getScrollableParent(el, dy) {
        while (el && el !== document.body && el !== document.documentElement) {
          if (el !== scroller && el.nodeType === 1) {
            var oy = getComputedStyle(el).overflowY;
            if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 1) {
              if (dy === undefined) return el;
              var pos = (inner.el === el && inner.animating) ? inner.target : el.scrollTop;
              var max = el.scrollHeight - el.clientHeight;
              if ((dy < 0 && pos > 0.5) || (dy > 0 && pos < max - 0.5)) return el;
            }
          }
          el = el.parentNode;
        }
        return null;
      }

      window.addEventListener('wheel', function (e) {
        if (e.ctrlKey || e.defaultPrevented) return;

        var dy = e.deltaY;
        if (e.deltaMode === 1) dy *= 32;
        else if (e.deltaMode === 2) dy *= window.innerHeight;

        // горизонтальная прокрутка и Shift+колесо — нативно (слайдеры, таблицы)
        var horizontal = e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY);

        var box = getScrollableParent(e.target, horizontal ? undefined : dy);

        if (locked && !box) { e.preventDefault(); return; }
        if (reduce || horizontal || !dy) return;

        if (box) {
          e.preventDefault();
          if (inner.el !== box || !inner.animating) {
            inner.el = box;
            inner.current = inner.target = box.scrollTop;
          }
          var boxMax = box.scrollHeight - box.clientHeight;
          inner.target = Math.min(boxMax, Math.max(0, inner.target + dy * WHEEL_MULT));
          if (!inner.animating) {
            inner.animating = true;
            inner.last = performance.now();
            requestAnimationFrame(innerLoop);
          }
          return;
        }

        if (!animating) measure();
        if (maxScroll <= 1) return;

        e.preventDefault();

        if (!animating) {
          current = target = scroller.scrollTop;
        }
        target = Math.min(maxScroll, Math.max(0, target + dy * WHEEL_MULT));

        show();
        startAnim();
      }, { passive: false });

      window.addEventListener('touchmove', function (e) {
        if (locked && !getScrollableParent(e.target)) e.preventDefault();
      }, { passive: false });

      var SCROLL_KEYS = { ' ': 1, 'PageUp': 1, 'PageDown': 1, 'Home': 1, 'End': 1, 'ArrowUp': 1, 'ArrowDown': 1 };
      window.addEventListener('keydown', function (e) {
        if (!SCROLL_KEYS[e.key]) return;
        var t = e.target;
        if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
        if (getScrollableParent(t)) return;
        if (locked) { e.preventDefault(); return; }
        stopAnim(); // клавиши прокручивают нативно — не мешаем им инерцией
      });

      function show() {
        if (locked) return;
        sb.classList.add('visible');
        clearTimeout(hideTimer);
        hideTimer = setTimeout(function () {
          if (!dragging && !hovering && !nearEdge) sb.classList.remove('visible');
        }, HIDE_DELAY);
      }

      var startY = 0, startScroll = 0;
      thumb.addEventListener('pointerdown', function (e) {
        if (locked || e.button !== 0) return;
        stopAnim();
        dragging = true;
        sb.classList.add('dragging');
        root.classList.add('sb-dragging');
        measure();
        startY = e.clientY;
        startScroll = scroller.scrollTop;
        thumb.setPointerCapture(e.pointerId);
        show();
        e.preventDefault();
      });
      thumb.addEventListener('pointermove', function (e) {
        if (locked || !thumb.hasPointerCapture(e.pointerId)) return;
        var ratio = maxScroll / track;
        var y = Math.min(maxScroll, Math.max(0, startScroll + (e.clientY - startY) * ratio));
        scroller.scrollTop = y;
        current = target = y;
        render(y);
      });
      function endDrag(e) {
        dragging = false;
        sb.classList.remove('dragging');
        root.classList.remove('sb-dragging');
        if (thumb.hasPointerCapture(e.pointerId)) thumb.releasePointerCapture(e.pointerId);
        show();
      }
      thumb.addEventListener('pointerup', endDrag);
      thumb.addEventListener('pointercancel', endDrag);
      thumb.addEventListener('mouseenter', function () { hovering = true; show(); });
      thumb.addEventListener('mouseleave', function () { hovering = false; show(); });

      // мышь у правого края — сразу показываем ползунок, пока она там
      document.addEventListener('mousemove', function (e) {
        var near = !locked && e.clientX >= root.clientWidth - EDGE;
        if (near === nearEdge) return;
        nearEdge = near;
        if (near) { measure(); render(scroller.scrollTop); }
        show();
      }, { passive: true });
      document.addEventListener('mouseout', function (e) {
        if (!e.relatedTarget && nearEdge) { nearEdge = false; show(); }
      });

      // одного слушателя в фазе захвата хватает и для документа, и для вложенных блоков
      document.addEventListener('scroll', function (e) {
        var t = e.target;
        if (t !== document && t !== scroller &&
            t !== document.body && t !== document.documentElement) return;

        if (!animating) {
          current = target = scroller.scrollTop;
          render(current);
        }
        show();
      }, { passive: true, capture: true });

      var rmPending = false;
      function remeasure() {
        if (rmPending) return;
        rmPending = true;
        requestAnimationFrame(function () {
          rmPending = false;
          measure();
          if (target > maxScroll) target = maxScroll;
          if (!animating) render(scroller.scrollTop);
        });
      }
      window.addEventListener('resize', remeasure);
      window.addEventListener('load', remeasure);
      if (window.ResizeObserver) new ResizeObserver(remeasure).observe(document.body);

      measure();
      render(scroller.scrollTop);

      if (root.hasAttribute('data-scroll-locked') || document.body.hasAttribute('data-scroll-locked')) lock();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  })();
