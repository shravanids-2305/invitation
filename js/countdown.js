/* Live countdown to config.wedding.countdownTarget. Shows a celebration message once passed. */
(function () {
  'use strict';
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function init(cfg) {
    var host = document.getElementById('countdownMount'); if (!host) return;
    var target = new Date(cfg.wedding.countdownTarget || cfg.wedding.startDate + 'T10:00:00');
    if (isNaN(target)) { host.hidden = true; return; }
    host.setAttribute('role', 'timer'); host.setAttribute('aria-label', 'Time remaining until the wedding');
    var frame = el('div', 'cd__frame');
    frame.innerHTML = '<svg class="cd__c c1" aria-hidden="true"><use href="#orn-corner"/></svg><svg class="cd__c c2" aria-hidden="true"><use href="#orn-corner"/></svg><svg class="cd__c c3" aria-hidden="true"><use href="#orn-corner"/></svg><svg class="cd__c c4" aria-hidden="true"><use href="#orn-corner"/></svg>';
    var row = el('div', 'cd__row'), nums = {}, sr = el('p', 'sr-only'); sr.setAttribute('aria-live', 'polite');
    ['Days', 'Hours', 'Minutes', 'Seconds'].forEach(function (u) {
      var cell = el('div', 'cd__cell'), n = el('span', 'cd__num', '00'); n.setAttribute('aria-hidden', 'true');
      cell.appendChild(n); cell.appendChild(el('span', 'cd__lbl', u)); row.appendChild(cell); nums[u] = n;
    });
    frame.appendChild(row); host.appendChild(frame); host.appendChild(sr);
    var msg = el('p', 'cd__msg', cfg.wedding.passedMessage || 'Our celebration has begun.'); msg.hidden = true; host.appendChild(msg);
    var iv, lastMin = -1;
    function set(k, v) { var s = String(v).padStart(2, '0'); if (nums[k].textContent !== s) { nums[k].textContent = s; nums[k].classList.remove('tick'); void nums[k].offsetWidth; nums[k].classList.add('tick'); } }
    function tick() {
      var d = target - new Date();
      if (d <= 0) { frame.hidden = true; msg.hidden = false; sr.textContent = msg.textContent; clearInterval(iv); return; }
      var s = Math.floor(d / 1000);
      set('Days', Math.floor(s / 86400)); set('Hours', Math.floor(s % 86400 / 3600)); set('Minutes', Math.floor(s % 3600 / 60)); set('Seconds', s % 60);
      var m = Math.floor(s / 60); if (m !== lastMin) { lastMin = m; sr.textContent = Math.floor(s / 86400) + ' days, ' + Math.floor(s % 86400 / 3600) + ' hours and ' + Math.floor(s % 3600 / 60) + ' minutes to go'; }
    }
    tick(); iv = setInterval(tick, 1000);
  }
  window.PixeloraCountdown = { init: init };
})();
