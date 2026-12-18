# The Royal Wedding Experience — Pixelora Studio
Premium cinematic Indian wedding invitation. Pure HTML/CSS/vanilla JS. No build step, no dependencies.

## Run locally
Open `index.html` (or `python3 -m http.server 8000` and visit http://localhost:8000).

## Customise for a client
Edit **only `js/config.js`**, then drop images into `assets/`. See `docs/CUSTOMIZATION-GUIDE.md` and `docs/ASSET-GUIDE.md`.
All `[Demo]` text is fictional placeholder data. Missing images never break the page — clear "add photo" frames and themed scenes appear instead.

## What is inside
Envelope intro (skip/replay/session memory) · layered parallax hero · family · real-photo story timeline · real-memory gallery + lightbox · live countdown ·
6 ceremony chapters (pose crossfade + per-ceremony motion, maps, Google Calendar, .ics) · venues · RSVP form · music toggle · closing scene.

## Honest limitations
- RSVP only works when `rsvp.endpoint` points to a real service (Formspree, Google Apps Script, your API). Without it the form says nothing was saved; if `social.whatsapp` is set it offers a WhatsApp send instead.
- Ceremony "motion" is image poses + CSS/SVG — not video. Optional customer-supplied short videos are supported (`hero.video`, ceremony `video`).
- Music appears only when `music.src` is set (customer-supplied or licensed). It never autoplays.
- Fonts load from Google Fonts; offline it falls back to Georgia/system fonts.
- Images are not included. Use your own generated/real photos — reference photos are not licensed for delivery.
