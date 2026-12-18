/* Navigation: built from config, smooth scroll, drawer, active section, header state */
(function () {
  'use strict';
  var BP = 1100; // must match responsive.css drawer breakpoint
  var ITEMS = [
    { id: 'hero', label: 'Home' }, { id: 'family', label: 'Family' }, { id: 'story', label: 'Story' },
    { id: 'gallery', label: 'Gallery' }, { id: 'countdown', label: 'Countdown' },
    { id: 'ceremonies', label: 'Ceremonies', sub: true }, { id: 'venue', label: 'Venue' }
  ];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var reduceMotion = function () { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var header, nav, toggle, backdrop, list;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

  function build(cfg) {
    var on = cfg.sections || {};
    ITEMS.forEach(function (it) {
      if (it.id !== 'hero' && on[it.id] === false) return;
      var li = el('li'); var a = el('a', 'nav__link', it.label);
      a.href = '#' + it.id; a.dataset.target = it.id; li.appendChild(a);
      if (it.sub) {
        var cers = (cfg.ceremonies || []).filter(function (c) { return c.enabled !== false; });
        if (cers.length) {
          li.className = 'has-sub'; var ul = el('ul', 'sub-list');
          cers.forEach(function (c) {
            var sli = el('li'); var sa = el('a', '', c.name); sa.href = '#ceremony-' + c.id; sli.appendChild(sa); ul.appendChild(sli);
          });
          li.appendChild(ul);
        }
      }
      list.appendChild(li);
    });
  }

  function scrollToId(id, push) {
    var t = document.getElementById(id); if (!t) return;
    t.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    if (push !== false && history.replaceState) history.replaceState(null, '', '#' + id);
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    t.focus({ preventScroll: true });
  }

  function setDrawer(open) {
    if (window.innerWidth > BP && open) return;
    nav.classList.toggle('is-open', open); header.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    backdrop.hidden = !open; document.body.style.overflow = open ? 'hidden' : '';
    if (open) { var f = $('.nav__link', nav); if (f) f.focus(); } 
  }

  function initActive() {
    var links = {}; list.querySelectorAll('.nav__link').forEach(function (a) { links[a.dataset.target] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle('is-active', k === e.target.id); });
        Object.keys(links).forEach(function (k) { k === e.target.id ? links[k].setAttribute('aria-current', 'true') : links[k].removeAttribute('aria-current'); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  function initScroll() {
    var bar = $('#scrollProgress'), top = $('#toTop'), ticking = false;
    function update() {
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle('is-solid', y > 60);
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
      if (top) top.hidden = y < window.innerHeight * 0.8;
      ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    if (top) top.addEventListener('click', function () { scrollToId('hero', false); if (history.replaceState) history.replaceState(null, '', location.pathname); });
    update();
  }

  function init(cfg) {
    header = $('#siteHeader'); nav = $('#primaryNav'); toggle = $('#navToggle'); backdrop = $('#navBackdrop'); list = $('#navList');
    if (!header || !list) return;
    build(cfg);
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href') === '#') return;
      var id = a.getAttribute('href').slice(1);
      if (!document.getElementById(id)) return;
      e.preventDefault(); setDrawer(false); scrollToId(id);
    });
    toggle.addEventListener('click', function () { if (window.PixeloraIntro) window.PixeloraIntro.menu(); });
    backdrop.addEventListener('click', function () { setDrawer(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setDrawer(false); toggle.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > BP) setDrawer(false); });
    initActive(); initScroll();
    if (location.hash.length > 1) setTimeout(function () { scrollToId(location.hash.slice(1), false); }, 250);
  }

  window.PixeloraNav = { init: init, scrollTo: scrollToId };
})();
