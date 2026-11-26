# Sri Venkateshwara Motors, TVS Anekal: spec site

A one-page site, in English, Kannada and Tamil, for the TVS showroom on Anekal–Hosur Road, Anekal (Google Maps: https://maps.app.goo.gl/U51DyTgx9GFXbBPn7). It is a design preview to show the dealer. Nothing here is approved by the dealer or by TVS Motor Company.

## Run

```
npm install
npm run dev
npm run build
```

Astro 6 static, Tailwind v4 through the Vite plugin. `package.json` pins `vite` to Astro's version because `@tailwindcss/vite` otherwise pulls a newer Vite whose bundler breaks the build.

Environment:

| Variable | Use |
|---|---|
| `SITE_URL` | Origin for canonical, hreflang, sitemap and JSON-LD URLs |
| `BASE_PATH` | Path prefix, `/sri-venkateshwara-motors` on GitHub Pages |
| `PUBLIC_ANALYTICS_DOMAIN` | Turns analytics on. Set it to the domain registered in Plausible (or a compatible host). Unset, no script loads. On GitHub Pages set it as a repository variable |
| `PUBLIC_ANALYTICS_SRC` | Optional script URL for self-hosted Plausible. Defaults to plausible.io/js/script.js |
| `PUBLIC_INDEX=true` | Allows indexing. Unset, every page is `noindex` and `robots.txt` disallows all. Set it only when the dealer owns the site on their own domain |

## Pages and files

- `/card/`, `/kn/card/`, `/ta/card/`: digital visiting card (Save contact via `/contact.vcf`, Call, WhatsApp, Directions, WhatsApp starters, showrooms, share). Point printed QR codes here.
- `/` English, `/kn/` Kannada, `/ta/` Tamil. One component (`src/components/Page.astro`) renders all three from `src/data/i18n.ts`, linked with hreflang.
- `/llms.txt`, `/llms-full.txt` and `/index.md` give a plain-text copy for AI assistants. `/robots.txt` and the sitemap are generated.
- JSON-LD: `MotorcycleDealer` with address, geo, hours, area served and offers; `WebPage`; `FAQPage`. No rating or review markup.

## Analytics

Cookie-free Plausible, so no consent banner. `src/scripts/app.ts` (`analytics()`) sends one delegated set of events: **Call** (from), **WhatsApp** (intent read from each message tag, language, model, from), **Directions**, **Language switch**, **Finder used**, **Calculator used**, **FAQ opened**, **Map loaded** and **Section view**. In Plausible add these as custom goals; `WhatsApp` and `Call` are the conversions. Nothing personal is sent.

## Data

- `src/data/site.ts`: name, address, phone, WhatsApp, hours, areas, and `showrooms` (three branches; two wait for addresses). One source for every place these appear.
- `src/data/fuel.json`: Bengaluru petrol price, its date and source. The fuel-cost line and the running-cost calculator read it. Update it by hand (IOCL, HPCL and BPCL block automated requests; the aggregators that allow them forbid commercial reuse). A daily automatic update can be added to the deploy once a source gives written permission.
- `src/data/models.ts`: models, engine or battery, mileage or range, indicative starting price and the finder's use tags.
- `src/data/i18n.ts`: all copy in three languages.

- `src/data/wa.ts`: every WhatsApp message, per button and language. Each ends with a tag such as `(web: price · ಕನ್ನಡ)` so the showroom sees which button sent it and which language to reply in. The EMI and running-cost buttons fill in the visitor's own figures.
- `src/data/stories.ts`, `src/data/extra.ts`, `src/data/places.ts`: rider stories, delivery-day section, calculator and FAQ labels, nearby towns for the directions list.

The finder, both calculators, the range shelf tabs and the FAQ filter run in the browser (`src/scripts/app.ts`, about 6 KB). Every contact action is a `tel:`, `wa.me` or Google Maps link, so no form data is collected. The Google Map embed loads only when the visitor scrolls near it.

## Logo

Design 01 "Namam Plate": a number plate carrying the namam, with MOTORS in a red bar as wide as the name. `tools/logo.mjs` writes `public/brand/` (mark, badge, and English, Kannada and Tamil lockups for light and dark grounds) and `public/favicon.svg`; run `node tools/logo.mjs` after changing it. On the site the lockup is `src/components/Lockup.astro`. It carries no TVS branding. Lockup SVGs embed their fonts; convert text to outlines before sending them to a printer. Rules: DESIGN.md, Logo.

## Sources

- Listing, photos and reviews: Google Maps, read 26 Nov 2026.
- Models, specs and starting prices: tvsmotor.com, Karnataka ex-showroom, checked 27 Nov 2026 (state-level, lowest listed variant). Indicative; replace with the dealer's own price list. TVS publishes few mileage figures and labels them owner-reported, so the site calls mileage typical.
- Finance terms: tvscredit.com. Roadside assistance number: tvsmotor.com service page.
- Research notes behind these choices are kept privately, not in this repo.

## Images

| Files | Source | Status |
|---|---|---|
| `src/assets/showroom/*.jpg` | Photos on the showroom's Google Maps listing | Ajay to get the dealer's permission. Some may be customer uploads; replace with the dealer's own photos before launch |
| `src/assets/tvs/*.png` | Official product images from tvsmotor.com (`docs/tvs-media-sources.md`) | For the preview only. The dealer must confirm use under their TVS dealer agreement |

All 14 models use official tvsmotor.com cut-outs (sources in raw/tvs-media/SOURCES.md).

## Confirm with the dealer before going live

1. One address. Directories disagree: Anekal–Hosur Road, Weaver Colony (Google) vs Chowda Reddy Circle (BikeWale, ZigWheels).
2. One phone number and whether it takes WhatsApp. Google lists 082173 06680; directories also list 94482 04933.
3. Opening hours. The site uses Monday to Saturday 9:00 to 19:00 and Sunday 9:00 to 17:00 from one directory; another says otherwise.
4. That they are an authorised TVS dealer, and TVS's rules for logo, product images and offers on a dealer site.
5. Prices, on-road breakup, EMI example rate, exchange and any offers.
6. The after-purchase steps as written: test ride licence, documents, delivery, number plate fitting, free services.
7. That staff speak Kannada, Tamil and English, and that they offer delivery on the customer's chosen day, with vehicle pooja if asked.
8. The fact strip: 90 lakh+ Jupiters sold (TVS figure reported by Autocar Professional, FY2026), 70 km/l for the Sport (owner-reported on tvsmotor.com), 5-year standard warranty (as stated on tvsmotor.com), up to 95% finance (TVS Credit, subject to approval). Check each still holds for the models sold here.
9. Whoever answers the showroom's WhatsApp, and that they can reply within opening hours.
10. Which models they actually stock, including premium Apache, TVS X and King three-wheelers.
11. Kannada and Tamil copy, reviewed by a native speaker of each.
12. Their own domain, then the Google Business Profile website link changed from tvsmotor.com to it.
13. Process lines on the page, now written as "usually" or "ask us": test ride timing, RTO filing and number plate fitting by the showroom, free service terms, a time and estimate before service work, delivery on the customer's chosen day with vehicle pooja.
14. Karnataka road-tax exemption for electric two-wheelers (current at November 2026) and the Tamil Nadu buyer address-proof rule.
15. The iQube starting price (2.2 kWh variant) and the Orbiter described as the lower-priced TVS electric scooter.

## Plan

`docs/redesign-plan.md`: what changed in the Nov 2026 redesign, the next round, the visiting card and the domain recommendation.

## Screenshots

```
npm run build && npx astro preview --port 4399
node A:/AUXO/.claude/skills/auxo-client-pitch/scripts/shots.cjs http://localhost:4399 --pages home,kn/,ta/,card/ --open "details.menu > summary"
```

## Known limits

- Fuel economy figures are typical claimed values, not tested. The running-cost calculator assumes 26 riding days and 3 units per 100 km for the iQube.
- Not yet tested on a real low-end Android phone.
