# Dealer checklist

Everything the dealer must confirm, decide or do before the site goes live. Until then the site says "ask us", "usually" or "coming soon" in these places.

## 1. Confirm (the site shows these today)

| # | Item | What the site uses now |
|---|---|---|
| 1 | Anekal address | Anekal–Hosur Road, Weaver Colony (Google). Directories also say Chowda Reddy Circle |
| 2 | Phone, and whether it takes WhatsApp | 082173 06680. Directories also list 94482 04933 |
| 3 | Opening hours, and holiday hours | Mon–Sat 9:00–19:00, Sun 9:00–17:00 (one directory) |
| 4 | Authorised TVS dealer status; TVS rules on logo, product images and offers | Not claimed; TVS images used for the preview only |
| 5 | Starting prices, on-road breakup, EMI example rate (11%), exchange, offers | TVS Karnataka ex-showroom from tvsmotor.com, 27 Nov 2026; on-road ≈ +15% |
| 6 | Models in stock (incl. premium Apache, TVS X, three-wheelers) | All 14 listed models |
| 7 | After-purchase steps: test ride, documents, delivery, number plate, free services | Written as "usually" / "ask us" |
| 8 | Staff speak Kannada, Tamil, English; delivery on the customer's day, with pooja | "Write to us on WhatsApp in any of the three"; pooja "ask us" |
| 9 | Fact strip: 90 lakh+ Jupiters, Sport 70 km/l (owner-reported), 5-year warranty, up to 95% finance | TVS-published figures with sources in the footnote |
| 10 | Who answers WhatsApp, and how fast | Not stated |
| 11 | Which showrooms do service | Not stated |
| 12 | EV road-tax exemption (Karnataka) and the Tamil Nadu buyer address-proof rule | FAQ answers say "ask us" |
| 13 | Kannada and Tamil copy | Needs a native speaker's read |

## 1b. Confirm for Trust Sri Venkateshwara Motors (second-hand showroom)

| # | Item | What the site uses now |
|---|---|---|
| 14 | Address: ground floor, 502/1, Chandapura–Anekal Road, Kavalahosahalli, below Trama Club | From the owner and the Trama Club Google listing (first floor of the same building); pin 12.72119, 77.70273 |
| 15 | Phone, WhatsApp and hours for the second-hand showroom | Same as the TVS showroom |
| 16 | Legal or trading name, and whether "Trust" is registered | "Trust Sri Venkateshwara Motors" |
| 17 | Whether the TVS dealer or DriveX agreement allows a separately branded used business, and whether DriveX stock can be shown under Trust | Not stated (`research/used-vehicles-market.md`) |
| 18 | Real stock list (make, model, year, km, owners, registration state, asking price) | Ten sample bikes in `src/data/used.ts`, labelled as samples; set `stockIsSample` to false when real |
| 19 | Makes sold (all makes or mostly TVS), test rides, warranty, free services, return window | FAQ says "ask us"; no promise shown |
| 20 | Who files the RC transfer and insurance change, and typical time | "Ask us to write down who files the transfer and by which date" |
| 21 | Lenders for second-hand bikes | "Ask us which lenders work with us" |
| 22 | Headlines "See it. Ride it. Take it home." and "Pre-owned bikes. Papers shown first." (en, kn, ta), and the word "pre-owned" (ಪ್ರೀ-ಓನ್ಡ್, ப்ரீ-ஓன்ட்) in place of "second-hand" across both sites | `research/used-headlines.md`; Kannada and Tamil need a native read |

## 2. Supply

- Addresses, phones, WhatsApp numbers, hours and photos for the **other two showrooms** (fill `src/data/site.ts` `showrooms`, set `status: 'open'`; a showroom page is generated automatically).
- **Photos:** see `photos.md`. The storefront, service bay and delivery photos matter most.
- **Customer delivery photos** with consent, going forward (`photos.md`, shot 13).
- The **Google Business Profile "write a review" link**, once the profile is verified.
- Optional, when ready: test-ride time slots, a service menu and intervals, an on-road price example, exchange process, finance documents for farmers and self-employed buyers (`local-seo.md`, "Content worth adding").

## 3. Decide

| Decision | Recommendation |
|---|---|
| Domain | Chosen 29 Nov 2026: `tsvmotors.in` primary, `tsvmotors.com` redirect. Read "TSV" out loud as "Trust Sri Venkateshwara" (it sits one letter-swap from TVS). Prices and next steps: `costs-and-domain.md` |
| Analytics | Umami Cloud free to start, or Plausible (about ₹800/month) for the simplest dashboard |
| Live hosting | Cloudflare Pages (free); GitHub Pages is for the preview only |
| Live petrol price | Keep updating `src/data/fuel.json` by hand; automatic daily updates need a price source's written permission |
| WhatsApp assistant number | A new SIM for the assistant (moving the current number off the WhatsApp Business app deletes its chats); keep the current number for calls (`ops/README.md`) |
| Cloudflare and Anthropic accounts | In the dealer's name, AUXO added as admin; Anthropic API key with a monthly spend limit |
| Booking amounts by UPI | Only with the dealer's own UPI ID and their decision |

## 4. Do (going live)

1. Buy the domain; set `SITE_URL` and `PUBLIC_INDEX=true` in the deploy; point the domain at the host.
2. Set `PUBLIC_ANALYTICS_DOMAIN` (repository variable) and create the goals in Plausible (`analytics.md`).
3. Google Search Console (domain property) and submit the sitemap; import into Bing Webmaster Tools.
4. Google Business Profile work in `local-seo.md`.
5. Print the visiting card QR pointing at `/card/?utm_source=qr&utm_medium=print&utm_campaign=qr-counter`.
