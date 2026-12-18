/* =========================================================
   PIXELORA STUDIO — THE ROYAL WEDDING EXPERIENCE
   CENTRAL CONFIGURATION  (the ONLY file edited per client)
   ---------------------------------------------------------
   Everything marked [DEMO] is fictional placeholder data.
   Replace it before delivery. Missing images are handled
   gracefully: the site shows a tasteful "add photo" frame.
   ========================================================= */
window.WEDDING_CONFIG = {

  /* ---------- 1. COUPLE  [DEMO] ---------- */
  couple: {
    bride: "Riya",
    groom: "Aarav",
    displayOrder: "groom-first",            // "groom-first" => "Aarav & Riya"
    monogram: "A&R",                        // shown on the wax seal
    portraits: {
      bride:  "assets/images/couple/bride.webp",
      groom:  "assets/images/couple/groom.webp",
      couple: "assets/images/couple/couple.webp"
    }
  },

  /* ---------- 2. FAMILIES  [DEMO] ---------- */
  families: {   // DEMO names + portraits: replace with the real parents' names and photo before sending
    groom: { heading: "Groom's Family", parents: ["Mr. Rajesh Sharma & Mrs. Sunita Sharma"], children: ["Aarav (Groom)", "Vivaan & Ananya"], grandparents: [], photo: "assets/images/family/groom.webp" },
    bride: { heading: "Bride's Family", parents: ["Mr. Mohan Mehta & Mrs. Rekha Mehta"],    children: ["Riya (Bride)", "Aryan & Ishita"],  grandparents: [], photo: "assets/images/family/bride.webp" }
  },

  /* ---------- 3. WORDING ---------- */
  text: {
    introCaption: "A Special Invitation Awaits",
    heroEyebrow:  "A Celebration of Love",
    heroLine:     "Together with our families, we invite you to celebrate our wedding.",
    familyMessage:"With the blessings of our families and the love of those closest to us, we joyfully invite you to be part of our wedding celebration.",
    closingLine:  "Your presence will make our celebration even more special.",
    closingSign:  "With love and gratitude,",
    footer:       "Crafted with love by Pixelora Studio."
  },

  /* ---------- 4. WEDDING OVERVIEW  [DEMO] ---------- */
  wedding: {
    startDate: "2027-02-15",                // first ceremony day
    endDate:   "2027-02-18",
    countdownTarget: "2027-02-18T19:00:00+05:30",   // ISO, with timezone
    city: "Nashik, Maharashtra, India",
    mainVenue: "Chopda Lawns",
    passedMessage: "Our celebration has begun — thank you for being part of it."
  },

  /* ---------- 5. SECTIONS ON/OFF + ORDER ---------- */
  sections: {
    intro: true, hero: true, family: true, story: true,
    gallery: true, countdown: true, ceremonies: true,
    venue: true, closing: true
  },

  /* ---------- 6. HERO ---------- */
  hero: {
    // Layered parallax (back -> front). Any missing layer is skipped.
    layers: {
      background: "assets/images/hero/venue.webp",
      mandap:     "assets/images/hero/mandap.webp",
      couple:     "assets/images/hero/couple-cutout.webp",  // transparent WebP
      foreground: "assets/images/hero/flowers-fg.webp"      // transparent WebP
    },
    poster: "assets/images/hero/poster.webp",               // used if layers fail
    video: { mp4:"", webm:"" },                               // optional short loop (customer supplied)
    poseSequence: []                                        // optional subtle pose crossfade
  },

  /* ---------- 7. OUR STORY  (REAL photos only) ---------- */
  story: [
    { id:"beginning", title:"The Beginning",            text:"[Demo] Where it all began.",      image:"assets/images/story/01.webp", alt:"" },
    { id:"meeting",   title:"Our First Meeting",        text:"[Demo] The day we first met.",    image:"assets/images/story/02.webp", alt:"" },
    { id:"connect",   title:"The Moment We Connected",  text:"[Demo] When we knew.",            image:"assets/images/story/03.webp", alt:"" },
    { id:"engage",    title:"The Engagement",           text:"[Demo] Yes, forever.",            image:"assets/images/engagement/01.webp", alt:"" },
    { id:"prewed",    title:"Our Pre-Wedding Memories", text:"[Demo] Adventures together.",     image:"assets/images/prewedding/01.webp", alt:"" },
    { id:"forever",   title:"The Beginning of Forever", text:"[Demo] And now, our wedding.",    image:"assets/images/story/06.webp", alt:"" }
  ],

  /* ---------- 8. REAL-MEMORY GALLERY ---------- */
  gallery: {
    // size: "feature" | "tall" | "wide" | "small"   type: "image" | "video"
    items: [
      { type:"image", category:"engagement", src:"assets/images/engagement/01.webp", thumb:"", caption:"Ring ceremony", alt:"", size:"feature" },
      { type:"image", category:"prewedding", src:"assets/images/prewedding/01.webp", thumb:"", caption:"Pre-wedding shoot", alt:"", size:"tall" },
      { type:"image", category:"engagement", src:"assets/images/engagement/02.webp", thumb:"", caption:"Smiles together", alt:"", size:"small" },
      { type:"image", category:"prewedding", src:"assets/images/prewedding/02.webp", thumb:"", caption:"Golden hour", alt:"", size:"wide" },
      { type:"image", category:"prewedding", src:"assets/images/prewedding/03.webp", thumb:"", caption:"Together, always", alt:"", size:"small" },
      { type:"image", category:"engagement", src:"assets/images/engagement/03.webp", thumb:"", caption:"A quiet moment", alt:"", size:"tall" }
      // { type:"video", src:"assets/videos/engagement.mp4", poster:"assets/images/engagement/video-poster.webp", caption:"", size:"wide" }
    ]
  },

  // Shows a small "Demo visual" tag on ceremony images that are illustrative, not real memories. Set false for final delivery.
  showDemoBadges: true,

  /* ---------- 9. CEREMONIES (data-driven, reorderable) ----------
     Each ceremony is a "scene" built from image POSES, not video:
       layers   = parallax plates (bg / couple / fg)
       poses    = ordered stills, crossfaded with subtle camera moves
       motion   = which CSS/SVG motion recipe runs (see ceremonies.js)
     Reorder by moving objects. Disable with enabled:false.
  ------------------------------------------------------------- */
  ceremonies: [
    { id:"haldi", enabled:true, name:"Haldi", date:"2027-02-15", time:"11:00 AM",
      dressCode:"Yellow & ivory",
      tagline:"Let the celebrations begin with sunshine, laughter and a little Haldi magic.",
      description:"[Demo] A joyful morning of turmeric, marigolds and family.",
      theme:{ bg:"#FBEFC9", accent:"#E0A526", ink:"#493C36", grade:"warm-yellow" },
      motion:"petal-shower",
      poses:["assets/sequences/haldi/01.webp"],
      poster:"assets/sequences/haldi/01.webp", photos:[],
      focus:"50% 38%", alt:"Bride and groom laughing together during their Haldi ceremony, surrounded by yellow flowers and marigold petals", demo:true },

    { id:"mehendi", enabled:true, name:"Mehendi", date:"2027-02-15", time:"4:00 PM",
      dressCode:"Sage green & pastel",
      tagline:"Beautiful patterns, joyful hearts and memories painted with love.",
      description:"[Demo] Henna, jasmine and music under soft evening light.",
      theme:{ bg:"#E9EFE4", accent:"#2F6B52", ink:"#2F3A33", grade:"soft-green" },
      motion:"henna-draw",
      poses:["assets/sequences/mehendi/01.webp"],
      poster:"assets/sequences/mehendi/01.webp", photos:[],
      focus:"45% 40%", alt:"Groom and bride seated close together on a floral swing during the Mehendi ceremony", demo:true },

    { id:"sangeet", enabled:true, name:"Sangeet", date:"2027-02-16", time:"7:30 PM",
      dressCode:"Wine, emerald or champagne",
      tagline:"An evening of music, dance and unforgettable celebrations.",
      description:"[Demo] Stage lights, music and a night to dance.",
      theme:{ bg:"#2A1218", accent:"#E4C98F", ink:"#F8F4EC", grade:"stage-wine" },
      motion:"stage-lights",
      poses:["assets/sequences/sangeet/01.webp"],
      poster:"assets/sequences/sangeet/01.webp", photos:[],
      focus:"45% 45%", alt:"Couple dancing on a lit stage at the Sangeet while guests applaud", demo:true },

    { id:"varmala", enabled:true, name:"Varmala", date:"2027-02-17", time:"5:30 PM",
      dressCode:"Traditional bridal & groom attire",
      tagline:"Two hearts, one promise, and a beautiful beginning.",
      description:"[Demo] The exchange of garlands at golden hour.",
      theme:{ bg:"#FFF9F2", accent:"#C7A66A", ink:"#493C36", grade:"golden-hour" },
      motion:"garland-sequence",
      // Pose order matters: 1 face-to-face, 2 bride lifts garland, 3 groom bows, 4 garland placed, 5 smiles
      poses:["assets/sequences/varmala/01.webp"],
      poster:"assets/sequences/varmala/01.webp", photos:[],
      focus:"50% 35%", alt:"Bride and groom exchanging garlands at a floral mandap at sunset", demo:true },

    { id:"saat-phere", enabled:true, name:"Saat Phere", date:"2027-02-17", time:"8:00 PM",
      dressCode:"Complete traditional wedding attire",
      tagline:"Seven sacred steps, countless promises, and a lifetime together.",
      description:"[Demo] The sacred vows around the holy fire.",
      theme:{ bg:"#3A0F16", accent:"#F0B454", ink:"#FFF9F2", grade:"fire-glow" },
      motion:"sacred-fire",
      poses:["assets/sequences/saat-phere/01.webp"]   /* swap for your animated .gif path when ready */,
      poster:"assets/sequences/saat-phere/01.webp", photos:[],
      focus:"80% 40%", alt:"Bride and groom beside the sacred fire during the Saat Phere ceremony", demo:true },

    { id:"reception", enabled:true, name:"Reception", date:"2027-02-18", time:"7:00 PM",
      dressCode:"Evening formal — champagne & ivory",
      tagline:"Join us as we celebrate the beginning of forever.",
      description:"[Demo] An elegant evening to toast the newlyweds.",
      theme:{ bg:"#F4EAD5", accent:"#B8924F", ink:"#493C36", grade:"champagne-evening" },
      motion:"grand-entrance",
      poses:["assets/sequences/reception/01.webp"],
      poster:"assets/sequences/reception/01.webp", photos:[],
      focus:"50% 35%", alt:"Bride and groom sharing a quiet moment in a candlelit ballroom", demo:true }
  ],

  /* ---------- 9b. CLOSING SCENE ---------- */
  closing: {
    layers: { background:"assets/sequences/closing/background.webp", couple:"assets/sequences/closing/couple.webp", foreground:"assets/sequences/closing/flowers-fg.webp" },
    poster: "assets/sequences/closing/poster.webp"
  },

  /* ---------- 10. VENUES (Google Maps links, directions and embeds are generated from these) ----------
     Leave latitude/longitude blank to use the address. Leave a venue's address blank => "Venue location will be updated soon."
     receptionVenue left blank => the reception uses weddingVenue. A ceremony can override with its own  location:{...}  */
  weddingVenue: {
    name: "Chopda Lawns", fullAddress: "Gangapur Road", city: "Nashik", state: "Maharashtra", country: "India",
    googleMapsUrl: "", latitude: "", longitude: ""
  },
  receptionVenue: {
    name: "", fullAddress: "", city: "", state: "", country: "", googleMapsUrl: "", latitude: "", longitude: ""
  },

  /* ---------- 12. MUSIC (never autoplays with sound) ---------- */
  music: { src:"", title:"", loop:true, volume:0.5 },   // customer-supplied/licensed file only

  /* ---------- 13. THEME TOKENS (mapped to CSS variables) ---------- */
  theme: {
    ivory:"#F8F4EC", cream:"#FFF9F2", champagne:"#C7A66A", softGold:"#E4C98F",
    mutedRose:"#D9A9A7", blush:"#EBC9C6", sage:"#A8B6A0", deepWine:"#743B43", espresso:"#493C36",
    fontHeading:"'Cormorant Garamond', serif",
    fontBody:"'DM Sans', sans-serif",
    fontScript:"'Allura', cursive"
  },

  /* ---------- 14. MOTION / PERFORMANCE ---------- */
  motion: { petalCount:{ desktop:18, mobile:8 }, introMaxSeconds:6, skipIntroIfSeen:true },

  /* ---------- 15. SOCIAL / BRAND ---------- */
  social: { instagram:"", whatsapp:"", hashtag:"#AaravWedsRiya" },
  brand:  { name:"Pixelora Studio", url:"" }
};
