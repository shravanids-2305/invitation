/* Ceremony chapters. Each is a "scene" of AI image poses (crossfade + slow camera move) with a motion recipe from config.motion. */
(function () {
  'use strict';
  var cfg, FX = function () { return window.PixeloraFX; };
  var STEPS = { varmala: ['Face to face', 'The garland is lifted', 'A gentle bow', 'The garland is placed', 'A shared smile'] };
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null && x !== '') e.textContent = x; return e; }
  function pad(n) { return String(n).padStart(2, '0'); }
  function fmt(iso, o) { var d = new Date(iso + 'T00:00:00'); return isNaN(d) ? iso : d.toLocaleDateString('en-IN', o); }
  function names() { var c = cfg.couple; return (c.displayOrder === 'bride-first' ? [c.bride, c.groom] : [c.groom, c.bride]).join(' & '); }

  /* ---- calendar ---- */
  function when(c) {
    var m = /(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?/i.exec(c.time || ''), h = 10, mi = 0;
    if (m) { h = +m[1]; mi = +(m[2] || 0); var ap = (m[3] || '').toUpperCase(); if (ap === 'PM' && h < 12) h += 12; if (ap === 'AM' && h === 12) h = 0; }
    var p = c.date.split('-').map(Number), s = new Date(p[0], p[1] - 1, p[2], h, mi), e = new Date(+s + (c.duration || 3) * 3600000);
    var f = function (d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00'; };
    return { s: f(s), e: f(e) };
  }
  function details(c) { return [c.tagline, c.description].filter(Boolean).join(' — '); }
  function gcal(c) {
    var w = when(c), q = 'action=TEMPLATE&text=' + encodeURIComponent(c.name + ' · ' + names()) + '&dates=' + w.s + '/' + w.e +
      '&details=' + encodeURIComponent(details(c)) + '&location=' + encodeURIComponent([c.venue, c.address].filter(Boolean).join(', '));
    return 'https://calendar.google.com/calendar/render?' + q;
  }
  function ics(c) {
    var w = when(c), esc = function (s) { return String(s || '').replace(/\\/g, '\\\\').replace(/[,;]/g, '\\$&').replace(/\n/g, '\\n'); };
    var now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    var t = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Pixelora Studio//Royal Wedding//EN', 'BEGIN:VEVENT', 'UID:' + c.id + '-' + w.s + '@pixelora', 'DTSTAMP:' + now,
      'DTSTART:' + w.s, 'DTEND:' + w.e, 'SUMMARY:' + esc(c.name + ' · ' + names()), 'LOCATION:' + esc([c.venue, c.address].filter(Boolean).join(', ')), 'DESCRIPTION:' + esc(details(c)), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/calendar' })); a.download = c.id + '.ics';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  /* ---- per-motion effects ---- */
  function addFx(c, host) {
    var fx = FX(), n = fx ? Math.max(5, Math.round(fx.count(cfg) * .7)) : 0, m = c.motion;
    if (m === 'petal-shower' && fx) fx.petals(host, n, ['#E8A317', '#F2B632', '#F5D06F', '#E07B39'], { min: 10, max: 22 });
    else if (m === 'garland-sequence' && fx) { host.appendChild(el('div', 'fx-glow')); fx.petals(host, Math.round(n / 2), ['#FFFFFF', '#FBEFEA', '#F3D9D5']); }
    else if (m === 'henna-draw') host.innerHTML = '<svg class="henna" viewBox="0 0 200 400" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
      '<path pathLength="1" d="M40 395C70 320 20 260 80 210S170 130 120 40"/><path pathLength="1" d="M80 210q-45-5-55-50 40 5 55 50"/><path pathLength="1" d="M95 170q45-10 60-55-45 8-60 55"/>' +
      '<path pathLength="1" d="M60 300q-40 0-48-40 38 2 48 40"/><circle pathLength="1" cx="122" cy="40" r="14"/><circle pathLength="1" cx="122" cy="40" r="6"/><path pathLength="1" d="M70 340q40-10 50-50-40 10-50 50"/></g></svg>';
    else if (m === 'stage-lights') { for (var i = 0; i < 5; i++) { var b = el('span', 'beam'); b.style.setProperty('--x', (i * 20 - 4) + '%'); b.style.setProperty('--d', '-' + (i * 1.3) + 's'); b.style.setProperty('--c', i % 2 ? 'rgba(228,201,143,.6)' : 'rgba(217,169,167,.55)'); host.appendChild(b); } }
    else if (m === 'sacred-fire') { host.appendChild(el('div', 'fire-glow')); host.appendChild(el('div', 'fire')); for (var j = 0; j < 8 && fx && !fx.reduced(); j++) { var s = el('span', 'ember'); s.style.cssText = 'left:' + (44 + Math.random() * 12) + '%;animation-delay:-' + (Math.random() * 6).toFixed(1) + 's;animation-duration:' + (3 + Math.random() * 3).toFixed(1) + 's'; host.appendChild(s); } }
    else if (m === 'grand-entrance') { host.appendChild(el('span', 'curtain l')); host.appendChild(el('span', 'curtain r')); host.appendChild(el('span', 'sweep')); }
  }

  /* ---- scene ---- */
  function scene(c) {
    var s = el('div', 'scene motion-' + c.motion); s.setAttribute('role', 'group'); s.setAttribute('aria-label', c.name + ' scene');
    var fb = el('div', 'scene__fb'); fb.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".4"><circle cx="50" cy="50" r="12"/><circle cx="50" cy="50" r="22"/><circle cx="50" cy="50" r="34"/><path d="M50 16v68M16 50h68M26 26l48 48M74 26L26 74"/></g></svg>';
    fb.appendChild(el('span', 'scene__fbn', c.name)); fb.appendChild(el('span', 'scene__fbp', 'Photograph coming soon')); s.appendChild(fb);
    s.style.setProperty('--focus', c.focus || '50% 40%'); s.style.setProperty('--origin', c.focus || '50% 40%');
    if (c.demo && c.demoBadge !== false && (cfg.showDemoBadges !== false)) { var bd = el('span', 'scene__demo', 'Demo visual'); bd.setAttribute('aria-hidden', 'true'); s.appendChild(bd); }
    var slides = el('div', 'slides'); s.appendChild(slides);
    var fx = el('div', 'fx'); fx.setAttribute('aria-hidden', 'true'); s.appendChild(fx); addFx(c, fx);
    var cap = el('p', 'scene__cap'); cap.setAttribute('aria-live', 'polite'); cap.hidden = true; s.appendChild(cap);
    var dots = el('div', 'scene__dots'); s.appendChild(dots);
    var loaded = [], cur = 0, timer = null, labels = c.poseLabels || STEPS[c.id] || [];
    function show(n) {
      cur = (n + loaded.length) % loaded.length; loaded.forEach(function (im, i) { im.classList.toggle('is-active', i === cur); });
      [].forEach.call(dots.children, function (d, i) { d.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
      var l = loaded.length > 1 ? labels[loaded[cur].dataset.i] : ''; cap.textContent = l || ''; cap.hidden = !l;
    }
    function rebuild() {
      dots.textContent = ''; dots.hidden = loaded.length < 2;
      loaded.forEach(function (im, i) { var d = el('button', 'scene__dot'); d.type = 'button'; d.setAttribute('aria-label', 'Show pose ' + (i + 1) + ' of ' + loaded.length); d.addEventListener('click', function () { show(i); restart(); }); dots.appendChild(d); });
    }
    function play() { stop(); if (loaded.length > 1 && !(FX() && FX().reduced())) timer = setInterval(function () { show(cur + 1); }, c.motion === 'garland-sequence' ? 3200 : 4200); }
    function stop() { clearInterval(timer); timer = null; } function restart() { if (s._on) play(); }
    (c.poses || []).forEach(function (src, i) {
      var im = new Image(); im.className = 'slide k' + (i % 3); im.dataset.i = i; im.alt = (i === 0 && c.alt) ? c.alt : c.name + ' — scene ' + (i + 1); im.decoding = 'async'; im.loading = 'lazy';
      im.onload = function () { loaded.push(im); loaded.sort(function (a, b) { return a.dataset.i - b.dataset.i; }); s.classList.add('has-img'); rebuild(); show(loaded.indexOf(im) === 0 && loaded.length === 1 ? 0 : cur); };
      im.onerror = function () { im.remove(); }; im.src = src; slides.appendChild(im);
    });
    if (c.video && (c.video.mp4 || c.video.webm)) {
      var v = document.createElement('video'); v.className = 'scene__video'; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.setAttribute('aria-hidden', 'true');
      if (c.video.poster) v.poster = c.video.poster;
      ['webm', 'mp4'].forEach(function (k) { if (c.video[k]) { var so = document.createElement('source'); so.src = c.video[k]; so.type = 'video/' + k; v.appendChild(so); } });
      v.addEventListener('error', function () { v.remove(); }, true); s.appendChild(v); s._video = v;
    }
    s._on = false; s._play = function () { s._on = true; play(); if (s._video) { if (!s._video.dataset.l) { s._video.dataset.l = 1; s._video.load(); } var p = s._video.play(); if (p && p.catch) p.catch(function () {}); } };
    s._stop = function () { s._on = false; stop(); if (s._video) s._video.pause(); };
    return s;
  }

  /* ---- chapter ---- */
  function chapter(c, i, total, prevBg) {
    var th = c.theme || {}, a = el('article', 'chapter' + (i % 2 ? ' is-flip' : '')); a.id = 'ceremony-' + c.id; a.setAttribute('aria-labelledby', 'cn-' + c.id);
    a.style.setProperty('--bg', th.bg || '#FFF9F2'); a.style.setProperty('--accent', th.accent || '#C7A66A'); a.style.setProperty('--ink', th.ink || '#493C36'); a.style.setProperty('--prev', prevBg);
    var inner = el('div', 'chapter__inner'), sc = scene(c), info = el('div', 'chapter__info reveal');
    info.appendChild(el('p', 'chapter__no', 'Chapter ' + pad(i + 1) + ' of ' + pad(total)));
    var h = el('h3', 'chapter__name', c.name); h.id = 'cn-' + c.id; info.appendChild(h);
    if (c.tagline) info.appendChild(el('p', 'chapter__tag', c.tagline));
    if (c.description) info.appendChild(el('p', 'chapter__desc', c.description));
    var loc = window.PixeloraMaps && window.PixeloraMaps.forCeremony(cfg, c), dl = el('dl', 'chapter__facts');
    [['When', fmt(c.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + ' · ' + c.time], ['Where', loc && loc.name], ['Address', loc && window.PixeloraMaps.address(loc)], ['Dress code', c.dressCode]].forEach(function (r) {
      if (!r[1]) return; dl.appendChild(el('dt', '', r[0])); dl.appendChild(el('dd', '', r[1]));
    });
    info.appendChild(dl);
    var act = el('div', 'chapter__actions'); if (window.PixeloraMaps) act.appendChild(window.PixeloraMaps.actions(loc));
    info.appendChild(act);
    if ((c.photos || []).length) {
      var ph = el('div', 'chapter__photos'); c.photos.forEach(function (p) { var im = new Image(); im.src = p; im.alt = c.name + ' photo'; im.loading = 'lazy'; im.onerror = function () { im.remove(); }; ph.appendChild(im); }); info.appendChild(ph);
    }
    inner.appendChild(sc); inner.appendChild(info); a.appendChild(inner); a._scene = sc; return a;
  }

  function init(cfg0) {
    cfg = cfg0; var host = document.getElementById('ceremoniesMount'); if (!host) return;
    var list = (cfg.ceremonies || []).filter(function (c) { return c.enabled !== false; });
    if (!list.length) { var sec = document.getElementById('ceremonies'); if (sec) sec.remove(); return; }
    var nav = document.getElementById('cerNav'), chapters = [], prev = 'var(--cream)';
    list.forEach(function (c, i) {
      var ch = chapter(c, i, list.length, prev); prev = (c.theme && c.theme.bg) || '#FFF9F2'; host.appendChild(ch); chapters.push(ch);
      if (nav) { var b = el('a', 'cer-chip', c.name); b.href = '#ceremony-' + c.id; b.style.setProperty('--c', (c.theme && c.theme.accent) || ''); nav.appendChild(b); }
    });
    if (!('IntersectionObserver' in window)) { chapters.forEach(function (ch) { ch.classList.add('in-view'); ch._scene._play(); }); return; }
    var chips = nav ? [].slice.call(nav.children) : [];
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var ch = e.target, sc = ch._scene;
        if (e.isIntersecting) { ch.classList.add('in-view'); sc._play(); chips.forEach(function (c) { c.classList.toggle('is-active', c.getAttribute('href') === '#' + ch.id); }); }
        else sc._stop();
      });
    }, { threshold: .35 });
    chapters.forEach(function (ch) { io.observe(ch); });
  }
  window.PixeloraCeremonies = { init: init, _ics: ics, _gcal: gcal };
})();
