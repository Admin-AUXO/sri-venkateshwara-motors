# Docs

| File | For | What |
|---|---|---|
| `dealer-checklist.md` | the dealer and AUXO | Everything to confirm, supply, decide and do before going live |
| `photos.md` | whoever takes photos | Which photos, the file name for each, where the site uses it, how to shoot it |
| `local-seo.md` | the dealer | Ranking in Google Maps and search: Business Profile, reviews, listings |
| `costs-and-domain.md` | the dealer and AUXO | Domain availability and 1/3-year prices, monthly running costs, what to get next |
| `google-runbook.md` | the dealer and AUXO | Business Profile, Maps, Search Console, Bing and other listings, step by step |
| `growth-stack-plan.md` | AUXO | Why the WhatsApp assistant, leads app and analytics are built this way, with costs |
| `workflows.md` | everyone | Every flow as a diagram: attribution, WhatsApp message, lead stages, calls, after-sale reminders, daily run, staff day, go-live |
| `metrics-and-data.md` | the dealer and AUXO | Tables and how they relate, reminder rules, and the exact formula behind every Stats number |
| `utm-links.md` | whoever posts links | Tagged links for Instagram, LinkedIn (business and personal), Google, QR, WhatsApp; naming rules |
| `best-practices.md` | the dealer and AUXO | Cited playbook: lead handling, service retention, add-ons, delivery and reviews, festivals, local marketing, KPIs, compliance, 90 days |
| `tone.md` | anyone writing | House tone for staff material, the app and WhatsApp messages: warm, plain, firm where it matters |
| `print/` | the dealer and staff | Designed A4 PDFs: `system.pdf` (the whole system, 2 pages), `staff-guide.pdf`, `growth.pdf`, `metrics.pdf`. Edit the `.html` beside each, then re-render (below) |
| `analytics.md` | AUXO and the dealer | Events, campaign links, Plausible setup |
| `tvs-data.md` | AUXO | Model specs, prices and colour images: where they live, sources, gaps, how to update |
| `tvs-specs.csv` | AUXO and the dealer | All model data in one spreadsheet (`node tools/tvs-csv.mjs`) |
| `tvs-media-sources.md` | AUXO | Where each main TVS model image came from |

Code rules, structure and theme are in `AGENTS.md` and `DESIGN.md` at the repo root. The WhatsApp assistant and leads app live in `ops/` (`ops/README.md`).

## Printed sheets

The PDFs in `print/` are built from HTML with one shared stylesheet (`print/print.css`): body in Segoe UI at 9 pt or more (Nirmala UI for Kannada and Tamil, both standard on Windows, so render on a Windows machine), headings in the site's Anek, on the site's night, paper and red. To re-render one after editing:

```
cd ../AUXO-Marketing
node tools/render-pdf/render.mjs ../sri-venkateshwara-motors/docs/print/system.html
```

The tool fails on fonts that don't load or content that runs into the footer.

Design rules for every sheet:

- **Colour and icon together**, never colour alone (readers with colour-blindness and black-and-white printouts): amber and a person = staff decision, blue and a bolt = assistant or automatic, teal-green and a speech bubble = customer, red and an octagon = stop or compliance, purple and bars = measure. Column headings and legend swatches get the icon automatically from the class (`.col.staff`, `.auto`, `.cust`, `.stop`, `.learn`); `<i class="ic staff"></i>` adds one inline.
- **One shape grammar in diagrams**: rounded rectangle = step, pill = state, diamond = decision, octagon = stop, dashed outline = always-on rule, solid arrow = main flow, dashed arrow = exception or feedback. Tinted fill, category-colour stroke.
- **Readable sizes**: body 9 pt, nothing in HTML below 8.4 pt, diagram text at least 10 units on a 760-wide viewBox. Make shapes bigger or words fewer; never shrink text to fit.
- **Tone**: `tone.md`.
