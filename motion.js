/* Camilla Pimenta — camada de movimento (scroll suave + parallax + reveals escalonados).
   Autocontido, sem dependências. Desliga em toque / reduced-motion. */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  var style = document.createElement('style');
  style.textContent =
    '.feature,.reseller,.page-hero,.cta-band,.diff{overflow:hidden}' +
    '[data-om-px]{will-change:transform}' +
    '.reveal{transition-duration:1s,1s;transition-timing-function:cubic-bezier(.22,1,.36,1),cubic-bezier(.22,1,.36,1)}' +
    (fine && !reduce ? 'html{scroll-behavior:auto}' : '');
  document.head.appendChild(style);

  /* ---------- reveals escalonados ---------- */
  var groups = document.querySelectorAll('.grid2,.grid3,.steps-grid,.diff-grid,.stat-row,.foot-top');
  for (var g = 0; g < groups.length; g++) {
    var kids = groups[g].querySelectorAll(':scope > .reveal');
    for (var k = 0; k < kids.length; k++) kids[k].style.transitionDelay = (k * 0.11).toFixed(2) + 's';
  }

  /* ---------- parallax ---------- */
  var PX = '.feature image-slot,.feature .reseller-video,.reseller image-slot,.reseller .reseller-video,' +
           '.page-hero image-slot,.cta-band image-slot,.diff image-slot';
  var items = [];
  if (!reduce) {
    var nodes = document.querySelectorAll(PX);
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.closest('.hero')) continue;
      el.setAttribute('data-om-px', '');
      el.style.transformOrigin = '50% 50%';
      items.push({ el: el, sec: el.parentElement });
    }
  }
  var AMP = 7; // % da altura da seção
  function parallax() {
    var vh = innerHeight;
    for (var i = 0; i < items.length; i++) {
      var it = items[i], r = it.sec.getBoundingClientRect();
      if (r.bottom < -vh * 0.3 || r.top > vh * 1.3) continue;
      var p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1..1
      it.el.style.transform = 'translate3d(0,' + (p * AMP).toFixed(2) + '%,0) scale(1.16)';
    }
  }

  /* ---------- scroll suave (estilo lenis) ---------- */
  var target = window.scrollY, current = target, running = false;
  var active = fine && !reduce;
  var EASE = 0.09;

  function limit() {
    return Math.max(0, document.documentElement.scrollHeight - innerHeight);
  }
  function start() {
    if (!running) { running = true; requestAnimationFrame(loop); }
  }
  function loop() {
    current += (target - current) * EASE;
    if (Math.abs(target - current) < 0.35) { current = target; running = false; }
    window.scrollTo(0, current);
    parallax();
    if (running) requestAnimationFrame(loop);
  }

  addEventListener('scroll', function () {
    if (!running) { target = current = window.scrollY; parallax(); }
  }, { passive: true });
  addEventListener('resize', function () { target = current = window.scrollY; parallax(); });

  if (active) {
    addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.metaKey) return;
      if (document.body.classList.contains('menu-open')) return;
      if (e.target && e.target.closest && e.target.closest('[data-om-noscroll]')) return;
      e.preventDefault();
      var d = e.deltaY * (e.deltaMode === 1 ? 26 : e.deltaMode === 2 ? innerHeight : 1);
      target = Math.max(0, Math.min(limit(), target + d));
      start();
    }, { passive: false });

    // âncoras internas viajam com a mesma inércia
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var dest = document.querySelector(id);
      if (!dest) return;
      e.preventDefault();
      target = Math.max(0, Math.min(limit(), window.scrollY + dest.getBoundingClientRect().top));
      start();
    });
  }

  parallax();
  addEventListener('load', parallax);
})();
