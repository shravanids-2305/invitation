# Asset Guide — Royal Wedding Experience (image-sequence edition)

Formats: WebP (JPG fallback ok). Hero/ceremony plates 2400×1350 (16:9), <350 KB each.
Transparent cut-outs: WebP with alpha. Gallery: long edge 2000px, <300 KB.

## A. Real memories (customer supplied — never AI)
- couple/bride.webp, groom.webp, couple.webp
- story/01–06.webp (or reuse engagement/prewedding)
- engagement/01…n.webp, prewedding/01…n.webp
- Optional: engagement video MP4 + poster (user-triggered playback only)

## B. AI character system (consistency)
1. Generate bride + groom reference sheet FIRST (front, 3/4, full-body, jewellery close-up). Save as couple/reference-*.webp.
2. Reuse the same reference image in every later generation; keep a fixed "character description" text block in every prompt.
3. Generate per ceremony as POSE SETS (same scene, small action changes) so crossfades read as motion.
4. Generate backgrounds EMPTY (no couple) when parallax layers are wanted, then couple separately with transparent background.

## C. Ceremony pose sets (assets/sequences/<id>/NN.webp)
| Ceremony | Poses | Pose order |
|---|---|---|
| Haldi | 3 | laughing seated → hands raised/clapping → petal toss |
| Mehendi | 3 | bride seated (henna) → henna close-up of hands → couple smiling |
| Sangeet | 4 | couple facing → spin → hands joined → bow/applause |
| Varmala | 5 | face-to-face → bride lifts garland → groom bows → garland placed → smile |
| Saat Phere | 3 | standing at fire → walking step → final pose |
| Reception | 3 | entrance → mid-walk → stage |
Plus per ceremony: environment plate (empty) for parallax, foreground flower plate (transparent).

## D. Hero / closing
hero/venue.webp, mandap.webp, couple-cutout.webp (alpha), flowers-fg.webp (alpha), poster.webp; closing/ same set.

## E. Decorations (SVG preferred, drawn in code where possible)
Corner florals, gold dividers, wax seal texture (optional), petals (SVG in code), mandala.

## F. Event details checklist
Dates, timings, venues, addresses, Google Maps links, family names, dress codes, RSVP deadline & endpoint, music file (licensed).

## Rules
- No random stock photos as final assets; reference images are mood only.
- No AI images for real past events.
- Every image needs alt text in config.js.

## Added in final build
- Closing scene: `assets/sequences/closing/background.webp, couple.webp (alpha), flowers-fg.webp (alpha), poster.webp`
- Optional short loops (customer supplied, 5–12 s, H.264 MP4 + WebM): `hero.video`, ceremony `video`
- Venue photos: set `venues[].photo`; ceremony extra photos: `ceremonies[].photos`
