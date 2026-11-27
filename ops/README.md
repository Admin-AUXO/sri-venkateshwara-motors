# SVM Ops: WhatsApp assistant and leads app

One Cloudflare Worker that does three things for Sri Venkateshwara Motors:

1. **WhatsApp assistant.** Receives the showroom's WhatsApp messages through Meta's Cloud API and answers them with Claude Haiku 5.5, using only the facts in `../src/data/site.ts` and `../src/data/models.ts`. It hands the chat to a person for on-road prices, finance, exchange, bookings, complaints, or anything it cannot answer, and then stops replying to that customer.
2. **Leads app (CRM).** A phone web app at `/` for the staff: today's list, tap to call, tap to WhatsApp, reply inside WhatsApp's 24-hour window, stages, follow-up dates, call outcomes, notes, walk-in leads.
3. **After-sale care.** Each sold vehicle gets service dates (petrol: free services at 1, 6 and 12 months, then every 6; electric: 6 and 12 months, then yearly) and a yearly own-damage insurance date. A daily run sends reminders on WhatsApp, a review request 3 days after delivery, and turns a service missed by 30 days into a call task.
4. **Lead dashboard.** The Stats tab: leads, bookings, conversion, first reply time, calls, handoffs, sources, pipeline, models, plus service and insurance numbers (overdue, due, 1st-service return, reminder to visit, consent, opt-outs). Links out to the Plausible website dashboard. Every formula: `../docs/metrics-and-data.md`; every flow as a diagram: `../docs/workflows.md`.

The staff app works in English, Kannada and Tamil (switch at the top).

Data lives in Cloudflare D1 (SQLite), owned by the dealer's Cloudflare account. No email anywhere; contact is calls and WhatsApp.

## How a chat flows

1. A customer writes to the showroom number, often from a website button. The message ends with a tag like `(web: price · gbp-anekal)`, which the site already adds (`src/data/wa.ts`, `docs/analytics.md`).
2. `/wa` checks Meta's signature, drops repeats (Meta retries for up to 7 days), and creates or updates the lead: name from the WhatsApp profile, language from the script (Kannada, Tamil, English), source `website` plus campaign from the tag, or `whatsapp` without one.
3. STOP (also ಬೇಡ, ನಿಲ್ಲಿಸಿ, வேண்டாம், நிறுத்து, unsubscribe) opts the customer out of reminders and cancels pending ones; START turns them back on. Both get a confirmation in the customer's language.
4. If the assistant is on for that lead, it reads the last 20 messages and replies. Its tools: `update_lead` (name, model, intent, preferred day), `offer_choices` (up to 3 tap buttons, 20 characters each) and `handoff` (reason and a one-line summary for staff).
5. Handoff, a photo, a voice note, an assistant error, or a message to a lead whose assistant is off all mark the lead **Needs reply** in the Today list. The customer always gets a reply: the assistant's text, or a short "someone will reply soon" in their language.
6. Staff reply from the app within 24 hours of the customer's last message, or call. After 24 hours WhatsApp allows only pre-approved templates; the app says so and offers the call button.

## Lead stages

`new` → `contacted` → `test-ride` → `booked` → `delivered`, plus `service` and `lost` (with a reason). Answering a call or sending a reply moves `new` to `contacted`. Marking a lead `delivered` adds a vehicle (model from the lead, sold today; edit it on the lead) and schedules its reminders. A delivered customer who writes again moves to `service`; a lost one comes back as `new` (or `service` from the service button). Both are flagged.

Missed calls: No answer or Busy sets the next try 1, then 2, then 4 days out; the 4th miss flags the lead with no date. Wrong number marks it lost.

## Reminders and consent

| Job | Sent | Inside the 24-hour window | Outside it |
|---|---|---|---|
| Service due | 5 days before the date | Text in the customer's language | Template `TPL_SERVICE` if consent is recorded, else a call task |
| Service lapsed | 30 days after the date with no service logged | Call task | Call task |
| Insurance due | 21 days before | Text | `TPL_INSURANCE` with consent, else a call task |
| Review | 3 days after delivery | Text with `REVIEW_URL` | `TPL_REVIEW` with consent, else skipped |
| Test ride | On the test-ride date | Text | `TPL_TEST_RIDE` with consent, else a call task |

The run is a Cloudflare cron at 04:30 UTC (10:00 India). A reminder whose date is more than 3 days past when it is created (a back-dated sale) is not scheduled. Consent is a tick on the lead with how it was given (in person, phone, WhatsApp, signed form); only the server sets its time, and STOP always wins.

Templates to submit in WhatsApp Manager, category Utility, each in en, kn and ta, with three body variables. Keep them free of offers, or Meta reclassifies them as Marketing:

| Name | Body (English) | Variables |
|---|---|---|
| `service_due` | Hi {{1}}, your TVS {{2}} is due for service around {{3}}. Reply with a day that suits you and we'll keep a slot ready. | name, model, date |
| `insurance_due` | Hi {{1}}, the own-damage insurance on your TVS {{2}} is due for renewal on {{3}}. Reply here if you'd like help renewing it in time. | name, model, date |
| `review_request` | Hi {{1}}, hope you're enjoying your TVS {{2}}. If you have a minute, please share how your experience with us was: {{3}} | name, model, review link |
| `test_ride_today` | Hi {{1}}, a reminder of your TVS {{2}} test ride on {{3}}. Please bring your driving licence. | name, model, date |

Set each approved name in the matching `TPL_*` variable. The in-window texts (all three languages) are in `src/care.ts`.

## Deleting a customer

On the lead: Delete this customer, then type the last 4 digits of their number. It removes the lead and all its messages, history, vehicles and reminders. Use it for erasure requests (DPDP Act duties apply from 13 May 2027; `../docs/best-practices.md`, section 8).

## Run locally

```
npm install
npm run db:init
npm run dev
npm run check
npm test
```

`npm run dev` serves on http://127.0.0.1:8790 (8787 is taken by `bx`). Create `.dev.vars` (git-ignored) with the variables below. For a local end-to-end run, point `GRAPH_BASE` and `ANTHROPIC_BASE_URL` at a mock server; real keys are never needed locally.

## Settings

| Name | Where | What |
|---|---|---|
| `WA_TOKEN` | secret | Permanent System User token with `whatsapp_business_messaging` and `whatsapp_business_management` |
| `WA_PHONE_ID` | secret | Phone number ID from the WhatsApp Manager |
| `WA_APP_SECRET` | secret | Meta app secret; verifies `X-Hub-Signature-256` |
| `WA_VERIFY_TOKEN` | secret | Any long random string; typed into Meta's webhook form |
| `ANTHROPIC_API_KEY` | secret | Anthropic API key (Claude Max does not cover server calls) |
| `STAFF_PIN` | secret | Staff login PIN, at least 6 digits |
| `SESSION_SECRET` | secret | Long random string; signs the login cookie (30 days) |
| `GRAPH_VERSION` | `wrangler.toml` | Graph API version, `v27.0` |
| `MODEL` | `wrangler.toml` | `claude-haiku-5-5` |
| `PLAUSIBLE_URL` | `wrangler.toml` | Plausible shared dashboard link, shown in Stats |
| `REVIEW_URL` | `wrangler.toml` | Google profile "write a review" link; review requests are skipped while empty |
| `TPL_SERVICE`, `TPL_INSURANCE`, `TPL_REVIEW`, `TPL_TEST_RIDE` | `wrangler.toml` | Approved template names; unset means a call task instead |
| `GRAPH_BASE`, `ANTHROPIC_BASE_URL` | `.dev.vars` only | Mock servers for local tests |

Set secrets with `npx wrangler secret put NAME`.

## Go live (in this order)

1. **Cloudflare** (dealer's account, free plan): `npx wrangler login`, `npx wrangler d1 create svm-ops`, paste the id into `wrangler.toml`, `npm run db:init:remote`, set the secrets, `npm run deploy`. Optionally put it on `ops.svmotorsanekal.in` once the domain exists.
2. **Number.** Use a new SIM for the assistant, not the dealer's current number. Moving a number from the WhatsApp Business app to the API deletes the app account and its chat history. Coexistence (app and API on one number) needs a Meta Tech Provider and Embedded Signup, so it is not open to a self-built setup. Once the new number works, change `site.whatsapp` in `src/data/site.ts` so every website button goes to it, and keep the old number for calls.
3. **Meta.** Business portfolio with business verification (GST certificate or similar), a developer app of type Business with the WhatsApp product, add and verify the number, submit the display name (the signboard name), create a System User with a permanent token, add a payment method in Billing Hub.
4. **Webhook.** Callback URL `https://<worker>/wa`, verify token `WA_VERIFY_TOKEN`, subscribe to the `messages` field.
5. **Templates.** Submit the four templates below; set `REVIEW_URL` and the `TPL_*` names once approved.
6. **Test** from a staff phone: a website button message, a Kannada message, a Tamil message, "what is the on-road price" (must hand off), a photo (must flag), STOP and START, a reply from the app, a delivered lead (vehicle and reminders appear), then trigger the daily run once with `npx wrangler dev --test-scheduled` and `/__scheduled` locally.
7. **Staff:** add the app to each phone's home screen, share the PIN, show the Today list and the call buttons.

## Running costs (checked 27 Nov 2026)

| Item | Cost |
|---|---|
| Cloudflare Workers and D1 | Free plan covers a dealer's volume |
| WhatsApp, customer messages | Free |
| WhatsApp, our replies | First 1,000 a month per number free since 1 Oct 2026, then ₹0.115 + 18% GST each |
| WhatsApp, reminder templates outside 24 h | Utility ₹0.115 + GST each (service, insurance, test ride; review if kept non-promotional) |
| Claude Haiku 5.5 | $0.10 / $0.50 per million tokens; the cached system prompt keeps a chat to a fraction of a rupee |

Meta prices come from vendor summaries of Meta's rate card; confirm in Billing Hub. A BSP like Interakt would add about ₹2,566 a month on top.

## Rules the assistant follows

The prompt is `src/knowledge.ts`. It is business-specific (Meta bans general-purpose AI chat on WhatsApp since 15 Jan 2026): TVS buying, test rides, service and directions only. It never quotes on-road prices, offers, EMI, exchange values, stock or staff names, never asks for payment or ID details, and labels every price as indicative starting ex-showroom. Prices update automatically when `src/data/models.ts` changes and the worker is redeployed.

## Known limits

- One shared PIN, no per-staff accounts or audit of who changed what. Add per-person PINs when there are more than a few staff.
- No login rate limiting beyond the 6-digit PIN; put Cloudflare Access in front if the app link spreads.
- Kannada and Tamil staff labels and customer messages need a native speaker's read before go-live.
- Service intervals follow current TVS manuals as a default (older Apache and Jupiter model years had more free services); staff can change any date per vehicle.
- No festive or offer broadcasts: those are marketing templates and need separate opt-in.
- Media is not downloaded; staff open WhatsApp on the phone to see a photo or hear a voice note.
- The other two showrooms share one number and one lead list (`showroom` field exists for when they open).
