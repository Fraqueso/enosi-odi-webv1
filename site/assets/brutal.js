/* ENOSI ODI / BRUTAL: iOS chrome + Lottie + GSAP layer (design/brutalist spike, 2026-11-02)
 * Progressive: the page, the form and every reveal work with this file absent. Here:
 *  1. Apply modal presented as an iOS bottom sheet: background scales back, grabber, detents, drag to dismiss (spring release).
 *  2. Compact nav bar once the large title scrolls away; thumb-zone CTA pill (click-only, never timed).
 *  3. Lottie stages (each plays to a resting final frame; the dial runs twice and parks on 11:00) (lottie_light from cdnjs, lazy, only near the viewport). Data from assets/lottie/lottie-data.js.
 *  4. GSAP + ScrollTrigger (cdnjs, after load + idle, skipped for reduced motion): scrubbed habitat stack, slab pours, parallax.
 */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  var phone = function () { return innerWidth < 768; };
  function q(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  var me = document.currentScript || q('script[src*="brutal.js"]')[0];
  var BASE = me && me.src ? me.src.replace(/brutal\.js.*$/, '') : 'assets/';
  function load(src) {
    return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.async = true; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  }
  document.addEventListener('touchstart', function () {}, { passive: true }); // enables :active press states on iOS Safari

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
  var navbar = document.getElementById('navbar'), dock = document.getElementById('dock'), lvlEl = document.getElementById('nb-lvl');
  var heroHead = document.querySelector('.hero .sheet'), heroCta = document.querySelector('[data-section="cta-primary"] .btn');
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
    // current floor under the bar: level number + bar material (light/dark concrete)
    var floors = q('main > section');
    var floorIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var i = floors.indexOf(e.target);
        if (lvlEl) lvlEl.textContent = e.target.classList.contains('acc') || e.target.getAttribute('data-section') === 'cta-final' ? 'APPLY' : 'LVL 0' + Math.max(0, Math.min(6, i === 0 ? 0 : (q('.section-pill b', e.target)[0] ? +q('.section-pill b', e.target)[0].textContent.replace(/\D/g, '') : i)));
        if (navbar) navbar.classList.toggle('dark', e.target.classList.contains('shade'));
      });
    }, { rootMargin: '-50px 0px -92% 0px' });
    floors.forEach(function (f) { floorIO.observe(f); });
  }

  /* tilt: the grouped list leans toward a fine pointer (6deg max) */
  if (fine && !reduce) q('[data-tilt]').forEach(function (el) {
    el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = 'perspective(1100px) rotateX(' + (-y * 5).toFixed(2) + 'deg) rotateY(' + (x * 6).toFixed(2) + 'deg)'; });
    el.addEventListener('pointerleave', function () { el.style.transform = ''; });
  });

  /* ---------------- 3. Lottie ---------------- */
  var LOTTIE_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie_light.min.js';
  var stages = q('[data-lottie]'), anims = {}, lottieReady = null;
  function getLottie() {
    if (lottieReady) return lottieReady;
    lottieReady = Promise.all([
      window.lottie ? Promise.resolve() : load(LOTTIE_CDN),
      window.EO_LOTTIE ? Promise.resolve() : load(BASE + 'lottie/lottie-data.js')
    ]);
    return lottieReady;
  }
  function mount(el) {
    var name = el.getAttribute('data-lottie'), mode = el.getAttribute('data-play');
    var data = window.EO_LOTTIE && window.EO_LOTTIE[name]; if (!data || !window.lottie) return;
    var a = lottie.loadAnimation({ container: el, renderer: 'svg', loop: mode === 'loop' ? 1 : false, autoplay: false, animationData: JSON.parse(JSON.stringify(data)), rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: true } });
    anims[name] = { a: a, el: el, mode: mode };
    a.addEventListener('DOMLoaded', function () {
      if (reduce) { a.goToAndStop(a.totalFrames - 1, true); return; }
      if (mode === 'scrub') { a.goToAndStop(0, true); if (!window.ScrollTrigger) playOnView(el, function () { if (!scrubBound) a.play(); }); else bindScrub(); return; }
      playOnView(el, function () { if (a.currentFrame < a.totalFrames - 1 || mode === 'loop') a.play(); }, mode === 'loop' ? function () { a.pause(); } : null);
    });
  }
  function playOnView(el, onIn, onOut) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) onIn(); else if (onOut) onOut(); }); }, { threshold: .35 }).observe(el);
  }
  if (stages.length && 'IntersectionObserver' in window) {
    var near = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting) return; near.unobserve(e.target); getLottie().then(function () { mount(e.target); }).catch(function () {}); });
    }, { rootMargin: '700px 0px' });
    // never compete with first paint: arm after load
    var armL = function () { stages.forEach(function (s) { near.observe(s); }); };
    if (document.readyState === 'complete') armL(); else addEventListener('load', armL);
  }

  /* ---------------- 4. GSAP + ScrollTrigger ---------------- */
  var scrubBound = false;
  function bindScrub() {
    var h = anims.habitat; if (!h || scrubBound || !window.ScrollTrigger || !h.a.isLoaded) return; scrubBound = true;
    var a = h.a, end = a.totalFrames - 1;
    a.pause();
    var desk = innerWidth >= 900; // desktop: the stack is sticky beside the list, so it builds across the whole list
    ScrollTrigger.create({ trigger: desk ? h.el.closest('.get-wrap') : h.el, start: desk ? 'top 72%' : 'top 88%', end: desk ? 'bottom 75%' : 'bottom 38%', scrub: .5,
      onUpdate: function (s) { a.goToAndStop(Math.round(s.progress * end), true); } });
  }
  function gsapLayer() {
    if (reduce) return;
    var base = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/';
    load(base + 'gsap.min.js').then(function () { return load(base + 'ScrollTrigger.min.js'); }).then(function () {
      gsap.registerPlugin(ScrollTrigger);
      document.documentElement.classList.add('gsap');
      // floors: each slab cut pours across as its floor rises into view
      q('.slab-edge').forEach(function (el) {
        el.style.transition = 'none';
        gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el.parentNode, start: 'top 94%', end: 'top 50%', scrub: .4 } });
      });
      var cant = document.querySelector('.cantilever');
      if (cant) { cant.style.transition = 'none'; gsap.fromTo(cant, { scaleX: .15 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: cant.parentNode, start: 'top bottom', end: 'top 40%', scrub: .4 } }); }
      // hero: the large title lifts away slower than the page, the drawing axes drift (depth)
      gsap.to('.hero .h-title', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero .axes', { y: 120, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      // stair: each step settles onto the one before it, staggered by scroll (desktop)
      ScrollTrigger.matchMedia({
        '(min-width: 900px)': function () {
          gsap.from('.stair li', { yPercent: 18, ease: 'none', stagger: .12, scrollTrigger: { trigger: '.stair', start: 'top 95%', end: 'top 45%', scrub: .5 } });
          gsap.from('.doorway', { y: 80, ease: 'none', scrollTrigger: { trigger: '.door', start: 'top bottom', end: 'center center', scrub: .5 } });
        }
      });
      bindScrub();
      if (document.fonts) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
    }).catch(function () {});
  }
  function idle(fn) { if ('requestIdleCallback' in window) requestIdleCallback(fn, { timeout: 2500 }); else setTimeout(fn, 900); }
  if (document.readyState === 'complete') idle(gsapLayer); else addEventListener('load', function () { idle(gsapLayer); });
})();
