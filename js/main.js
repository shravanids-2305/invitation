/* Main: reads window.WEDDING_CONFIG and fills the page. No customer data lives here. */
(function () {
  'use strict';
  var cfg = window.WEDDING_CONFIG;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null && text !== '') e.textContent = text; return e; }
  function get(path) { return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, cfg); }

  if (!cfg) { document.body.insertAdjacentHTML('afterbegin', '<p style="padding:2rem;font-family:sans-serif">js/config.js failed to load.</p>'); return; }

  /* ---------- helpers ---------- */
  function nameParts() {
    var c = cfg.couple; return c.displayOrder === 'bride-first' ? [c.bride, c.groom] : [c.groom, c.bride];
  }
  function fmtDate(iso, opts) {
    var d = new Date(iso + 'T00:00:00'); if (isNaN(d)) return iso || '';
    return d.toLocaleDateString('en-IN', opts || { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function dateRange() {
    var w = cfg.wedding, a = new Date(w.startDate + 'T00:00:00'), b = new Date(w.endDate + 'T00:00:00');
    if (isNaN(a)) return ''; if (isNaN(b) || +a === +b) return fmtDate(w.startDate);
    if (a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear())
      return a.getDate() + '–' + b.getDate() + ' ' + a.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    return fmtDate(w.startDate, { day: 'numeric', month: 'short' }) + ' – ' + fmtDate(w.endDate);
  }
  /* Image with graceful failure: calls onFail and removes the node when the file is missing */
  function img(src, alt, onLoad, onFail, eager) {
    var i = new Image(); i.alt = alt || ''; i.decoding = 'async'; if (!eager) i.loading = 'lazy';
    i.onload = function () { onLoad && onLoad(i); }; i.onerror = function () { i.remove(); onFail && onFail(); };
    i.src = src; return i;
  }

  /* ---------- theme + head ---------- */
  function applyTheme() {
    var t = cfg.theme || {}, r = document.documentElement.style;
    var map = { ivory: '--ivory', cream: '--cream', champagne: '--champagne', softGold: '--soft-gold', mutedRose: '--muted-rose', blush: '--blush',
      sage: '--sage', deepWine: '--deep-wine', espresso: '--espresso', fontHeading: '--font-heading', fontBody: '--font-body', fontScript: '--font-script' };
    Object.keys(map).forEach(function (k) { if (t[k]) r.setProperty(map[k], t[k]); });
    var n = nameParts(); document.title = n[0] + ' & ' + n[1] + ' — Wedding Invitation';
    var md = $('meta[name="description"]'); if (md) md.content = cfg.text.heroLine || md.content;
  }

  /* ---------- text bindings ---------- */
  function bind() {
    var n = nameParts();
    $$('[data-bind]').forEach(function (node) {
      var key = node.getAttribute('data-bind'), v;
      if (key === 'names') {
        node.textContent = ''; node.appendChild(document.createTextNode(n[0]));
        node.appendChild(el('span', 'amp', ' & ')); node.appendChild(document.createTextNode(n[1])); return;
      }
      v = key === 'dateRange' ? dateRange() : get(key);
      if (v != null && v !== '') node.textContent = v; else if (node.hasAttribute('data-bind') && !node.textContent.trim()) node.hidden = true;
    });
  }

  /* ---------- sections on/off ---------- */
  function applySections() {
    var on = cfg.sections || {};
    $$('[data-section]').forEach(function (s) { if (on[s.dataset.section] === false) s.remove(); });
  }

  /* ---------- hero layers (parallax-ready stacked plates) ---------- */
  function buildLayers(host, hero, order) {
    if (!host) return;
    var L = (hero && hero.layers) || {}, loaded = 0, tried = 0, list = order.filter(function (k) { return L[k]; });
    list.forEach(function (k) {
      var node = img(L[k], '', function () { loaded++; host.parentNode.classList.add('has-media'); tried++; },
        function () { tried++; if (tried === list.length && !loaded && hero.poster) host.appendChild(img(hero.poster, '', function () { host.parentNode.classList.add('has-media'); }, null, true)); }, k === 'background');
      node.dataset.layer = k; host.appendChild(node);
    });
    if (!list.length && hero.poster) host.appendChild(img(hero.poster, '', function () { host.parentNode.classList.add('has-media'); }, null, true));
  }

  /* ---------- family ---------- */
  function side(f) {
    var d = el('div', 'family__side reveal');
    if (f.photo) { var p = img(f.photo, f.heading); p.className = 'family__photo'; d.appendChild(p); }
    d.appendChild(el('h3', '', f.heading));
    (f.parents || []).forEach(function (p) { d.appendChild(el('p', '', p)); });
    if (f.children && f.children.length) { d.appendChild(el('p', 'family__sub', 'With their beloved children')); f.children.forEach(function (c) { d.appendChild(el('p', '', c)); }); }
    if (f.grandparents && f.grandparents.length) {
      d.appendChild(el('p', 'family__sub', 'With blessings of'));
      f.grandparents.forEach(function (g) { d.appendChild(el('p', '', g)); });
    }
    return d;
  }
  function renderFamily() {
    var m = $('#familyMount'); if (!m) return; var F = cfg.families || {};
    m.appendChild(side(F.groom || {})); m.appendChild(el('div', 'family__amp reveal', '&')); m.appendChild(side(F.bride || {}));
    $$('.family__amp', m).forEach(function (a) { a.setAttribute('aria-hidden', 'true'); });
  }

  /* ---------- ceremony index (light list; full chapters in Phase 3) ---------- */
  function renderCeremonies() {
    var m = $('#ceremoniesMount'); if (!m) return;
    (cfg.ceremonies || []).filter(function (c) { return c.enabled !== false; }).forEach(function (c) {
      var a = el('article', 'cer-item reveal'); a.id = 'ceremony-' + c.id; a.style.setProperty('--c', (c.theme && c.theme.accent) || '');
      a.appendChild(el('h3', '', c.name));
      a.appendChild(el('p', 'cer-item__date', fmtDate(c.date, { weekday: 'short', day: 'numeric', month: 'long' }) + ' · ' + c.time));
      a.appendChild(el('p', '', c.venue));
      m.appendChild(a);
    });
  }

  /* ---------- venues ---------- */
  function renderVenues() {
    var m = $('#venueMount'), M = window.PixeloraMaps; if (!m || !M) return;
    var list = [{ label: 'Wedding Venue', v: cfg.weddingVenue, when: dateRange() }];
    if (M.ready(cfg.receptionVenue)) { var rc = (cfg.ceremonies || []).filter(function (c) { return c.id === 'reception'; })[0]; list[0].label = 'Wedding Venue'; list.push({ label: 'Reception Venue', v: cfg.receptionVenue, when: rc ? fmtDate(rc.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + ' · ' + rc.time : '' }); }
    else list[0].label = 'Wedding & Reception Venue';
    list.forEach(function (it) {
      var v = it.v || {}, d = el('article', 'venue reveal');
      if (v.photo) { var vp = img(v.photo, v.name); vp.className = 'venue__photo'; d.appendChild(vp); }
      d.appendChild(el('p', 'venue__label', it.label));
      if (M.ready(v)) {
        d.appendChild(el('h3', '', v.name || '')); d.appendChild(el('p', 'venue__when', it.when));
        d.appendChild(el('address', '', M.address(v)));
        var fr = M.frame(v); if (fr) d.appendChild(fr);
        var act = el('div', 'venue__actions'); act.appendChild(M.actions(v)); d.appendChild(act);
      } else d.appendChild(el('p', 'venue__note', 'Venue location will be updated soon.'));
      m.appendChild(d);
    });
  }

  /* ---------- placeholders for sections built in later phases ---------- */
  function markPending() {
    $$('.mount[data-phase]').forEach(function (m) { m.textContent = 'Built in Phase ' + m.dataset.phase; });
  }

  /* ---------- scroll reveal ---------- */
  function initReveal() {
    var items = $$('.reveal, .reveal-mask');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { items.forEach(function (i) { i.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { threshold: .15, rootMargin: '0px 0px -8% 0px' });
    var held = [], lock = document.documentElement.classList.contains('intro-active');
    items.forEach(function (i) { if (lock && i.closest('#hero')) held.push(i); else io.observe(i); });
    document.addEventListener('intro:done', function () { held.forEach(function (i) { io.observe(i); }); });
  }

  /* ---------- boot ---------- */
  function boot() {
    cfg.sections = cfg.sections || {};
    if (!(cfg.story || []).length) cfg.sections.story = false;
    if (!((cfg.gallery || {}).items || []).length) cfg.sections.gallery = false;
    applyTheme(); applySections(); renderFamily(); if (!window.PixeloraCeremonies) renderCeremonies(); renderVenues(); markPending(); bind();
    if (window.PixeloraStory) window.PixeloraStory.init(cfg);
    if (window.PixeloraGallery) window.PixeloraGallery.init(cfg);
    if (window.PixeloraCountdown) window.PixeloraCountdown.init(cfg);
    if (window.PixeloraCeremonies) window.PixeloraCeremonies.init(cfg);
    buildLayers($('#heroLayers'), cfg.hero, ['background', 'mandap', 'couple', 'foreground']);
    buildLayers($('#closingLayers'), cfg.closing || {}, ['background', 'couple', 'foreground']);
    if (window.PixeloraNav) window.PixeloraNav.init(cfg);
    if (window.PixeloraMedia) window.PixeloraMedia.init(cfg);
    if (window.PixeloraFX) window.PixeloraFX.init(cfg);
    if (window.PixeloraIntro) window.PixeloraIntro.init(cfg);
    initReveal();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
