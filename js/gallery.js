/* Real-memory gallery: masonry grid, category filter, accessible lightbox (keyboard + swipe), user-initiated video. */
(function () {
  'use strict';
  var closeT, items = [], visible = [], cur = 0, box, stage, capEl, cntEl, lastFocus, grid;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  var LABELS = { all: 'All', engagement: 'Engagement', prewedding: 'Pre-Wedding' };
  function label(k) { return LABELS[k] || k.replace(/[-_]/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); }); }

  function ph(src, text) {
    var d = el('div', 'photo-ph'); d.setAttribute('role', 'img'); d.setAttribute('aria-label', 'Photo to be added: ' + text);
    d.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 6v12M6 12h12" stroke="currentColor" fill="none" stroke-width="1"/><rect x="2.5" y="2.5" width="19" height="19" fill="none" stroke="currentColor" stroke-width=".6"/></svg>';
    d.appendChild(el('span', 'photo-ph__t', 'Add photo')); d.appendChild(el('span', 'photo-ph__p', src || 'no path set')); return d;
  }

  /* ----- grid ----- */
  function buildGrid(host) {
    var cats = []; items.forEach(function (it) { if (it.category && cats.indexOf(it.category) < 0) cats.push(it.category); });
    if (cats.length > 1) {
      var bar = el('div', 'g-filters reveal'); bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Filter memories');
      ['all'].concat(cats).forEach(function (k, i) {
        var b = el('button', 'g-chip', label(k)); b.type = 'button'; b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
        b.addEventListener('click', function () { filter(k, bar, b); }); bar.appendChild(b);
      });
      host.appendChild(bar);
    }
    grid = el('div', 'g-grid g-track'); grid.tabIndex = 0; grid.setAttribute('aria-label', 'Photo slider');
    items.forEach(function (it, i) {
      var b = el('button', 'g-item'); b.type = 'button'; b.dataset.index = i; b.dataset.cat = it.category || '';
      b.setAttribute('aria-label', (it.type === 'video' ? 'Play video: ' : 'Open photo: ') + (it.caption || 'memory ' + (i + 1)));
      var thumb = it.type === 'video' ? (it.poster || it.thumb) : (it.thumb || it.src);
      if (thumb) {
        var im = new Image(); im.alt = it.alt || it.caption || ''; im.loading = 'lazy'; im.decoding = 'async';
        im.onerror = function () { im.replaceWith(ph(thumb, it.caption || 'memory')); }; im.src = thumb; b.appendChild(im);
      } else b.appendChild(ph('', it.caption || 'memory'));
      if (it.type === 'video') { var p = el('span', 'g-play'); p.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>'; b.appendChild(p); }
      if (it.caption) b.appendChild(el('span', 'g-cap', it.caption));
      b.addEventListener('click', function () { open(i, b); }); grid.appendChild(b);
    });
    var wrap = el('div', 'g-slider reveal'), pv = el('button', 'g-arrow g-prev', '‹'), nx = el('button', 'g-arrow g-next', '›');
    pv.type = nx.type = 'button'; pv.setAttribute('aria-label', 'Previous photo'); nx.setAttribute('aria-label', 'Next photo');
    wrap.appendChild(grid); wrap.appendChild(pv); wrap.appendChild(nx); host.appendChild(wrap);
    var paused = false, timer = null, inView = false;
    function card() { return [].filter.call(grid.children, function (g) { return !g.hidden; }); }
    function stepPx() { var c = card(); if (!c.length) return 0; var gap = parseFloat(getComputedStyle(grid).columnGap) || 0; return c[0].getBoundingClientRect().width + gap; }
    function go(d) {
      var max = grid.scrollWidth - grid.clientWidth, x = grid.scrollLeft + d * stepPx();
      if (d > 0 && grid.scrollLeft >= max - 4) x = 0; else if (d < 0 && grid.scrollLeft <= 4) x = max;
      grid.scrollTo({ left: x, behavior: 'smooth' });
    }
    pv.addEventListener('click', function () { go(-1); }); nx.addEventListener('click', function () { go(1); });
    grid.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
    function play() { stop(); if (inView && !paused && !matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(function () { go(1); }, 4200); }
    function stop() { clearInterval(timer); timer = null; }
    ['pointerdown', 'focusin', 'mouseenter', 'touchstart'].forEach(function (ev) { wrap.addEventListener(ev, function () { paused = true; stop(); }, { passive: true }); });
    ['mouseleave'].forEach(function (ev) { wrap.addEventListener(ev, function () { paused = false; play(); }); });
    grid._reset = function () { grid.scrollTo({ left: 0, behavior: 'auto' }); };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { inView = es[0].isIntersecting; inView ? play() : stop(); }, { threshold: .4 }).observe(wrap);
  }

  function filter(k, bar, btn) {
    [].forEach.call(bar.children, function (c) { c.setAttribute('aria-pressed', c === btn ? 'true' : 'false'); });
    [].forEach.call(grid.children, function (g) { g.hidden = !(k === 'all' || g.dataset.cat === k); g.classList.add('is-in'); });
    if (grid._reset) grid._reset();
  }
  function visibleIdx() { return [].filter.call(grid.children, function (g) { return !g.hidden; }).map(function (g) { return +g.dataset.index; }); }

  /* ----- lightbox ----- */
  function buildBox() {
    box = el('div', 'lb'); box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Photo viewer');
    box.innerHTML = '<button class="lb__btn lb__close" type="button" aria-label="Close viewer">×</button>' +
      '<button class="lb__btn lb__nav lb__prev" type="button" aria-label="Previous">‹</button>' +
      '<div class="lb__stage"></div>' +
      '<button class="lb__btn lb__nav lb__next" type="button" aria-label="Next">›</button>' +
      '<div class="lb__meta"><p class="lb__cap" aria-live="polite"></p><p class="lb__count"></p></div>';
    document.body.appendChild(box);
    stage = box.querySelector('.lb__stage'); capEl = box.querySelector('.lb__cap'); cntEl = box.querySelector('.lb__count');
    box.querySelector('.lb__close').onclick = close; box.querySelector('.lb__prev').onclick = function () { step(-1); }; box.querySelector('.lb__next').onclick = function () { step(1); };
    box.addEventListener('click', function (e) { if (e.target === box || e.target === stage) close(); });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'Tab') { var f = box.querySelectorAll('button:not([hidden]),video'); var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
    var x0 = null;
    stage.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); x0 = null; });
  }

  function show(i, instant) {
    var it = items[i]; cur = i;
    var node;
    if (it.type === 'video') {
      node = document.createElement('video'); node.controls = true; node.preload = 'metadata'; node.playsInline = true; node.className = 'lb__media';
      if (it.poster) node.poster = it.poster; node.src = it.src; node.setAttribute('aria-label', it.caption || 'Video');
      node.onerror = function () { node.replaceWith(ph(it.src, it.caption || 'video')); };
    } else {
      node = new Image(); node.className = 'lb__media'; node.alt = it.alt || it.caption || ''; node.decoding = 'async';
      node.onerror = function () { var p = ph(it.src, it.caption || 'memory'); p.classList.add('lb__ph'); node.replaceWith(p); }; node.src = it.src;
    }
    function swap() { stage.textContent = ''; stage.appendChild(node); stage.classList.remove('is-out'); }
    if (instant) swap(); else { stage.classList.add('is-out'); setTimeout(swap, 180); }
    capEl.textContent = it.caption || ''; var pos = visible.indexOf(i) + 1; cntEl.textContent = pos + ' / ' + visible.length;
    var multi = visible.length > 1; box.querySelector('.lb__prev').hidden = box.querySelector('.lb__next').hidden = !multi;
    [visible[(pos) % visible.length], visible[(pos - 2 + visible.length) % visible.length]].forEach(function (n) { var t = items[n]; if (t && t.type !== 'video' && t.src) new Image().src = t.src; });
  }
  function step(d) { if (visible.length < 2) return; var p = visible.indexOf(cur); show(visible[(p + d + visible.length) % visible.length]); }
  function open(i, trigger) {
    clearTimeout(closeT); visible = visibleIdx(); lastFocus = trigger; box.hidden = false; document.body.style.overflow = 'hidden';
    show(i, true); requestAnimationFrame(function () { box.classList.add('is-open'); box.querySelector('.lb__close').focus(); });
  }
  function close() {
    var v = stage.querySelector('video'); if (v) v.pause();
    box.classList.remove('is-open'); closeT = setTimeout(function () { box.hidden = true; stage.textContent = ''; }, 300);
    document.body.style.overflow = ''; if (lastFocus) lastFocus.focus();
  }

  function init(cfg) {
    var host = document.getElementById('galleryMount'); if (!host) return;
    items = ((cfg.gallery || {}).items || []).slice(); if (!items.length) return;
    buildGrid(host); buildBox();
    host.appendChild(el('p', 'g-note', 'Swipe or use the arrows to browse'));
  }
  window.PixeloraGallery = { init: init };
})();
