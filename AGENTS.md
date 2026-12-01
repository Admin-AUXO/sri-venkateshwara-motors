# AGENTS.md: Sri Venkateshwara Motors site

Rules and context for any coding agent working in this repo. Read this first, then `DESIGN.md` for the visual system and `PRODUCT.md` for users and purpose.

## What this is

A spec website built by AUXO Data Labs for **Sri Venkateshwara Motors**, a TVS two-wheeler dealer in Anekal with two showrooms (TVS, and the Trust second-hand showroom). The **Anekal** TVS showroom has known details; the other two show "coming soon". It is a **design preview** until the dealer approves it and owns a domain.

- English `/`, Kannada `/kn/`, Tamil `/ta/`. Showroom pages `/showrooms/<id>/` (and `/kn/…`, `/ta/…`), visiting card `/card/`, vCard `/contact.vcf`, branded 404.
- Preview: https://admin-auxo.github.io/sri-venkateshwara-motors/ (every push to `main` deploys it). Noindex until `PUBLIC_INDEX=true`.
- Domains: `tsvmotors.in` (primary) and `tsvmotors.com` (redirect), chosen 29 Nov 2026, not bought yet.
- Two brands: **Sri Venkateshwara Motors** (TVS showroom, `/showrooms/anekal/`, lockup without TRUST) and **Trust Sri Venkateshwara Motors** (second-hand two-wheelers, its own site at tsvmotors.in built from `trust/pages/` with `npm run build:trust`, lockup with TRUST; see `docs/trust-site.md`). Set by `brand` on each showroom in `src/data/site.ts`; pass `trust` to `Header`, `Footer` and `Lockup` on Trust pages.

## Key facts (only these are confirmed enough to show)

| Item | Value | Status |
|---|---|---|
| Name | Sri Venkateshwara Motors (signboard "SRI VENKATESHWARA TVS") | confirmed |
| Anekal address | Anekal–Hosur Road, Weaver Colony, Anekal, Karnataka 562106 | to confirm (directories disagree) |
| Phone / WhatsApp | 082173 06680 / 918217306680 | to confirm |
| Hours | Mon–Sat 9:00–19:00, Sun 9:00–17:00 | to confirm |
| Prices | Bengaluru starting ex-showroom, bikedekho/bikewale, 27 Nov 2026 (`docs/tvs-data.md`) | indicative |
| Petrol | ₹111/l Bengaluru, 27 Nov 2026 (`src/data/fuel.json`) | update by hand |

Everything else (staff names, offers, ratings, timings, service menu, which showrooms do service) is unknown. **Never invent facts.** Hedge with "usually" or "ask us"; the open questions are in `docs/dealer-checklist.md`.

## Stack and commands

Astro 6 static, Tailwind v4 (Vite plugin), sharp, self-hosted fonts. npm only.

```
npm install
npm run dev                      # local dev
npm run build                    # must exit 0 before any commit
npx astro preview --port 4399    # serve the build for checks
node tools/logo.mjs              # regenerate public/brand/ after logo changes
```

`package.json` pins `vite` to Astro's version; keep it.

## Where things live

| Path | What |
|---|---|
| `src/components/Page.astro` | Home page shell: head, JSON-LD (Organization, WebSite, FAQPage), section order |
| `src/components/sections/*.astro` | One file per section: Header, Hero, Facts, Visit, Choose, Customers, After, Service, Faq, Footer, ActionBar |
| `src/components/Branch.astro` | Showroom page (one `MotorcycleDealer` JSON-LD each) |
| `src/components/Card.astro`, `Lockup.astro`, `Analytics.astro` | Visiting card, logo lockup, analytics loader |
| `src/data/site.ts` | Name, address, phone, hours, `showrooms` (single source) |
| `src/data/models.ts` | 21 models: price, mileage, uses, pitch, official tvsmotor.com page, image |
| `src/data/tvs.ts`, `src/data/tvs/*.json` | Full TVS data per model: variants, prices, specs, colours (`docs/tvs-data.md`); colour images in `src/assets/tvs/colours/` |
| `src/data/i18n.ts`, `copy-*.ts`, `wa.ts`, `extra.ts` | All copy in en/kn/ta; WhatsApp message templates |
| `src/pages/{,kn/,ta/}showrooms/`, `after-you-choose/`, `service/`, `src/components/tvs/Layout.astro`, `sections/Hub.astro` | TVS pages for showrooms, buying steps and service; the home page shows a compact hub linking to them |
| `src/components/RouteMap.astro` | Drawn route map of both showrooms (no iframe), used on both sites |
| `src/data/used.ts` | Second-hand stock (sample until `stockIsSample` is false), budget bands, all used-page copy and WhatsApp texts in en/kn/ta |
| `trust/pages/`, `src/components/trust/`, `src/data/trust.ts`, `src/lib/stock.ts`, `src/lib/sites.ts`, `src/scripts/used.ts`, `src/styles/sections/used.css` | Trust second-hand site: pages, components, copy, stock loader (Google Sheet CSV or sample), cross-site links, filters |
| `src/data/customers.ts` | Customer delivery stories (empty until real ones arrive) |
| `src/lib/` | `photos.ts` (named photo slots, see `docs/photos.md`), `images.ts` (TVS images and colour pipeline), `model-extras.ts` (specs and variants view-model), `format.ts` (`inr`, `weekDays`), `wa.ts` (`fillWa`, `waUrl`) |
| `src/scripts/` | `app.ts` (entry), `choose/` (`state`, `finder`, `detail`, `calculators`, `anim`), `data.ts` (page data), `ui.ts` (steppers, tabs, rails, count-up, menu), `status.ts` (open now), `copy.ts`, `motion.ts` (reduced-motion flag), `track.ts` (analytics), `after.ts`, `visit.ts`, `hero.ts`, `customers.ts`, `rails.ts` |
| `src/styles/global.css`, `sections/*.css` | Tokens, bands, shared components; per-section styles (`choose-finder.css`, `choose-detail.css`, `choose-calc.css` for the Choose section) |
| `src/styles/sections/compact.css` | Phone layouts (footer, stock rows, steps, galleries) and desktop alignment fixes, loaded on every page by `Footer.astro` |
| `docs/` | Dealer checklist, photos, local SEO, Google runbook, analytics, TVS image sources |
| `ops/` | Separate Cloudflare Worker: WhatsApp assistant, staff leads app and lead stats. Own `package.json`, rules in `ops/README.md`. Reads `src/data/site.ts` and `models.ts`, so redeploy it after price or contact changes |

## Rules

1. **No code comments** anywhere (AUXO house rule). Explain in docs instead.
2. **Three languages, always.** Every new string goes in a copy file with `en`, `kn` and `ta`. Kannada and Tamil: natural spoken register, no uppercase or negative letter-spacing, check they fit at 360 px. Wrap Latin product names in `lang="en"` on kn/ta pages.
3. **Truth.** No invented prices, offers, ratings, reviews, staff, timings or claims. Prices say "indicative starting ex-showroom" with the date. Mileage is "typical" (TVS labels its figures owner-reported). No `aggregateRating` markup.
4. **Brand safety.** The site must read as a dealer, never as TVS itself. TVS images are for the preview only until the dealer confirms rights.
5. **Contact is links only:** `tel:`, `wa.me` (with a `(web: <intent>)` tag at the end of each message), Google Maps. No forms, no cookies.
6. **Accessibility:** WCAG 2.2 AA (axe must report 0), 44 px touch targets, visible focus, real buttons, reduced-motion final states.
7. **Lean code:** smallest change that works, no new dependencies without a reason, remove what a change makes unused.
8. **Git:** one branch, `main`. Commit or push only when asked. Push as Admin-AUXO: `gh auth switch -u Admin-AUXO`.

## Theme in one minute (full detail: `DESIGN.md`)

- **Bands:** sections alternate `band-night` (dark), `band-stone` (warm grey), `band-white`, `band-paper`. Order: Hero night → Facts stone → Showrooms white → Choose paper → Customers white → After night → Service white → FAQ stone → Footer night with the red top band.
- **Colour:** ink `#0e1014`, night `#0b0c10`, paper `#f3f3f0`, one red `#d3151b` for the primary action and the key figure only.
- **Type:** Anek (Latin, Kannada, Tamil) for all text, expanded width for display headings; Archivo only inside the logo lockup. ₹ comes from a 1.7 KB subset.
- **Logo:** Namam Plate mark (`public/brand/`) plus `Lockup.astro`: "Sri Venkateshwara" with MOTORS in a red bar exactly as wide as the name.
- **Layout:** intrinsic, not breakpoint-bound: `auto-fit`/`minmax` grids, container queries, `nowrap` on short labels so no word ever splits. 4 px corners, hairlines, no glows, no eyebrow labels above headings.

## Analytics

Cookie-free Plausible, enabled by `PUBLIC_ANALYTICS_DOMAIN`. Events and campaign tags: `docs/analytics.md`. Add `data-ev="Event Name"` to a link for a custom event; `track.ts` handles calls, WhatsApp, directions, shares, spec links and vCard saves automatically.

## Verify before saying done

```
npm run build
npx astro preview --port 4399
node A:/AUXO/.claude/skills/auxo-client-pitch/scripts/shots.cjs http://localhost:4399 --pages home,kn/,ta/,card/,showrooms/anekal/ --open "details.menu > summary"
MSYS_NO_PATHCONV=1 node A:/AUXO/.claude/skills/auxo-client-pitch/scripts/site-audit.cjs http://localhost:4399 / / /kn/ /ta/ /card/ /showrooms/anekal/
```

`shots.cjs` must report 0 issues at all six widths in all three languages; look at its comparison sheets, not just the numbers. `site-audit.cjs` must show no broken links and no a11y or contrast issues. In Git Bash pass page paths as `home,kn/` (a bare `/` is rewritten to a Windows path).
