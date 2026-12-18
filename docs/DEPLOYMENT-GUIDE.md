# Deployment (Vercel — static site)
1. Replace demo data and add assets (see ASSET-GUIDE.md). Compress images (WebP, <350 KB hero/scenes) and keep videos short (5–12 s).
2. Push the folder to a Git repo, or run `npx vercel` inside it.
3. Framework preset: **Other**. Build command: none. Output directory: `.` (root).
4. `vercel.json` (included) adds caching and basic security headers.
5. Add the client's domain in Vercel → Settings → Domains.
Also works on Netlify, Cloudflare Pages, GitHub Pages or any static host.

## Pre-launch checklist
- No `[Demo]` text left (search `config.js`).
- Every `mapsUrl` opens the right place; calendar buttons show correct times.
- RSVP endpoint tested; `countdownTarget` has the correct timezone (e.g. `+05:30`).
- Open on a real Android phone and iPhone; check the envelope intro, gallery swipe, drawer menu.
- Music file licensed; `alt` text added for story/gallery images.
