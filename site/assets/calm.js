/* ENOSI ODI / CALM: iOS chrome (design/minimal, 2026-11-02). No external libraries.
 *  1. Apply modal as an iOS bottom sheet on phones: background scales back, grabber, detents, drag to dismiss.
 *  2. Compact frosted bar once the hero header scrolls away; thumb-zone CTA pill (click-only, never timed).
 * The page, the form and every reveal work with this file absent. */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phone = function () { return innerWidth < 768; };
  function q(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  document.addEventListener('touchstart', function () {}, { passive: true });
  /* ---------------- 1. bottom sheet ---------------- */
  var app = document.getElementById('app');
  var modal = document.getElementById('apply-modal');
  var card = modal && modal.querySelector('.form-card');
  if (modal && modal.parentNode !== document.body) document.body.appendChild(modal); // fixed sheet must live outside the scaled .app
  function setClip() {
    if (!app) return;
    var y = scrollY, h = innerHeight, H = app.offsetHeight;
    app.style.setProperty('--oy', (y + h * .5) + 'px');
    app.style.setProperty('--ct', y + 'px');
    app.style.setProperty('--cb', Math.max(0, H - y - h) + 'px');
  }
  var sheetY = 0, raf = 0;
  function setY(v) { sheetY = v; card.style.setProperty('--sheet-y', v.toFixed(1) + 'px'); }
  /* critically-damped-ish spring toward a target (stiffness 260, damping 28) */
  function springTo(target, v0, done) {
    cancelAnimationFrame(raf);
    if (reduce) { setY(target); if (done) done(); return; }
    var x = sheetY, v = v0 || 0, last = performance.now();
    card.classList.add('dragging');
    (function step(now) {
      var dt = Math.min(.032, (now - last) / 1000); last = now;
      var a = -260 * (x - target) - 28 * v; v += a * dt; x += v * dt;
      setY(x);
      if (Math.abs(v) < 6 && Math.abs(x - target) < .5) { setY(target); card.classList.remove('dragging'); if (done) done(); return; }
      raf = requestAnimationFrame(step);
    })(last);
  }
  function closeSheet() { var c = modal.querySelector('[data-close]'); if (c) c.click(); }
  if (modal && card) {
    new MutationObserver(function () {
      var open = modal.classList.contains('open');
      if (open) { setClip(); setY(0); }
      document.body.classList.toggle('sheet-open', open);
      if (!open) setTimeout(function () { if (!modal.classList.contains('open')) setY(0); }, 650);
    }).observe(modal, { attributes: true, attributeFilter: ['class'] });
    // drag: grabber + header always; the sheet body only when scrolled to the top and pulling down
    var startY = 0, startSheet = 0, dragging = false, lastY = 0, lastT = 0, vel = 0, armed = false;
    function down(e) {
      if (!phone()) return;
      var handle = e.target.closest('[data-grab], .steps-head');
      if (!handle && card.scrollTop > 0) return;
      if (e.target.closest('input, textarea, label, button, a')) { if (!handle) return; }
      armed = true; dragging = false; startY = lastY = e.clientY; startSheet = sheetY; lastT = performance.now(); vel = 0;
    }
    function move(e) {
      if (!armed) return;
      var dy = e.clientY - startY;
      if (!dragging) { if (dy > 6 && card.scrollTop <= 0) { dragging = true; cancelAnimationFrame(raf); card.classList.add('dragging'); try { card.setPointerCapture(e.pointerId); } catch (er) {} } else if (dy < -6 && sheetY <= 0) { armed = false; return; } else return; }
      e.preventDefault();
      var y = startSheet + dy; if (y < 0) y = y / 3; // rubber band above the large detent
      var now = performance.now(); vel = (e.clientY - lastY) / Math.max(1, now - lastT) * 1000; lastY = e.clientY; lastT = now;
      setY(y);
    }
    function up() {
      if (!armed) return; armed = false;
      if (!dragging) return; dragging = false;
      var h = card.offsetHeight, medium = Math.round(h * .42);
      var proj = sheetY + vel * .18; // project where the flick would land
      if (proj > h * .72 || (vel > 1400 && sheetY > 40)) { springTo(h + 40, vel, function () { closeSheet(); }); }
      else if (proj > medium * .55) springTo(medium, vel);
      else springTo(0, vel);
    }
    card.addEventListener('pointerdown', down);
    card.addEventListener('pointermove', move, { passive: false });
    card.addEventListener('pointerup', up); card.addEventListener('pointercancel', up);
    // tapping the grabber toggles between detents, like iOS
    var grab = card.querySelector('[data-grab]');
    if (grab) grab.addEventListener('click', function () { if (!phone()) return; springTo(sheetY > 10 ? 0 : Math.round(card.offsetHeight * .42), 0); });
    card.style.touchAction = 'pan-y';
  }

  /* ---------------- 2. compact bar + thumb-zone CTA ---------------- */
  var navbar = document.getElementById('navbar'), dock = document.getElementById('dock');
  var heroHead = document.querySelector('.hero .top'), heroCta = document.querySelector('[data-section="cta-primary"] .btn');
  var vis = { head: true, cta: true, mid: false, fin: false };
  function sync() {
    if (navbar) { var on = !vis.head; navbar.classList.toggle('on', on); navbar.setAttribute('aria-hidden', on ? 'false' : 'true'); q('a', navbar).forEach(function (a) { a.tabIndex = on ? 0 : -1; }); }
    if (dock) { var d = !vis.cta && !vis.mid && !vis.fin; dock.classList.toggle('on', d); dock.setAttribute('aria-hidden', d ? 'false' : 'true'); q('a', dock).forEach(function (a) { a.tabIndex = d ? 0 : -1; }); }
  }
  if ('IntersectionObserver' in window) {
    var watch = function (el, key, margin) { if (!el) return; new IntersectionObserver(function (es) { es.forEach(function (e) { vis[key] = e.isIntersecting; }); sync(); }, { rootMargin: margin || '0px' }).observe(el); };
    watch(heroHead, 'head', '-4px 0px 0px 0px');
    watch(heroCta, 'cta');
    watch(document.querySelector('[data-section="cta-mid"] .btn'), 'mid');
    watch(document.querySelector('[data-section="cta-final"] .btn'), 'fin');
    var bands = q('main > section');
    var bandIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && navbar) navbar.classList.toggle('dark', e.target.classList.contains('navy')); });
    }, { rootMargin: '-50px 0px -92% 0px' });
    bands.forEach(function (b) { bandIO.observe(b); });
  }
})();
/* gentle tilt on the what-you-get items (fine pointers only, 3deg max) */
(function () {
  if (!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  [].slice.call(document.querySelectorAll('[data-tilt] article')).forEach(function (el) {
    el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = 'perspective(900px) rotateX(' + (-y * 3).toFixed(2) + 'deg) rotateY(' + (x * 3).toFixed(2) + 'deg)'; });
    el.addEventListener('pointerleave', function () { el.style.transform = ''; });
  });
})();
