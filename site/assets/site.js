(function () {
  // 1. Wire every data-link button to the single links config.
  var L = window.ENOSI_LINKS || {};
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var k = a.getAttribute("data-link");
    if (L[k]) a.setAttribute("href", L[k]);
  });

  // 2. Mobile nav.
  var btn = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-open", open);
    });
  }

  // 3. One reveal primitive. Arms on first scroll (8s fallback) so nothing
  //    below the hero animates at load. Reduced motion shows everything.
  var els = [].slice.call(document.querySelectorAll(".rv"));
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach(function (e) { e.classList.add("in"); });
    return;
  }
  var armed = false;
  function arm() {
    if (armed) return;
    armed = true;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }
  // Anything already on screen at load is shown immediately.
  els.forEach(function (e) {
    var r = e.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92) e.classList.add("in");
  });
  window.addEventListener("scroll", arm, { once: true, passive: true });
  setTimeout(arm, 8000);
})();
