# Analytics

Cookie-free Plausible: no consent banner, nothing personal sent. It switches on when the `PUBLIC_ANALYTICS_DOMAIN` repository variable is set. `src/components/Analytics.astro` loads it, and `src/scripts/track.ts` sends the events, on every page: home, showroom pages, visiting card and 404.

## Events

| Event | When | Key props |
|---|---|---|
| **Call Click** | any `tel:` link | `from` |
| **WhatsApp Click** | any WhatsApp chat link | `intent` (test-ride, price, emi, running-cost, service, delivery, showroom, hello), `model` |
| **Directions Click** | Google Maps directions | `from` |
| **Card Saved** | "Save contact" (vCard) | |
| Model Selected / Similar Model Selected | a model chosen in Choose your TVS | `model` |
| Finder Used / Calculator Used / Price Notes Opened / FAQ Opened | first use per visit | |
| Spec Link Click | a tvsmotor.com spec link | `model` |
| Share Click / Review Click | share buttons; Google reviews link | `from` |
| Language Switch | language links | `to` |
| Scroll To End / Page Not Found | footer reached; a 404 | `path` |

Bold rows are the conversions. Every event also carries `showroom`, `lang` and `src` (the visit's campaign).

## Campaign links

Tag every link you put out with `utm_campaign`. The site keeps it for the visit and adds it to WhatsApp messages, so the showroom sees for example "(web: price · gbp-anekal)".

| Where | Link |
|---|---|
| Google Business Profile (Anekal) | `/showrooms/anekal/?utm_source=google&utm_medium=organic&utm_campaign=gbp-anekal` |
| Printed QR at the counter | `/card/?utm_source=qr&utm_medium=print&utm_campaign=qr-counter` |
| A staff visiting card | `/card/?utm_source=card&utm_medium=offline&utm_campaign=card-<name>` |
| WhatsApp status or broadcast | `/?utm_source=whatsapp&utm_medium=share&utm_campaign=wa-<month>` |

Use lowercase and hyphens only.

## Plausible setup

1. Add the site, then add every event above as a custom-event goal.
2. Register the props `showroom`, `intent`, `model`, `src`, `from`, `lang`.
3. Funnels: Model Selected → WhatsApp Click → Directions Click; Calculator Used → WhatsApp Click (intent emi).
4. Share a read-only dashboard link with the dealer.

## Dashboards

| Question | Where |
|---|---|
| How many people visit, from where, and tap call, WhatsApp or directions | Plausible (shared link) |
| How many WhatsApp and walk-in leads, from which campaign, how far they got, how fast we replied | Leads app → Stats (`ops/README.md`) |
| Which searches find us | Search Console → Performance (monthly) |
| Calls, chats and directions from Google Maps | Business Profile → Performance (monthly) |

Plausible and the leads app share the campaign names: a WhatsApp chat started from a tagged link shows the same `utm_campaign` in both.

## Offline

Directions taps stand in for visits. Add "How did you hear about us?" to the job card (Google, QR, WhatsApp, visiting card, passing by, friend) and compare monthly with web enquiries and Google Business Profile insights.
