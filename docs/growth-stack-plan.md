# Growth stack plan: Google, WhatsApp, CRM, analytics

Research dated 27 Nov 2026. Prices come from third-party summaries of Meta and vendor rate cards. Confirm on the vendor page before paying.

## Recommendation

| Area | Choice | Running cost |
|---|---|---|
| WhatsApp | Build our own on Meta's WhatsApp Cloud API: a small webhook on Cloudflare Workers, Claude Haiku 5.5 as the reply model, hand-off to a person for price, booking and complaint threads | Meta fees only, about ₹0 to ₹300/month at dealer volume, plus a few hundred rupees of LLM calls |
| CRM | Build a lean CRM on the same Cloudflare stack (Workers + D1, installable phone web app): lead card, tap-to-call, tap-to-WhatsApp, follow-up reminders, source and stage | ₹0 hosting |
| Analytics | Keep Plausible (events already wired), then a lead and call dashboard fed from the CRM | Plausible Starter about $9/month |
| Google | Runbooks for Business Profile, Search Console, Maps; the dealer signs in | ₹0 |

## WhatsApp

- Meta bills per delivered message since 1 July 2025. India: ₹0.115 per utility or service message, ₹0.863 per marketing message, before 18% GST.
- From 1 Oct 2026 service replies are billed at the utility rate after 1,000 free per number per month. A dealer with a few hundred chats a month stays inside the free allowance. Click-to-WhatsApp ads open a free 7-day window.
- A BSP like Interakt costs about ₹2,566/month on top of Meta fees and adds an inbox and templates. Our build replaces that with our own inbox inside the CRM.
- Needs a number that is not on the WhatsApp Business app. Migrating the dealer's number deletes its app account and chats, so the assistant gets a new number.
- Claude Max does not cover API calls from a server. An Anthropic API key is a separate, small bill. Haiku with a cached price and model sheet costs a few rupees per hundred chats.
- The agent answers only from `src/data` (models, prices marked indicative, hours, address). It never invents offers, books nothing without a person, and hands off on any doubt, anger, finance or exchange value.

## CRM

- Zoho CRM free is 3 users, but the free plan has no WhatsApp; paid is about ₹800 per user per month. Bigin is ₹400 to ₹900 per user. LeadSquared (₹1,250+ per user) and Bitrix24 are heavier than a three-showroom dealer needs. The Zoho account connected here is not the dealer's.
- Calling is the main channel, so what matters is: phone-first, one-tap call and WhatsApp, a "call today" list, a stage per lead (new, called, test ride, booked, delivered, lost), source tag from the site's `src` and the Google profile, and a reason when lost. A bought CRM does this too, but WhatsApp threads then sit in a second system.
- Own build keeps the agent, chats, leads and follow-ups in one place, free, with data the dealer owns. Cost is our upkeep. If the dealer wants a bought product instead, Zoho CRM Standard plus the agent writing leads into it is the fallback.

## Analytics

- Plausible: simplest dashboard, no cookie banner, events and campaign tags already coded (`analytics.md`). About $9/month for 10,000 pageviews.
- GA4 is free and best with Google Ads and Search Console, but needs a consent banner. Add it only when paid Google Ads start.
- Umami Cloud is free for 100,000 events but has no Search Console link.
- The dealer-facing dashboard: Plausible (web), CRM view (calls, WhatsApp chats, leads by source and stage, deliveries), Search Console (queries, clicks) as a monthly check.

## Google (dealer signs in)

Step by step in `google-runbook.md`; ranking background in `local-seo.md`.

## Built (27 Nov 2026)

Own build chosen. The WhatsApp assistant, leads app and lead stats are in `ops/` (`ops/README.md`); the Google steps are in `google-runbook.md`. Not live: it needs the dealer's Cloudflare, Meta and Anthropic accounts and a new number.

## Findings that changed the plan

- WhatsApp coexistence (app and API on one number) needs a Meta Tech Provider, so the assistant gets its own new number.
- Meta bans general-purpose AI chat on WhatsApp since 15 Jan 2026; a business-only dealer assistant with a human handoff is allowed.
- Google Business Profile Q&A is being replaced by AI answers, and Google's own chat button was retired in 2024; FAQ content goes in the description and on the site.
- The Business Profile Performance API needs Google's approval; read Performance monthly in the dashboard instead.

## Open decisions

1. Name, address, phone and hours (dealer checklist items 1 to 3).
2. Whether staff want the leads app in Kannada or Tamil.
