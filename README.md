# Sri Venkateshwara Motors: website

The website for Sri Venkateshwara Motors, a TVS two-wheeler dealer with three showrooms near Bengaluru (Anekal live, two coming soon), in English, Kannada and Tamil. Built by AUXO Data Labs as a design preview for the dealer; nothing here is approved by the dealer or by TVS Motor Company yet.

Preview: https://admin-auxo.github.io/sri-venkateshwara-motors/ (every push to `main` redeploys it, noindex).

## Run

```
npm install
npm run dev
npm run build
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
| Models, prices, specs | `src/data/models.ts` |
| Petrol price | `src/data/fuel.json` |
| Copy (all three languages) | `src/data/i18n.ts` and `src/data/copy-*.ts` |
| WhatsApp messages | `src/data/wa.ts` |
| Customer stories | `src/data/customers.ts` + photos in `src/assets/customers/` |
| Site photos | drop named files in `src/assets/photos/` (`docs/photos.md`) |
| Logo | `tools/logo.mjs`, then `node tools/logo.mjs` |

## Docs

- `AGENTS.md`: rules, structure, theme and checks for anyone changing the code (`CLAUDE.md` points there).
- `DESIGN.md` / `PRODUCT.md`: visual system; users and purpose.
- `docs/`: dealer checklist, photos, local SEO, analytics, TVS image sources (index in `docs/README.md`).

## Sources

- Showroom listing and stand-in photos: Google Maps, 26 Nov 2026.
- Models, specs, starting prices and product images: tvsmotor.com (Karnataka ex-showroom, 27 Nov 2026), image sources in `docs/tvs-media-sources.md`. Indicative; replace with the dealer's own price list.
- Finance: tvscredit.com. Petrol: Bengaluru retail price checked by hand.
