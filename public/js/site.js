(function () {
  'use strict';
  var d = document;
  d.documentElement.classList.add('js');

  /* ---------- Bezoekersteller (geen cookies) ---------- */
  function track(data) {
    try {
      var body = JSON.stringify(data);
      if (navigator.sendBeacon) navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }));
      else fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true });
    } catch (e) { /* stil */ }
  }
  track({ t: 'pageview', p: location.pathname, r: d.referrer, w: window.innerWidth });
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-track]');
    if (a) track({ t: 'click', k: a.getAttribute('data-track'), p: location.pathname });
  });

  /* ---------- Header-schaduw ---------- */
  var header = d.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Hamburger menu ---------- */
  var burger = d.querySelector('.burger');
  var menu = d.getElementById('mobile-menu');
  var lastFocus = null;
  function openMenu() {
    lastFocus = d.activeElement;
    menu.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add('open'); }); });
    burger.setAttribute('aria-expanded', 'true');
    d.body.classList.add('menu-open');
    var first = menu.querySelector('.mm-links a');
    setTimeout(function () { first && first.focus(); }, 250);
  }
  function closeMenu() {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    d.body.classList.remove('menu-open');
    setTimeout(function () { menu.hidden = true; }, 400);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (burger && menu) {
    burger.addEventListener('click', function () { burger.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu(); });
    menu.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) closeMenu(); });
    d.addEventListener('keydown', function (e) {
      if (menu.hidden) return;
      if (e.key === 'Escape') closeMenu();
      if (e.key === 'Tab') { // focus binnen het menu houden
        var f = menu.querySelectorAll('a, button');
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 1024 && !menu.hidden) closeMenu(); });
  }

  /* ---------- Animatie bij scrollen ---------- */
  var items = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('in'); });
})();
