/* Our Story: editorial timeline from config.story. Real photos only; missing ones show a clear placeholder. */
(function () {
  'use strict';
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }

  function placeholder(src, label) {
    var d = el('div', 'photo-ph'); d.setAttribute('role', 'img'); d.setAttribute('aria-label', 'Photo to be added: ' + label);
    d.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M12 6v12M6 12h12" stroke="currentColor" fill="none" stroke-width="1"/><rect x="2.5" y="2.5" width="19" height="19" fill="none" stroke="currentColor" stroke-width=".6"/></svg>';
    d.appendChild(el('span', 'photo-ph__t', 'Add photo'));
    d.appendChild(el('span', 'photo-ph__p', src || 'no path set'));
    return d;
  }

  function render(cfg) {
    var m = document.getElementById('storyMount'); if (!m) return;
    var parallax = [];
    cfg.story.forEach(function (s, i) {
      var a = el('article', 'story-item story-item--' + (i % 3) + (i % 2 ? ' is-flip' : '')); a.id = 'story-' + s.id;
      var fig = el('figure', 'story-media reveal-mask'), frame = el('div', 'story-frame');
      if (s.image) {
        var im = new Image(); im.alt = s.alt || s.title; im.loading = i < 2 ? 'eager' : 'lazy'; im.decoding = 'async';
        im.onerror = function () { im.replaceWith(placeholder(s.image, s.title)); };
        im.src = s.image; frame.appendChild(im);
      } else frame.appendChild(placeholder('', s.title));
      fig.appendChild(frame); parallax.push(frame);
      var c = el('div', 'story-copy reveal');
      c.appendChild(el('span', 'story-no', String(i + 1).padStart(2, '0')));
      c.appendChild(el('h3', '', s.title));
      if (s.text) c.appendChild(el('p', '', s.text));
      a.appendChild(fig); a.appendChild(c); m.appendChild(a);
    });
    initParallax(parallax);
  }

  /* Subtle depth: moves the photo inside its frame. Off for reduced motion and small screens. */
  function initParallax(frames) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var ticking = false;
    function update() {
      ticking = false; if (innerWidth < 901) { frames.forEach(function (f) { f.style.setProperty('--py', '0px'); }); return; }
      var vh = innerHeight;
      frames.forEach(function (f) {
        var r = f.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh; f.style.setProperty('--py', (p * -28).toFixed(1) + 'px');
      });
    }
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update); update();
  }

  window.PixeloraStory = { init: render };
})();
