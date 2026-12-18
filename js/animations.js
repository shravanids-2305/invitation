/* Ambient effects + shared helpers: petals, gold sparks, hero parallax, toast. Honors reduced motion. */
(function () {
  'use strict';
  var RM = function () { return matchMedia('(prefers-reduced-motion: reduce)').matches; };
  function rand(a, b) { return a + Math.random() * (b - a); }
  var ROSE = ['#D9A9A7', '#EBC9C6', '#F3D9D5', '#E4C98F'];

  function petals(host, count, palette, o) {
    if (!host || RM() || count < 1) return null; o = o || {}; palette = palette || ROSE;
    var layer = document.createElement('div'); layer.className = 'fx-petals'; layer.setAttribute('aria-hidden', 'true');
    var h = (host.clientHeight || innerHeight) + 60;
    for (var i = 0; i < count; i++) {
      var p = document.createElement('span'), s = rand(o.min || 9, o.max || 20); p.className = 'petal';
      p.style.cssText = 'left:' + rand(0, 100).toFixed(1) + '%;width:' + s.toFixed(1) + 'px;height:' + (s * 1.25).toFixed(1) + 'px;background:' + palette[i % palette.length] +
        ';opacity:' + rand(.45, .85).toFixed(2) + ';animation-duration:' + rand(10, 20).toFixed(1) + 's;animation-delay:-' + rand(0, 18).toFixed(1) + 's';
      p.style.setProperty('--fall', h + 'px'); p.style.setProperty('--dx', rand(-120, 120).toFixed(0) + 'px'); p.style.setProperty('--rot', rand(220, 640).toFixed(0) + 'deg');
      layer.appendChild(p);
    }
    host.appendChild(layer); return layer;
  }
  function sparks(host, count) {
    if (!host || RM()) return;
    for (var i = 0; i < count; i++) {
      var s = document.createElement('span'); s.className = 'spark';
      s.style.cssText = 'left:' + rand(0, 100).toFixed(1) + '%;top:' + rand(10, 95).toFixed(1) + '%;animation-delay:-' + rand(0, 9).toFixed(1) + 's;animation-duration:' + rand(5, 11).toFixed(1) + 's';
      host.appendChild(s);
    }
  }
  function count(cfg) { var c = (cfg.motion && cfg.motion.petalCount) || { desktop: 16, mobile: 8 }; return innerWidth < 700 ? c.mobile : c.desktop; }

  /* Layered hero depth: back plates move slowest */
  function heroParallax() {
    var hero = document.getElementById('hero'); if (!hero || RM()) return;
    var SP = { background: .12, mandap: .2, couple: .3, foreground: .5 }, tick = false;
    function up() {
      tick = false; var y = scrollY; if (y > innerHeight * 1.2) return;
      [].forEach.call(hero.querySelectorAll('[data-layer]'), function (im) { im.style.translate = '0 ' + (y * (SP[im.dataset.layer] || 0)).toFixed(1) + 'px'; });
    }
    addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(up); } }, { passive: true });
  }

  function toast(msg) {
    var t = document.getElementById('toast'); if (!t) return; t.textContent = msg; t.hidden = false;
    requestAnimationFrame(function () { t.classList.add('is-on'); });
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('is-on'); setTimeout(function () { t.hidden = true; }, 400); }, 3200);
  }

  function init(cfg) {
    var n = count(cfg);
    petals(document.getElementById('heroFx'), n); sparks(document.getElementById('heroFx'), Math.round(n / 2));
    petals(document.getElementById('closingFx'), n); sparks(document.getElementById('closingFx'), 8);
    heroParallax();
    document.addEventListener('visibilitychange', function () { document.documentElement.classList.toggle('fx-paused', document.hidden); });
  }
  window.PixeloraFX = { init: init, petals: petals, sparks: sparks, toast: toast, reduced: RM, count: count };
})();
