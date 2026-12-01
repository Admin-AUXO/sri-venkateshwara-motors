# Trust Sri Venkateshwara Motors site (tsvmotors.in)

The second-hand showroom has its own website, built from this repo. It shares components, data, styles and QA with the TVS site, but has its own pages and domain.

| | TVS showroom site | Trust second-hand site |
|---|---|---|
| Pages | `src/pages/` | `trust/pages/` (`[...lang]` serves `/`, `/kn/`, `/ta/`) |
| Config | `astro.config.mjs` | `trust.config.mjs` (sets `PUBLIC_SITE=trust`) |
| Build | `npm run build` → `dist/` | `npm run build:trust` → `dist-trust/` |
| Dev | `npm run dev` | `npm run dev:trust` (port 4322) |
| Domain | `SITE_URL` (TVS domain, to buy) | `TRUST_SITE_URL`, default `https://tsvmotors.in` |

`npm run build:all` builds both. Links between the sites use `trustHref` and `tvsHref` in `src/lib/sites.ts`; set `PUBLIC_TRUST_URL` and `PUBLIC_TVS_URL` when the domains change. The preview deploy (`.github/workflows/deploy.yml`) puts the Trust site at `/sri-venkateshwara-motors/tsv/`.

## Pages

| Path | What |
|---|---|
| `/` | Hero, stock snapshot and budget tiles, newest bikes, browse by make, how buying works, check sheet (4 of 6), sell (WhatsApp preview), FAQ, visit card with route map |
| `/bikes/` | All bikes, filter by budget, type, make and number plate (KA / TN plate tiles), sort by newest, price or km. Budget, type and make are one chip family; make chips carry the maker's emblem and allow several makes at once (`?make=TVS,Hero`). Each option shows how many bikes it would give with the other filters, empty options go grey and dashed, and Clear filters resets them. On phones the filters fold behind a Filters button that shows how many are set; the bike count and Clear filters stay visible. Filters stay in the URL so a view can be shared |
| `/bikes/<make>-<model>-<year>-<id>/` | One page per bike: photos, price, facts, papers to see, WhatsApp, call, share, similar bikes, `Vehicle` structured data |
| `/sell/` | Sell or exchange, four steps |
| `/papers/` | Six checks and the paperwork order |
| `/visit/` | Address, landmark, hours, route map and directions from nearby towns |
| `/first-bike/`, `/bike-for-work/` | Landing pages: hero with WhatsApp CTA, four content blocks, matching stock, closing CTA (copy and stock rules in `src/data/landing.ts`) |
| `/loan/` | What lenders look at, documents by applicant, how the down payment works, steps, FAQ |
| `/llms.txt`, `/llms-full.txt`, `/index.md` | Plain-text summary and full text (stock, checks, papers, selling, loan, landing advice, FAQ) for AI assistants |

## Updating stock (staff)

Until a sheet is connected the site shows the ten sample bikes in `src/data/used.ts` (labelled as samples).

1. Make a Google Sheet with these columns in row 1: `id, make, model, kind, year, km, owner, reg, price, status, added`.
   - `id`: short and unique, never reused (`sv111`, `sv112` …). It is in the page address and in the WhatsApp message staff receive.
   - `kind`: `bike`, `scooter` or `moped`. `reg`: `KA` or `TN`. `status`: `available`, `reserved` or `sold`. `added`: `YYYY-MM-DD`.
2. File → Share → Publish to web → the sheet as CSV. Put the link in the repository variable `STOCK_CSV_URL`.
3. Every deploy reads the sheet. A bad row (missing price, unknown status, duplicate id) stops the build with the row number, so nothing broken goes live.
4. Sold bikes: set `status` to `sold`; the bike leaves the site on the next deploy.
5. Photos: add up to eight photos to `src/assets/used/<id>/` named `01.jpg`, `02.jpg` … in this order: front three-quarter, side, rear, dashboard and odometer, engine, tyres, papers with numbers masked. The first is the card photo. Until a bike has photos it shows a drawing of its type.

A daily rebuild, or a rebuild after each sheet edit (Apps Script calling the deploy hook), keeps the site current; set it up when the live host is chosen.

## Copy

All copy is in `src/data/used.ts` (shared with the TVS site's teaser) and `src/data/trust.ts`, in English, Kannada and Tamil. Headline research: `research/used-headlines.md`, `research/trust-headings.md`. Tone: warm and positive; no contrast or put-down lines about other sellers, and no promises (warranty, inspection counts, RC timing) the dealer has not confirmed.

## Make logos

Bike cards and the bike page show each make's full logo from `src/assets/makes/<make>.svg`; the make chips (filter and home page) show the emblem alone from `src/assets/makes/emblem/<make>.svg`, the same file with its viewBox cropped to the symbol (Royal Enfield has no symbol, so its chip shows the name only) (file name is the make in lower case, spaces as hyphens: `royal-enfield.svg`). A make with no file shows its name instead. Current set: TVS, Honda, Hero, Bajaj, Yamaha, Suzuki, KTM, Royal Enfield. Honda, Hero, Bajaj, TVS and Royal Enfield come from Wikimedia Commons and Wikipedia; Yamaha, Suzuki and KTM from Simple Icons 16.39 in their brand colours. Every file is cropped to its drawing so logos of different shapes size evenly (`MakeLogo.astro` scales wide wordmarks down by their aspect ratio). Yamaha and Suzuki are symbols only, so their name is printed beside them (`emblems` in `src/lib/makes.ts`). The logos are the makers' trademarks, shown only to say which make a bike is; confirm with the dealer before launch.

## Map

Both sites share `src/components/RouteMap.astro`: a white-and-grey OpenStreetMap image of Anekal (`src/assets/map/anekal.webp`) with both showrooms pinned, a 2 km marker, north arrow and scale bar drawn on top in HTML. Regenerate it with `node tools/map.mjs` if a showroom moves (it fetches about 30 OSM tiles once and writes pin positions to `src/data/map.json`). Keep the "© OpenStreetMap contributors" credit. Google Maps screenshots are not used because Google's terms do not allow restyled copies.
