# Eco Car Wash — website

Single-page site for **Eco Car Wash / ايكو مغسلة سيارات**, Mishrifah, Jeddah.
Plain HTML/CSS/JS — no build step, no dependencies, no framework.

## Run it

Open `index.html` directly, or serve it:

```bash
npx --yes serve -l 5190 .
```

## Deliberately different from the Kleza build

Both sites are car washes in Jeddah, so they were designed to share nothing visually.

| | Kleza | Eco |
|---|---|---|
| Theme | Dark luxury | **Light** |
| Colour | Black + gold/chrome | **Lime → teal → azure** (from your logo) |
| Geometry | Hexagon honeycomb | **Chevrons / diagonals** (from your signage) |
| Display type | Sora | **Outfit** |
| Arabic type | Tajawal | **IBM Plex Sans Arabic** |
| Reveal | Fade up | **Diagonal clip-path wipe** |
| Services | Static grid | **Sticky stacking cards** |
| Process | Vertical filling rail | **Pinned horizontal scroll** |
| Reviews | Arrow carousel | **Multi-column infinite drift** |
| Buttons | Shine sweep | **Magnetic (pulls toward cursor)** |
| Hero bg | Full-bleed photo | **Framed photo + animated gradient mesh** |

## Business details baked in

| Field | Value | Where |
|---|---|---|
| Phone | 050 222 9211 → `tel:+966502229211` | 7 places |
| Address | Al-Madinah Al-Munawarah Rd, Mishrifah, Jeddah 22230 | `#visit`, footer, JSON-LD |
| Hours | Open 24 hours, 7 days | hero tag, `#visit`, JSON-LD |
| Rating | 4.3 ★ / 1,659 reviews | hero tag, `.figs`, JSON-LD |
| WhatsApp | wa.me/966502229211 | `#visit`, footer |
| TikTok | @eco.wash0 | `#visit`, footer, JSON-LD `sameAs` |
| Snapchat | eco.wash0 | `#visit`, footer, JSON-LD `sameAs` |
| Maps | maps.app.goo.gl short link | hero, `#visit`, reviews CTA |

Language is **Arabic by default** (markup ships Arabic, so no flash of English);
EN toggle in the nav, remembered in `localStorage` under `eco-lang`.

## ⚠️ Three things to check before this goes live

1. **Interior cleaning is not advertised anywhere.** Your own owner reply on Google says
   *"Interior cleaning service has been cancelled. Due to numerous problems and parking
   congestion."* The site therefore sells exterior work only, and the services note says
   "we're an exterior wash". **If interior service is back, tell me and I'll add it.**

2. **No eco/sustainability claims.** You said "eco" is just the name, so there is not one
   word about water recycling, biodegradable soap or green credentials. Don't let anyone
   add them later without the certification to back it up.

3. **Review cards show no star ratings.** Your aggregate is 4.3, which means the reviews
   are a mix — I don't know each individual review's score, so inventing "5 stars" on each
   card would be fabricating data. The honest 4.3 / 1,659 aggregate is shown prominently
   instead. If you can tell me the real per-review scores, I'll add stars.

Reviews are quoted verbatim, positive ones only, no owner replies — as you asked. Two
were left out on purpose: one quoted a specific price (conflicts with "no pricing"), and
one was garbled mid-sentence.

## ⚠️ Replace the photos

The 8 images in `assets/img/` are **AI-generated** (Higgsfield, `z_image`), prompted from
your Google Maps photos to match the real bay: charcoal walls, lime-green band, angular
chevron LED arrays, yellow floor arrows, wet paver floor. They are stand-ins.

| File | Used for | Ideal size |
|---|---|---|
| `hero.jpg` | hero photo | 1600×900 |
| `gloss.jpg` | "Why here" split section | 1400×1050 |
| `foam.jpg` | gallery banner (wide crop) | 1200×900 |
| `jet.jpg` | gallery tile | 1000×1333 |
| `wheel.jpg` | gallery tile | 1000×1000 |
| `dry.jpg` | gallery tile | 1000×1000 |
| `glass.jpg` | gallery tile | 1000×1000 |
| `front.jpg` | gallery tile (wide) | 1600×900 |

Overwrite the filenames — no code changes needed. Keep each JPEG 120–250 KB.


## Next steps

1. Replace the AI photos with real ones.
2. Host it — static, so Netlify / Cloudflare Pages / GitHub Pages all work free.
3. Update `canonical`, `og:url` and `og:image` in `index.html` if you move to a custom
   domain, then add the URL to your Google Business Profile and the linktr.ee.
