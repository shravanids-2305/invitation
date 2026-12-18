/* Google Maps helper. Every link/embed is generated from config.js (weddingVenue / receptionVenue / ceremony.location). Nothing is invented:
   if a venue has no address or coordinates, it shows "Venue location will be updated soon." */
(function () {
  'use strict';
  var enc = encodeURIComponent;
  function has(x) { return x !== undefined && x !== null && String(x).trim() !== ''; }
  function coords(v) { return v && has(v.latitude) && has(v.longitude) && !isNaN(+v.latitude) && !isNaN(+v.longitude) ? (+v.latitude + ',' + +v.longitude) : ''; }
  function addr(v) { return v ? [v.fullAddress, v.city, v.state, v.country].filter(has).join(', ') : ''; }
  function query(v) { return coords(v) || [v.name, addr(v)].filter(has).join(', '); }
  function ready(v) { return !!(v && (coords(v) || has(v.fullAddress))); }
  function search(v) { return ready(v) ? (has(v.googleMapsUrl) ? v.googleMapsUrl : 'https://www.google.com/maps/search/?api=1&query=' + enc(query(v))) : ''; }
  function directions(v) { return ready(v) ? 'https://www.google.com/maps/dir/?api=1&destination=' + enc(query(v)) : ''; }
  function embed(v) { return ready(v) ? 'https://www.google.com/maps?q=' + enc(query(v)) + '&output=embed' : ''; }
  /* venue for a ceremony: its own `location`, else receptionVenue (reception only, if configured), else weddingVenue */
  function forCeremony(cfg, c) {
    if (c.location && ready(c.location)) return c.location;
    if (c.id === 'reception' && ready(cfg.receptionVenue)) return cfg.receptionVenue;
    return cfg.weddingVenue || null;
  }
  function link(label, href, cls) { var a = document.createElement('a'); a.className = cls || 'btn btn--sm'; a.textContent = label; a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }
  function actions(v) {
    var w = document.createDocumentFragment();
    if (!ready(v)) { var p = document.createElement('span'); p.className = 'chapter__note'; p.textContent = 'Venue location will be updated soon.'; w.appendChild(p); return w; }
    w.appendChild(link('View Location on Google Maps', search(v))); w.appendChild(link('Get Directions', directions(v)));
    return w;
  }
  function frame(v) {
    if (!ready(v)) return null;
    var f = document.createElement('iframe'); f.className = 'venue__map'; f.src = embed(v); f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    f.title = 'Map of ' + (v.name || 'venue'); f.setAttribute('allowfullscreen', ''); return f;
  }
  window.PixeloraMaps = { ready: ready, address: addr, search: search, directions: directions, embed: embed, forCeremony: forCeremony, actions: actions, frame: frame };
})();
