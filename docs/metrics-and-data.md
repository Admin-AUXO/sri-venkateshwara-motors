# Metrics and data model

What the leads app stores, how the tables relate, and exactly how every number on the Stats tab is calculated. Code: `ops/schema.sql`, `ops/src/crm.ts` (`stats`), `ops/src/care.ts`. Workflows as diagrams: `workflows.md`.

## Data model

```mermaid
erDiagram
  LEADS ||--o{ MESSAGES : "WhatsApp thread"
  LEADS ||--o{ EVENTS : "history"
  LEADS ||--o{ VEHICLES : "owns"
  LEADS ||--o{ JOBS : "reminders and call tasks"
  VEHICLES ||--o{ JOBS : "service and insurance reminders"

  LEADS {
    int id PK
    text phone UK "91 + 10 digits"
    text name
    text lang "en kn ta"
    text source "whatsapp website walk-in phone referral other"
    text campaign "utm_campaign from the web tag"
    text intent "price test-ride service ..."
    text model
    text stage "new contacted test-ride booked delivered service lost"
    int bot "assistant replies 1 or 0"
    int attention "needs a person 1 or 0"
    int opted_out "customer wrote STOP"
    int no_answer "unanswered calls in a row"
    text consent_at "WhatsApp reminder consent time"
    text consent_how "in-person phone whatsapp form"
    text next_at "follow-up date, IST"
    text lost_reason
    text last_in_at "last customer message, UTC"
  }
  MESSAGES {
    int id PK
    int lead_id FK
    text dir "in out"
    text author "customer bot staff auto"
    text body
    text wa_id UK "Meta message id"
    text status "sent delivered read failed"
  }
  EVENTS {
    int id PK
    int lead_id FK
    text kind "created stage call handoff service insurance consent opt-out ..."
    text detail
  }
  VEHICLES {
    int id PK
    int lead_id FK
    text model
    text reg_no
    text power "petrol electric"
    text sold_on
    int services_done
    text last_service_on
    text next_service_on
    text insurance_due_on
  }
  JOBS {
    int id PK
    int lead_id FK
    int vehicle_id FK
    text kind "service-due service-lapsed insurance-due review test-ride"
    text due_on "IST date"
    text status "pending sent call skipped failed replaced"
  }
```

Rules the data keeps:

- One lead per phone number. A returning customer is the same lead; a delivered customer who writes again moves to `service`, a lost one back to `new`.
- `messages.wa_id` is unique, so Meta's retried webhooks never create duplicates.
- A job is unique on (lead, vehicle, kind, due date). Changing a date marks the old pending job `replaced` and creates or revives the new one.
- Times are stored in UTC (`datetime('now')`); dates a person picks (`next_at`, `sold_on`, `next_service_on`, `due_on`) are India dates.
- Deleting a customer (Delete this customer, typed last 4 digits) removes the lead and every message, event, vehicle and job.

## Reminder rules

| Job | Event date | Sent on | If the customer wrote in the last 24 h | Otherwise |
|---|---|---|---|---|
| `service-due` | `next_service_on` | 5 days before | Free-form text in their language | Template `TPL_SERVICE` if consent is recorded, else a call task |
| `service-lapsed` | `next_service_on` | 30 days after, if no service was logged | Call task (no message) | Call task |
| `insurance-due` | `insurance_due_on` | 21 days before | Text | Template `TPL_INSURANCE` with consent, else a call task |
| `review` | `sold_on` | 3 days after | Text with `REVIEW_URL` | Template `TPL_REVIEW` with consent, else skipped |
| `test-ride` | lead `next_at` while stage is test-ride | same day | Text | Template `TPL_TEST_RIDE` with consent, else a call task |

Service dates: petrol models get free services at 1, 6 and 12 months from sale, then every 6 months from the last service; electric models at 6 and 12 months, then yearly (TVS owner manuals; the date is editable per vehicle). Insurance: own-damage cover renews yearly from the sale date; third-party is 5 years from new (IRDAI, 2018).

A job whose date is already more than 3 days past when it is created is not scheduled (a back-dated sale does not fire old reminders). A job a few days late is sent today. STOP cancels every pending message job; call tasks still appear.

Call follow-up after an unanswered call: next try in 1 day, then 2, then 4; after the 4th, the lead is flagged and has no automatic date. An answered call clears an overdue follow-up date. Wrong number marks the lead lost ("not reachable").

## Stats tab: definitions

Window = the last 7, 30 or 90 days, counted back from now (rolling, UTC).

### Leads

| Number | Calculation |
|---|---|
| New leads | Leads created in the window |
| Booked or delivered | Of those leads, how many are now at stage booked or delivered |
| Lead to booking | Booked or delivered ÷ new leads × 100, one decimal. A cohort rate: recent leads have had less time, so short windows read low |
| Calls logged | Call outcomes logged in the window (all four outcomes) |
| Average first WhatsApp reply | For leads created in the window that wrote in: minutes from their first message to the first reply by the assistant or staff sent after it, averaged and rounded. Leads with no reply are left out of the average |
| Chats answered first by the assistant | Of leads that wrote in, how many got their first reply from the assistant / how many wrote in |
| Handed to staff | Assistant handoffs in the window (and assistant errors, if any) |
| Leads by source | Leads created in the window grouped by campaign, or by source when there is no campaign |
| Pipeline | Leads created in the window by current stage |
| Models asked about | Leads created in the window by model (top 10) |
| Leads per week | Leads created in the window grouped by the Monday of their India week |

### Service and insurance

| Number | Calculation |
|---|---|
| Vehicles on record | All vehicles |
| Services overdue | Vehicles whose next service date is before today |
| Services due in 30 days | Next service date from today to today + 30 |
| Insurance renewals in 30 days | Insurance due date from today to today + 30 |
| Insurance overdue | Insurance due date before today |
| Services logged | "Service done" entries in the window |
| Reminders sent | Reminder jobs sent in the window |
| New leads not called within a day | Leads still `new`, created more than 24 h ago, with no call logged and no staff WhatsApp reply. Target: 0 |
| Came back for the 1st service | Vehicles sold 45 or more days ago with at least one service logged ÷ vehicles sold 45 or more days ago (first service is at 1 month; 15 days grace) |
| Came for service within 30 days of a reminder | Service reminders sent in the window followed by a logged service for that customer within 30 days ÷ service reminders sent |
| Agreed to WhatsApp reminders | Leads with consent recorded |
| Opted out of reminders | Leads that wrote STOP |

Lead to booking shows one decimal. The service percentages are rounded to whole numbers and show the count behind them (for example "60% (3/5)"), so a small base is visible. Leads by source shows bookings per source beside the lead count.

These ignore the 7/30/90-day window and show the position today: vehicles on record, services overdue, services and insurance due in 30 days, insurance overdue, new leads not called within a day, 1st-service return, consent and opt-outs.

## Website metrics (Plausible)

Events, props and campaign tags: `analytics.md`. Campaign links for every channel: `utm-links.md`. The same `utm_campaign` appears in Plausible and, through the WhatsApp tag, in the leads app's "Leads by source", so a channel can be followed from visit to enquiry to booking.

## Weekly and monthly review

| When | Look at | Act when |
|---|---|---|
| Daily | Today list | Anything flagged "Needs reply" older than 15 minutes in opening hours |
| Weekly | New leads not called within a day; first reply minutes; leads by source; handoffs | Not-called above 0; reply time rising; a source with leads but no bookings |
| Monthly | Lead to booking; 1st-service return; reminder to service; services overdue; insurance due; opted out; Plausible campaigns; Google profile Performance | 1st-service return falling; overdue list growing; opt-outs rising (reminders too frequent or unclear) |

Benchmarks: none credible were found for small Indian two-wheeler dealers (`best-practices.md`, section 7). Set targets after 8 weeks of the dealer's own data.
