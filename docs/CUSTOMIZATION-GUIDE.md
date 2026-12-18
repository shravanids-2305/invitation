# Customization Guide
Everything lives in `js/config.js`.

| Want to… | Edit |
|---|---|
| Change couple / monogram / order | `couple` (`displayOrder`: "groom-first" or "bride-first") |
| Dates & countdown | `wedding.startDate/endDate/countdownTarget` (ISO with timezone) |
| Wording | `text.*` |
| Families | `families.bride/groom` (`parents`, `grandparents`, `photo`) |
| Hide a section | `sections.<name> = false` (nav link disappears too) |
| Story timeline | `story[]` — add/remove/reorder entries |
| Gallery | `gallery.items[]` — `size`: feature, tall, wide, small; `category` creates filter chips; `type:"video"` supported |
| Ceremonies | `ceremonies[]` — order = array order; `enabled:false` hides; edit name/date/time/venue/address/dressCode/tagline/description/`mapsUrl` |
| Ceremony look | `theme {bg, accent, ink}` and `motion`: petal-shower, henna-draw, stage-lights, garland-sequence, sacred-fire, grand-entrance |
| Ceremony images | `poses[]` (2–5 stills per scene, crossfaded). Optional `poseLabels[]`, `photos[]`, `video {mp4,webm,poster}`, `duration` (hours, for calendar) |
| Venues | `venues[]` (`mapsUrl`, `parking`, `photo`, `ceremonyId` to show a ceremony's date/time) |
| RSVP | `rsvp.endpoint` (see below), `deadline`, `mealOptions`, `maxGuests`, `enabled` |
| Music | `music.src` (customer-supplied/licensed file) |
| Colours & fonts | `theme.*` (fonts must also be loaded in `index.html`) |
| Intro | `sections.intro=false` to disable; `motion.skipIntroIfSeen` |

## Connecting RSVP
Set `rsvp.endpoint` to a URL that accepts a JSON POST. Fields sent: `name, phone, email, guests, attendance, ceremonies[], dietary, message`.
- **Formspree:** create a form, paste its URL (accepts JSON with `Accept: application/json`).
- **Google Apps Script:** deploy a Web App with `doPost(e)` writing JSON to a Sheet (enable CORS-friendly response).
- **Own API:** return HTTP 2xx on success.
Test with a real submission before delivery; the site only shows "received" on a 2xx response.

## Maps
Open the venue in Google Maps → Share → copy link → paste in `mapsUrl`. Never invent coordinates.
