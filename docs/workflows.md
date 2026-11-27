# Workflows

Every flow in the dealer's system as a diagram. The diagrams are Mermaid and render on GitHub and in most Markdown viewers. Detail and numbers: `metrics-and-data.md`; set-up: `../ops/README.md`.

## 1. From a link to a booking (attribution)

```mermaid
flowchart LR
  A[Instagram, LinkedIn, Google profile, QR, WhatsApp status] -->|tagged link utm_campaign| B[Website]
  B -->|Plausible counts visit and taps| P[(Plausible)]
  B -->|WhatsApp button adds web tag| C[WhatsApp message]
  W[Walk-in or phone call] -->|staff adds lead| L[(Leads app)]
  C -->|webhook| L
  L --> S[Stats: leads by source, stage, bookings]
  P --> S2[Plausible: visits by campaign]
```

## 2. A WhatsApp message arrives

```mermaid
flowchart TD
  M[Customer message] --> V{Meta signature valid?}
  V -- no --> X[Reject 401]
  V -- yes --> D{Seen this message id?}
  D -- yes --> Z[Ignore: Meta retry]
  D -- no --> L[Find or create lead: name, language, source and campaign from web tag]
  L --> O{STOP or START?}
  O -- yes --> OP[Set opt-out, cancel pending reminders, confirm in their language]
  O -- no --> R{Delivered or lost customer?}
  R -- delivered --> RS[Stage service, flag]
  R -- lost --> RN[Stage new, flag]
  R -- no --> B
  RS --> B
  RN --> B
  B{Assistant on and text or button?}
  B -- no: photo, voice, or assistant off --> F[Flag Needs reply]
  B -- yes --> A[Assistant reads last 20 messages and site facts]
  A --> T{Needs a person? on-road price, finance, exchange, booking, complaint, unsure}
  T -- yes --> H[Handoff: assistant off, flag, tell customer a person will reply]
  T -- no --> RE[Reply, with up to 3 tap buttons; save name, model, intent]
  A -. error .-> E[Assistant off, flag, polite holding reply]
```

## 3. Lead stages

```mermaid
stateDiagram-v2
  [*] --> new
  new --> contacted: call answered or staff reply
  new --> lost: wrong number
  contacted --> test_ride: test ride date set
  test_ride --> booked
  contacted --> booked
  booked --> delivered: vehicle added, reminders scheduled
  delivered --> service: customer writes again
  service --> service: each service logged
  contacted --> lost: reason recorded
  test_ride --> lost: reason recorded
  lost --> new: customer writes again
```

## 4. Calling a lead

```mermaid
flowchart TD
  T[Lead on Today list] --> C[Tap Call]
  C --> O{Outcome}
  O -- Answered --> A[Note what they said; stage new becomes contacted; set next date]
  O -- No answer or busy --> N{Attempt}
  N -- 1st --> N1[Try again tomorrow]
  N -- 2nd --> N2[Try again in 2 days]
  N -- 3rd --> N3[Try again in 4 days]
  N -- 4th --> N4[Flag: no answer 4 times; decide: WhatsApp, lost, or later]
  O -- Wrong number --> W[Lost: not reachable]
```

## 5. After the sale

```mermaid
timeline
  title Petrol two-wheeler, from the delivery day
  Day 0 : Delivered : vehicle added, consent asked
  Day 3 : Review request (same link for everyone)
  Month 1 minus 5 days : 1st free service reminder
  Month 1 plus 30 days : Call task if not serviced
  Month 6 : 2nd free service (reminder 5 days before)
  Month 11, about 3 weeks before : Own-damage insurance renewal reminder
  Month 12 : 3rd free service
  Every 6 months after : Paid service reminder, call if lapsed 30 days
```

Electric models: services at 6 and 12 months, then yearly; no free services.

## 6. The daily reminder run (10:00 India time)

```mermaid
flowchart TD
  S[Jobs due today or earlier] --> K{Kind}
  K -- service lapsed --> CT[Call task: flag, follow up today]
  K -- message kinds --> OO{Opted out?}
  OO -- yes --> SK[Skip]
  OO -- no --> W{Customer wrote in last 24 h?}
  W -- yes --> TX[Send text in their language]
  W -- no --> CN{Consent recorded?}
  CN -- no --> CT2[Call task, or skip for review]
  CN -- yes --> TP{Template set up?}
  TP -- no --> CT3[Call task, or skip for review]
  TP -- yes --> TM[Send approved template]
  TX --> OK[Mark sent, log]
  TM --> OK
  TX -. send fails .-> CT4[Call task]
  TM -. send fails .-> CT4
```

## 7. A staff day

```mermaid
flowchart LR
  O[Open app: Today] --> R[Reply to Needs reply first]
  R --> C[Call due follow-ups, log outcome]
  C --> CA[Care tab: service and insurance due, lapsed]
  CA --> W[Walk-ins: add lead, model, notes]
  W --> D[Deliveries: set delivered, check vehicle and reg no., ask consent]
  D --> E[End of day: Today list empty or dated]
```

## 8. Going live

```mermaid
flowchart TD
  N[Settle name, address, phone, hours] --> DOM[Buy domain, site live, index on]
  DOM --> GSC[Search Console and Bing]
  N --> GBP[Google profile verified]
  N --> CF[Cloudflare account, D1, deploy worker]
  CF --> META[Meta verification, new number, token, webhook]
  META --> TPL[Submit templates: service, insurance, review, test ride]
  CF --> KEY[Anthropic key with spend limit]
  META --> TEST[Test: web button, Kannada, Tamil, on-road handoff, photo, STOP]
  KEY --> TEST
  TEST --> STAFF[Staff on the app; QR and links out]
  GBP --> STAFF
```
