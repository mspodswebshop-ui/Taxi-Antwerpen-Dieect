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

  /* ---------- Reviews-slider ---------- */
  var ti = d.querySelector('.ti');
  if (ti) {
    var track = ti.querySelector('.ti-track');
    var cards = track.querySelectorAll('.ti-card');
    var prev = ti.querySelector('.ti-prev'), next = ti.querySelector('.ti-next');
    var dotsWrap = ti.querySelector('.ti-dots');

    // Relatieve datum zoals "2 maanden geleden"
    var rtf = window.Intl && Intl.RelativeTimeFormat ? new Intl.RelativeTimeFormat('nl', { numeric: 'auto' }) : null;
    ti.querySelectorAll('.ti-date').forEach(function (el) {
      var days = Math.round((Date.now() / 1000 - Number(el.getAttribute('data-ts'))) / 86400);
      var txt;
      if (!rtf) txt = el.getAttribute('datetime');
      else if (days < 7) txt = rtf.format(-days, 'day');
      else if (days < 31) txt = rtf.format(-Math.round(days / 7), 'week');
      else if (days < 365) txt = rtf.format(-Math.round(days / 30), 'month');
      else txt = rtf.format(-Math.round(days / 365), 'year');
      el.textContent = txt;
    });

    // "Lees verder" alleen tonen als de tekst is afgekapt
    cards.forEach(function (card) {
      var p = card.querySelector('.ti-text'), btn = card.querySelector('.ti-more');
      if (p.scrollHeight > p.clientHeight + 2) {
        btn.hidden = false;
        btn.addEventListener('click', function () {
          var open = card.classList.toggle('expanded');
          btn.textContent = open ? 'Verbergen' : 'Lees verder';
        });
      }
    });

    function step() { return cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth; }
    function perView() { return Math.max(1, Math.round(track.clientWidth / step())); }
    function pages() { return Math.max(1, cards.length - perView() + 1); }
    function index() { return Math.round(track.scrollLeft / step()); }
    function go(i) { track.scrollTo({ left: Math.max(0, Math.min(i, pages() - 1)) * step(), behavior: 'smooth' }); }
    function update() {
      var i = index();
      prev.disabled = i <= 0;
      next.disabled = i >= pages() - 1;
      var n = pages();
      if (dotsWrap.children.length !== n) {
        dotsWrap.innerHTML = '';
        for (var k = 0; k < n; k++) {
          var b = d.createElement('button');
          b.type = 'button'; b.tabIndex = -1;
          (function (k) { b.addEventListener('click', function () { go(k); }); })(k);
          dotsWrap.appendChild(b);
        }
      }
      Array.prototype.forEach.call(dotsWrap.children, function (b, k) { b.classList.toggle('on', k === i); });
    }
    prev.addEventListener('click', function () { go(index() - 1); });
    next.addEventListener('click', function () { go(index() + 1); });
    var raf;
    track.addEventListener('scroll', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', update);
    update();

    // Automatisch doorschuiven, pauze bij hover/aanraking
    var paused = false;
    ['mouseenter', 'touchstart', 'focusin'].forEach(function (ev) { ti.addEventListener(ev, function () { paused = true; }, { passive: true }); });
    ti.addEventListener('mouseleave', function () { paused = false; });
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(function () {
        if (paused || d.hidden) return;
        var i = index();
        go(i >= pages() - 1 ? 0 : i + 1);
      }, 6000);
    }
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
