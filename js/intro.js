/* Invitation-card intro. A card photo sits on a soft blurred backdrop; tapping the wax seal opens it to a FULL SCREEN card
   whose face holds the names, date and the site menu (replaces the old nav links). Skippable, replayable, reduced-motion aware. */
(function () {
  'use strict';
  var KEY = 'pixelora_intro_done', root = document.documentElement, cfg, node, opened = false, timers = [], menuMode = false, lastFocus = null;
  var MENU = [['family', 'Our Families'], ['story', 'Our Story'], ['gallery', 'Gallery'], ['countdown', 'Countdown'], ['ceremonies', 'Ceremonies'], ['venue', 'Venue']];
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function seen() { try { return !!sessionStorage.getItem(KEY); } catch (e) { return false; } }
  function mark(v) { try { v ? sessionStorage.setItem(KEY, '1') : sessionStorage.removeItem(KEY); } catch (e) {} }
  function rm() { return matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function names() { var c = cfg.couple; return c.displayOrder === 'bride-first' ? [c.bride, c.groom] : [c.groom, c.bride]; }
  function dateText() {
    var w = cfg.wedding, a = new Date(w.startDate + 'T00:00:00'), b = new Date(w.endDate + 'T00:00:00'); if (isNaN(a)) return '';
    return a.getDate() + (isNaN(b) || +a === +b ? '' : '–' + b.getDate()) + ' ' + a.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  }

  function build(menuOnly) {
    var n = names(), T = cfg.text || {}, on = cfg.sections || {}, H = cfg.hero || {}, I = cfg.intro || {};
    var cardSrc = I.card || 'assets/images/hero/invitation-card.webp', bgSrc = I.background || 'assets/images/hero/intro-bg.webp';
    var items = MENU.filter(function (m) { return on[m[0]] !== false && document.getElementById(m[0]); });
    node = document.createElement('div'); node.className = 'intro' + (menuOnly ? ' is-open is-menu is-menu-only' : ''); node.id = 'intro';
    node.setAttribute('role', 'dialog'); node.setAttribute('aria-modal', 'true'); node.setAttribute('aria-label', 'Wedding invitation');
    node.innerHTML =
      '<div class="intro__bg" style="background-image:url(\'' + esc(bgSrc) + '\')" aria-hidden="true"></div><div class="intro__veil" aria-hidden="true"></div>' +
      ['tl', 'br'].map(function (p) { return '<svg class="intro__flora f-' + p + '" aria-hidden="true"><use href="#orn-flora"/></svg>'; }).join('') +
      '<div class="intro__fx" aria-hidden="true"></div>' +
      '<div class="intro__bar"><button class="intro__btn" type="button" data-sound hidden>Sound off</button><button class="intro__btn" type="button" data-skip>' + (menuOnly ? 'Close' : 'Skip intro') + '</button></div>' +
      '<div class="icard"><img class="icard__img" src="' + esc(cardSrc) + '" alt="" decoding="async">' +
      '<button class="iseal" type="button" aria-label="Open the invitation"><span>' + esc(cfg.couple.monogram || '') + '</span></button>' +
      '<div class="imenu"><div class="imenu__in">' +
      '<p class="imenu__eyebrow">Together with their families</p>' +
      '<h2 class="imenu__names"><span>' + esc(n[0]) + '</span><i>&amp;</i><span>' + esc(n[1]) + '</span></h2>' +
      '<p class="imenu__date">' + esc(dateText()) + '</p><p class="imenu__city">' + esc([(cfg.wedding || {}).mainVenue, ((cfg.weddingVenue || {}).city) || ''].filter(Boolean).join(' · ')) + '</p>' +
      '<svg class="imenu__div" aria-hidden="true"><use href="#orn-divider"/></svg>' +
      '<nav class="imenu__list" aria-label="Invitation menu">' + items.map(function (m, i) { return '<button type="button" data-go="' + m[0] + '"><b>' + String(i + 1).padStart(2, '0') + '</b><span>' + esc(m[1]) + '</span></button>'; }).join('') + '</nav>' +
      '<button class="imenu__enter" type="button" data-enter>Enter the invitation</button>' +
      '</div></div></div>' +
      '<div class="intro__foot"><p class="intro__caption">' + esc(T.introCaption || 'A Special Invitation Awaits') + '</p><p class="intro__hint">Tap the seal to open</p></div>';
    document.body.appendChild(node); root.classList.add('intro-ready');
    var fx = window.PixeloraFX; if (fx) { fx.petals(node.querySelector('.intro__fx'), Math.round(fx.count(cfg) * .6)); fx.sparks(node.querySelector('.intro__fx'), 8); }
    node.querySelector('.iseal').addEventListener('click', function (e) { e.stopPropagation(); open(); });
    node.querySelector('.icard').addEventListener('click', function (e) { if (!menuOnly) { if (!opened) open(); else finish(); } });
    node.querySelector('[data-skip]').addEventListener('click', function () { finish(); });
    node.querySelector('[data-enter]').addEventListener('click', function () { finish(); });
    [].forEach.call(node.querySelectorAll('[data-go]'), function (b) { b.addEventListener('click', function () { finish(b.dataset.go); }); });
    var sb = node.querySelector('[data-sound]');
    if (window.PixeloraMedia && window.PixeloraMedia.has()) { sb.hidden = false; sb.addEventListener('click', window.PixeloraMedia.toggle); window.PixeloraMedia.onChange(function (on2) { sb.textContent = on2 ? 'Sound on' : 'Sound off'; }); }
    node.addEventListener('keydown', function (e) { if (e.key === 'Escape') finish(); });
    if (menuOnly) later(function () { var f = node && node.querySelector('[data-go],[data-enter]'); if (f) f.focus({ preventScroll: true }); }, 450);
    else { later(function () { var s = node && node.querySelector('.iseal'); if (s) s.focus({ preventScroll: true }); }, 100); later(function () { var h = node && node.querySelector('.intro__hint'); if (h) h.classList.add('is-on'); }, rm() ? 0 : 2200); }
  }

  function open() {
    if (opened || !node) return; opened = true; var card = node.querySelector('.icard');
    node.querySelector('.intro__hint').classList.remove('is-on'); node.querySelector('.intro__caption').classList.add('is-off');
    if (rm()) { node.classList.add('is-open', 'is-menu'); later(function () { finish(); }, 1600); return; }
    card.classList.add('is-cracking');                              // wax seal breaks
    later(function () { node.classList.add('is-open'); }, 650);     // card unfolds to full screen
    later(function () { node.classList.add('is-menu'); }, 1700);    // names fade in on the card
    later(function () { finish(); }, 4300);                         // then straight into the website
  }
  function focusMenu() { later(function () { var f = node && node.querySelector('[data-go],[data-enter]'); if (f) f.focus({ preventScroll: true }); }, 500); }

  function finish(target) {
    if (!node || node.classList.contains('is-leaving')) return; mark(true); timers.forEach(clearTimeout); timers = [];
    node.classList.add('is-leaving'); root.classList.remove('intro-active', 'intro-ready'); document.body.style.overflow = '';
    document.dispatchEvent(new Event('intro:done'));
    var go = typeof target === 'string' ? target : '';
    if (go && window.PixeloraNav) setTimeout(function () { window.PixeloraNav.scrollTo(go); }, 350);
    else if (!menuMode) { var h = document.getElementById('heroNames'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
    else if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    var n = node; setTimeout(function () { n.remove(); }, rm() ? 50 : 1100); node = null; menuMode = false;
  }

  function init(c) {
    cfg = c; var off = (c.sections || {}).intro === false, btn = document.getElementById('replayIntro');
    if (off) { root.classList.remove('intro-active'); if (btn) btn.hidden = true; return; }
    if (btn) btn.addEventListener('click', function () { replay(); scrollTo(0, 0); });
    if (c.motion && c.motion.skipIntroIfSeen !== false && seen()) { root.classList.remove('intro-active'); return; }
    start();
  }
  function start() { if (node) return; menuMode = false; opened = false; build(false); document.body.style.overflow = 'hidden'; }
  function replay() { if (node) return; mark(false); root.classList.add('intro-active'); start(); }
  function menu() { if (node || !cfg) return; lastFocus = document.activeElement; menuMode = true; opened = true; build(true); document.body.style.overflow = 'hidden'; }
  window.PixeloraIntro = { init: init, replay: replay, menu: menu, skip: finish };
})();
