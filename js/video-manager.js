/* Media: optional hero video (lazy, pauses off-screen, falls back to images) + music toggle (never autoplays). */
(function () {
  'use strict';
  var audio, btn, cfg, on = false, listeners = [];
  function toast(m) { if (window.PixeloraFX) window.PixeloraFX.toast(m); }
  function sync() { if (btn) { btn.setAttribute('aria-pressed', String(on)); btn.setAttribute('aria-label', on ? 'Mute music' : 'Play music'); btn.classList.toggle('is-on', on); } listeners.forEach(function (f) { f(on); }); }
  function toggle() {
    var M = cfg.music || {}; if (!M.src) { toast('No music file set yet — add one in config.js (music.src).'); return; }
    if (!audio) { audio = new Audio(); audio.preload = 'none'; audio.loop = M.loop !== false; audio.volume = M.volume == null ? .5 : M.volume; audio.src = M.src;
      audio.addEventListener('error', function () { on = false; sync(); toast('Music could not be loaded.'); }); }
    if (on) { audio.pause(); on = false; sync(); return; }
    var p = audio.play(); on = true; sync();
    if (p && p.catch) p.catch(function () { on = false; sync(); toast('Your browser blocked playback. Tap again to play.'); });
  }
  function heroVideo() {
    var v = (cfg.hero || {}).video, host = document.getElementById('heroLayers'); if (!v || !(v.mp4 || v.webm) || !host) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData)) return;
    var el = document.createElement('video'); el.muted = true; el.loop = true; el.playsInline = true; el.preload = 'metadata'; el.setAttribute('aria-hidden', 'true'); el.className = 'hero__video';
    ['webm', 'mp4'].forEach(function (k) { if (v[k]) { var s = document.createElement('source'); s.src = v[k]; s.type = 'video/' + k; el.appendChild(s); } });
    el.addEventListener('error', function () { el.remove(); }, true); el.addEventListener('playing', function () { el.classList.add('is-ready'); });
    host.appendChild(el);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var p = el.play(); if (p && p.catch) p.catch(function () {}); } else el.pause(); }); }).observe(host);
  }
  function init(c) {
    cfg = c; heroVideo();
    if ((c.music || {}).src) {
      btn = document.createElement('button'); btn.className = 'music-btn'; btn.type = 'button'; btn.setAttribute('aria-pressed', 'false'); btn.setAttribute('aria-label', 'Play music');
      btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="7" cy="18" r="2.4" fill="currentColor"/><circle cx="17" cy="16" r="2.4" fill="currentColor"/></svg><i class="music-btn__x" aria-hidden="true"></i>';
      btn.addEventListener('click', toggle); document.body.appendChild(btn);
    }
  }
  window.PixeloraMedia = { init: init, toggle: toggle, has: function () { return !!(cfg && cfg.music && cfg.music.src); }, onChange: function (f) { listeners.push(f); } };
})();
