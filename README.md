# Sri Venkateshwara Motors: website

The website for Sri Venkateshwara Motors, a TVS two-wheeler dealer with two showrooms in Anekal: the TVS showroom and Trust Sri Venkateshwara Motors for second-hand two-wheelers (its own site, `trust/`), in English, Kannada and Tamil. Built by AUXO Data Labs as a design preview for the dealer; nothing here is approved by the dealer or by TVS Motor Company yet.

Preview: https://admin-auxo.github.io/sri-venkateshwara-motors/ (every push to `main` redeploys it, noindex).

## Run

```
npm install
npm run dev
npm run build
npm run build:trust   # the Trust second-hand site, see docs/trust-site.md
```

| Variable | Use |
|---|---|
| `SITE_URL` | Origin for canonical, hreflang, sitemap and JSON-LD |
| `BASE_PATH` | Path prefix (`/sri-venkateshwara-motors` on GitHub Pages) |
| `PUBLIC_INDEX=true` | Allow search indexing. Set only once the dealer owns the domain |
| `PUBLIC_ANALYTICS_DOMAIN` | Turns on Plausible (repository variable on GitHub) |
| `PUBLIC_ANALYTICS_SRC` | Optional self-hosted Plausible script URL |

## Pages

- `/`, `/kn/`, `/ta/`: home: hero, key facts, showrooms, Choose your TVS (finder, models, EMI and running cost), customer stories, after you choose, service, FAQ.
- `/showrooms/anekal/` (and `/kn/`, `/ta/`): one page per open showroom; link the Google Business Profile here.
- `/card/` (and `/kn/`, `/ta/`): digital visiting card with Save contact (`/contact.vcf`); point printed QR codes here.
- `/llms.txt`, `/llms-full.txt`, `/index.md`: plain-text copies for AI assistants. Sitemap and robots.txt are generated.

## Where to change things

| To change | Edit |
|---|---|
| Name, address, phone, hours, showrooms | `src/data/site.ts` |
| Models, prices, specs | `src/data/models.ts`, full data in `src/data/tvs/` (`docs/tvs-data.md`) |
| Petrol price | `src/data/fuel.json` |
| Copy (all three languages) | `src/data/i18n.ts` and `src/data/copy-*.ts` |
| WhatsApp messages | `src/data/wa.ts` |
| Customer stories | `src/data/customers.ts` + photos in `src/assets/customers/` |
| Site photos | drop named files in `src/assets/photos/` (`docs/photos.md`) |
| Second-hand stock and copy | `src/data/used.ts` |
| Showroom map image | `node tools/map.mjs` (OpenStreetMap, white and grey; see `docs/trust-site.md`) |
| Logo | `tools/marks.mjs`, then `node tools/logo.mjs` and `node tools/og.mjs` (options sheet: `node tools/logo-options.mjs`) |
| Hero models | ids in `src/components/sections/Hero.astro` and `tools/hero.mjs`, then `node tools/hero.mjs` (trims and centres the images into `src/assets/hero/`) |
| Link preview images | `node tools/og.mjs` (writes `public/brand/og.png` and `og-trust.png` with Playwright; used until storefront photos exist) |

## Docs

- `AGENTS.md`: rules, structure, theme and checks for anyone changing the code (`CLAUDE.md` points there).
- `DESIGN.md` / `PRODUCT.md`: visual system; users and purpose.
- `docs/`: dealer checklist, photos, local SEO, analytics, TVS image sources (index in `docs/README.md`).

## Sources

- Showroom listing and stand-in photos: Google Maps, 26 Nov 2026.
- Models, specs and product images: tvsmotor.com; Bengaluru ex-showroom prices and figures TVS does not publish: bikedekho, bikewale, zigwheels (27 Nov 2026). Details in `docs/tvs-data.md`. Indicative; replace with the dealer's own price list.
- Finance: tvscredit.com. Petrol: Bengaluru retail price checked by hand.
