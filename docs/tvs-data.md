# TVS model data

Specs, variants, prices and colour images for the 21 TVS two-wheelers on the site, collected 27 Nov 2026.

## Where it lives

| Path | What |
|---|---|
| `src/data/tvs/<id>.json` | One file per model: variants with prices, spec groups, colours, features, figures from other sites, notes on gaps |
| `src/assets/tvs/colours/<id>/` | One official image per colour (webp, trimmed, max 1000 px wide) |
| `src/data/tvs.ts` | Reads the files; picks the key specs, full spec list, variant prices and colours for the site |
| `src/data/models.ts` | The site's own fields per model: name, segment, typical mileage, starting price, uses, pitch in three languages |
| `docs/tvs-specs.csv` | Flat export of everything for review in a spreadsheet. Rebuild with `node tools/tvs-csv.mjs` |
| `docs/tvs-data-conflicts.json` | Figures where other sites disagree with tvsmotor.com |

Model ids match `models.ts`. Model files hold the page's own labels and units, copied as printed.

## Sources

- **Specs, variants, colours, features, Delhi prices:** the official tvsmotor.com product, variant, compare and colour pages, read as a visitor (rendered with Playwright, no API calls).
- **Bengaluru ex-showroom prices:** bikedekho.com, cross-checked against bikewale.com or zigwheels.com for 14 models. They match the site's earlier Karnataka prices on 12 of 14 models. Each model file lists its price URLs in `priceSources`.
- **Figures TVS does not publish** (mileage, TVS X and Orbiter weight and dimensions, Sport tyres and brakes, some top speeds): bikewale.com, bikedekho.com, zigwheels.com, in `thirdParty` with the source URL and basis (ARAI, claimed, owner-reported, real-world). On the site these show with the source site name.

## How the site uses it

- Model card: starting price, typical mileage, number of colours.
- Detail panel: colour swatches (thumbnail of each official colour image; choosing one swaps the stage image), up to five key specs, a "Variants and prices" table and an "All specifications" list.
- Spec labels and values stay in English on the Kannada and Tamil pages (marked `lang="en"`), like model names. Headings and notes are translated.
- Starting prices (`from` in `models.ts`) are Bengaluru ex-showroom, lowest variant. Typical mileage for the seven newer models is the owner-reported figure from bikewale or bikedekho; for X, the 3.8 kWh per 100 km running-cost figure is its 4.43 kWh battery over TVS's 118 km real-world range.

## Known gaps and caveats

- No TVS page prints a mileage figure.
- Apache RTR 160 (2V), RTR 160 4V, RTR 200 4V and the RTR 180 Pearl White: TVS shows these colours only as fuel-tank close-ups. They work as swatches; the site notes "close-up only" when one is chosen.
- iQube colour images sit on coloured panels, and Zest and X images are under 600 px wide.
- Bengaluru prices for Sport, Radeon and New Radeon are 17 to 22% above Delhi, and XL100 and Zest are below Delhi. Treat all prices as indicative until the dealer shares their price list.
- TVS X and Orbiter structured data hidden in their pages disagrees with the visible figures; only visible or third-party figures are used.
- Each model file's `notes` lists what its pages leave out.
- Running cost for iQube (3.0 kWh per 100 km) and Orbiter (2.8) are earlier estimates with no recorded source; replace them with the dealer's or owners' figures when available.
- Karnataka exempts electric two-wheelers from road tax (the 2026 amendment taxes electric cars, not two-wheelers; per news reports, not yet checked against a Transport Department notification). The EMI calculator's on-road estimate of ex-showroom + 15% is for petrol models; the page asks electric buyers to ask for the on-road price.

## Updating

Edit the model JSON by hand (prices in `variants[].priceBengaluru`, colours in `colours`, with the image in the matching folder). After changing a starting price, update `from` in `models.ts`. Then `node tools/tvs-csv.mjs` and `npm run build`.
