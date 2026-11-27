# UTM link sheet

Ready-to-paste tagged links for every place the dealership puts a link. Base domain is the planned `https://svmotorsanekal.in`; the site is not live yet, so swap the domain only if it changes. Background and event list: `analytics.md`.

## What the site actually uses

| Param | Kept by the site? | Where it shows |
|---|---|---|
| `utm_campaign` | Yes, if it matches `^[a-z0-9-]{1,32}$` (`src/scripts/track.ts`). Held in `sessionStorage` for the visit and sent as the `src` prop on every event. | Plausible `src` prop; WhatsApp message tail `(web: <intent> · <campaign>)`; leads app Stats |
| `utm_source`, `utm_medium`, `utm_content` | No. Plausible reads them from the page URL on arrival only. | Plausible Campaigns tab, first page view only |

So `utm_campaign` is the only value that reaches a WhatsApp lead. Put the channel and placement into it, and treat source, medium and content as extra detail for Plausible.

## Naming rules

1. Lowercase letters, digits and hyphens only. No spaces, underscores, capitals or Kannada and Tamil script. The leads app (`ops/src/util.ts` `parseWebTag`) ignores any campaign that fails `^[a-z0-9-]+$`, and the site drops anything over 32 characters.
2. Never use a campaign equal to a WhatsApp intent word: `hello`, `test-ride`, `price`, `emi`, `running-cost`, `service`, `delivery`, `showroom`, `customers`. `parseWebTag` discards a campaign equal to the intent.
3. `utm_source` is the platform: `instagram`, `linkedin`, `facebook`, `youtube`, `whatsapp`, `google`, `qr`, `card`. Never put a campaign name in the source.
4. `utm_medium` is the kind of channel: `social` (organic social), `paid-social` (ads on social), `organic` (Google profile, existing), `share` (WhatsApp, existing), `print` and `offline` (existing). Use `cpc` for search ads.
5. `utm_campaign` is `<channel>-<placement>`, with a two-letter channel code: `ig`, `li`, `fb`, `yt`, `wa`, plus the existing `gbp`, `qr`, `card`. Ads add the prefix `ad-`.
6. `utm_content` is optional and only for Plausible: a variant such as `bio-link-1` or `reel-ev`. Do not rely on it in the leads app.
7. Never tag links between pages of the site itself.
8. Staff and owner `<name>` is a lowercase first name, no surname, no phone number. Keep the whole campaign under 32 characters.
9. One placement, one link. Reuse a campaign only when the placement is genuinely the same.

## Landing pages that exist

| Purpose | Path |
|---|---|
| Home, English / Kannada / Tamil | `/`, `/kn/`, `/ta/` |
| Anekal showroom page (all three languages) | `/showrooms/anekal/`, `/kn/showrooms/anekal/`, `/ta/showrooms/anekal/` |
| Visiting card (all three languages) | `/card/`, `/kn/card/`, `/ta/card/` |
| Model chooser and test ride (home section) | `/?...#choose` |
| Service booking (home section) | `/?...#service` |
| Visit and directions (home section) | `/?...#visit` |

There is no separate test-ride, service or EV page. Intent links point at a home-page section; the query string goes before the `#`. The EV and running-cost calculator sits inside the chooser, so the EV link uses `#choose`.

## Instagram business profile

Instagram allows up to five native bio links on any account, set under Edit profile, Links. Only the first shows on the profile, so put the main action first. Link text typed into Reel and post captions is not clickable. Story link stickers and DM links are clickable. Sources: [SocialBee](https://socialbee.com/blog/how-to-add-a-link-to-instagram-bio/), [SendURL](https://sendurl.to/guides/instagram-link-tracking), [Linkhiver](https://linkhiver.com/en/blog/instagram-bio-link-best-practices).

| Placement | Link |
|---|---|
| Bio link 1, English home | `https://svmotorsanekal.in/?utm_source=instagram&utm_medium=social&utm_campaign=ig-bio-en&utm_content=bio-link-1` |
| Bio link 2, Kannada home | `https://svmotorsanekal.in/kn/?utm_source=instagram&utm_medium=social&utm_campaign=ig-bio-kn&utm_content=bio-link-2` |
| Bio link 3, Tamil home | `https://svmotorsanekal.in/ta/?utm_source=instagram&utm_medium=social&utm_campaign=ig-bio-ta&utm_content=bio-link-3` |
| Bio link 4, showroom and directions | `https://svmotorsanekal.in/showrooms/anekal/?utm_source=instagram&utm_medium=social&utm_campaign=ig-bio-visit&utm_content=bio-link-4` |
| Bio link 5, test ride | `https://svmotorsanekal.in/?utm_source=instagram&utm_medium=social&utm_campaign=ig-bio-ride&utm_content=bio-link-5#choose` |
| Story link sticker (general) | `https://svmotorsanekal.in/?utm_source=instagram&utm_medium=social&utm_campaign=ig-story&utm_content=story-link` |
| Story sticker, service | `https://svmotorsanekal.in/?utm_source=instagram&utm_medium=social&utm_campaign=ig-story-service&utm_content=story-service#service` |
| Story sticker, test ride | `https://svmotorsanekal.in/?utm_source=instagram&utm_medium=social&utm_campaign=ig-story-ride&utm_content=story-ride#choose` |
| Highlight "Visit" (link sticker in the saved story) | `https://svmotorsanekal.in/showrooms/anekal/?utm_source=instagram&utm_medium=social&utm_campaign=ig-highlight&utm_content=highlight-visit` |
| Reel or post CTA ("link in bio") | Use bio link 1. Reel and post captions are not clickable, so tag nothing in the caption. |
| Reel shared to Story with link sticker | Use the Story sticker rows above. |
| DM or auto-reply (comment-to-DM) | `https://svmotorsanekal.in/?utm_source=instagram&utm_medium=social&utm_campaign=ig-dm&utm_content=dm-reply` |

Instagram does not strip or block parameterised URLs, per the sources above. Check that a Reel link sticker or link button is available to the account in the app before promising it, since the sources conflict on eligibility: [Inro](https://www.inro.social/blog/meta-verified-clickable-links-instagram-reels-pricing).

## Instagram personal profiles (owner and staff)

Pattern: `https://svmotorsanekal.in/?utm_source=instagram&utm_medium=social&utm_campaign=ig-<name>&utm_content=personal-bio`

Example, for a first name `ravi` (placeholder only): `https://svmotorsanekal.in/?utm_source=instagram&utm_medium=social&utm_campaign=ig-ravi&utm_content=personal-bio`

For the owner use `ig-owner`. For a Story sticker on a personal account add `utm_content=personal-story` and keep the same campaign.

## LinkedIn company page

| Placement | Link |
|---|---|
| Page website field and Visit website button | `https://svmotorsanekal.in/?utm_source=linkedin&utm_medium=social&utm_campaign=li-company&utm_content=page-button` |
| Showroom page link in the About text | `https://svmotorsanekal.in/showrooms/anekal/?utm_source=linkedin&utm_medium=social&utm_campaign=li-company-visit&utm_content=page-about` |
| Company post with a link | `https://svmotorsanekal.in/?utm_source=linkedin&utm_medium=social&utm_campaign=li-company-post&utm_content=post-<yymm>` |
| Comment link under a post | `https://svmotorsanekal.in/?utm_source=linkedin&utm_medium=social&utm_campaign=li-company-post&utm_content=comment` |

Company pages get custom buttons free and show button clicks under Visitor analytics, but a tagged link still carries the visit through to WhatsApp leads. Sources: [gettrack.link](https://gettrack.link/utm-parameters-for-linkedin), [HyperClapper](https://www.hyperclapper.com/blog-posts/linkedin-custom-buttons-setup-guide).

## LinkedIn personal profiles (owner and staff)

| Placement | Link |
|---|---|
| Contact info, Website field | `https://svmotorsanekal.in/?utm_source=linkedin&utm_medium=social&utm_campaign=li-<name>&utm_content=profile-website` |
| Featured section link (up to three) | `https://svmotorsanekal.in/showrooms/anekal/?utm_source=linkedin&utm_medium=social&utm_campaign=li-<name>&utm_content=profile-featured` |
| Personal post or comment | `https://svmotorsanekal.in/?utm_source=linkedin&utm_medium=social&utm_campaign=li-<name>&utm_content=post` |

For the owner use `li-owner`. Example for `ravi` (placeholder): `https://svmotorsanekal.in/?utm_source=linkedin&utm_medium=social&utm_campaign=li-ravi&utm_content=profile-website`.

Whether LinkedIn strips UTMs in feed posts is disputed: [gettrack.link](https://gettrack.link/track-link-from-linkedin) says it keeps them; [Neil Patel](https://neilpatel.com/blog/the-ultimate-guide-to-using-utm-parameters/) says it seemed to strip them in status updates. Open the published post on a phone and check the address after tapping the link. Profile website and Featured links are not in dispute. If an edited post loses the tag, re-add it.

## Other channels

| Placement | Link |
|---|---|
| Google Business Profile, Anekal (existing, unchanged) | `https://svmotorsanekal.in/showrooms/anekal/?utm_source=google&utm_medium=organic&utm_campaign=gbp-anekal` |
| GBP appointment or booking link, if the profile gets one | `https://svmotorsanekal.in/?utm_source=google&utm_medium=organic&utm_campaign=gbp-anekal-book#choose` |
| WhatsApp status or broadcast (existing pattern) | `https://svmotorsanekal.in/?utm_source=whatsapp&utm_medium=share&utm_campaign=wa-<month>` e.g. `wa-dec` |
| WhatsApp status, Kannada audience | `https://svmotorsanekal.in/kn/?utm_source=whatsapp&utm_medium=share&utm_campaign=wa-kn-<month>` |
| WhatsApp status, Tamil audience | `https://svmotorsanekal.in/ta/?utm_source=whatsapp&utm_medium=share&utm_campaign=wa-ta-<month>` |
| Printed QR at the counter (existing) | `https://svmotorsanekal.in/card/?utm_source=qr&utm_medium=print&utm_campaign=qr-counter` |
| Staff visiting card (existing) | `https://svmotorsanekal.in/card/?utm_source=card&utm_medium=offline&utm_campaign=card-<name>` |
| Facebook page (only if the dealer creates one), website button | `https://svmotorsanekal.in/?utm_source=facebook&utm_medium=social&utm_campaign=fb-page&utm_content=page-button` |
| Facebook page post | `https://svmotorsanekal.in/?utm_source=facebook&utm_medium=social&utm_campaign=fb-post&utm_content=post-<yymm>` |
| YouTube channel About link, if a channel exists | `https://svmotorsanekal.in/?utm_source=youtube&utm_medium=social&utm_campaign=yt-channel&utm_content=about` |
| YouTube video description | `https://svmotorsanekal.in/?utm_source=youtube&utm_medium=social&utm_campaign=yt-video&utm_content=<video-slug>` |

The dealer has no confirmed Facebook page or YouTube channel in `AGENTS.md` or `dealer-checklist.md`. Treat those rows as ready for later.

## Paid versus organic

| | Organic | Paid |
|---|---|---|
| `utm_medium` | `social`, `organic`, `share`, `print`, `offline` | `paid-social` (Instagram, Facebook, LinkedIn ads), `cpc` (search ads) |
| `utm_source` | the platform | the platform (same value, so Plausible's Sources tab merges organic and paid per platform) |
| `utm_campaign` | `<channel>-<placement>` | `ad-<channel>-<offer>-<yymm>`, for example `ad-ig-ride-2612` (keep under 32 characters) |
| `utm_content` | placement variant | creative variant, for example `video-a`, `video-b` |

Example paid link: `https://svmotorsanekal.in/?utm_source=instagram&utm_medium=paid-social&utm_campaign=ad-ig-ride-2612&utm_content=video-a#choose`. Paid and organic from the same platform share `utm_source` and differ in `utm_medium`, which is the common convention ([Plausible](https://plausible.io/docs/top-referrers), [Plausible blog](https://plausible.io/blog/utm-tracking-tags)). Do not use a campaign that duplicates an intent word, and do not reuse an organic campaign for an ad.

## Shorteners and QR codes

| Option | Pros | Cons |
|---|---|---|
| Full tagged URL | Works forever, no third party, no account | Long. Looks untidy in a Story sticker label. Denser QR code that can fail to scan on a small card |
| Short link on a service | Clean, editable destination, scan counts | Depends on a provider and may drop parameters if misconfigured; often a subscription |
| Short link on the dealer's own domain | Clean, no third party, destination editable | Needs a redirect set up on the site, which does not exist yet |
| Static QR with the tagged URL | Free and permanent | Counts visits, not scans; cannot be fixed after printing |
| Dynamic QR | Scan counts and editable target | Stops working if the provider or subscription ends |

Recommendation: keep the full tagged URL for bio links and posts (Instagram and LinkedIn do not block it), and keep the printed QR pointing straight at the tagged `/card/` link as today. The tagged link already gives a per-placement count in Plausible and the leads app, so avoid third-party redirects for printed items. Sources: [DEV Community](https://dev.to/aztechtools/how-to-track-qr-code-scans-utm-links-vs-dynamic-qr-codes-1kj0), [PageLoot](https://pageloot.com/blog/utm-parameters-for-qr-codes-google-analytics-tips/), [SendURL](https://sendurl.to/guides/instagram-link-tracking).

## How to read results

**Plausible** (website visits and taps)
1. Open the site dashboard, Campaigns tab. UTM Medium, UTM Source, UTM Campaign and UTM Content each have their own list; click one to filter the whole dashboard to it ([Plausible docs](https://plausible.io/docs/top-referrers)).
2. Filter by a campaign, then look at Goals: Call Click, WhatsApp Click, Directions Click.
3. For a visit that moved on to another page, filter by the custom prop `src` equals the campaign (the Campaigns tab only sees the arrival page view). Break down WhatsApp Click by `intent` to see test ride, service and so on.
4. UTM values are case sensitive, so one capital letter creates a separate row.

**Leads app, Stats, Leads by source** (WhatsApp and walk-in leads)
1. The list groups by campaign when present, otherwise by source (`COALESCE(campaign, source)` in `ops/src/crm.ts`). A chat from an untagged page shows as `website`; a chat that did not come from the site shows as `whatsapp`.
2. Each row shows leads and how many reached booked or delivered. Compare `ig-bio-en` with `ig-story` or `li-owner` by bookings, not only by leads.
3. Plausible and the leads app use the same campaign names, so a Plausible `src` row and a leads-app row for the same campaign tell one story.

Compare monthly. Clicks are not leads: a Plausible campaign with many visits and no WhatsApp leads needs a better landing section, not more posting.

## Profile setup tips

No dealer facts are assumed here. Use only confirmed details from `AGENTS.md` "Key facts" and open questions in `dealer-checklist.md`.

**Instagram (business account)**
- Switch to a professional account to get contact buttons and insights.
- Bio structure: what you are and the town; one line of proof only if confirmed; one action. Use the same name, address and phone as the Google Business Profile. Template: `[Business type] in [town]` / `[confirmed proof line]` / `[action, e.g. test ride on WhatsApp]`.
- Put the first bio link as the one action wanted most; use the five-link list for languages and the showroom.
- Highlights named the way customers search: Visit, Service, Delivery, Test ride, Reviews (only with real reviews and photos).
- Cadence: sources range from two or three posts a week to daily; all agree consistency beats bursts. Pick a rate the staff can sustain, mix inventory with non-inventory posts, and reply to DMs during opening hours.
- Geotag the showroom and use a few local and niche hashtags.

Sources: [Covideo](https://www.covideo.com/resources/blog/social-media-for-car-dealerships-the-2026/), [Hrizn](https://hrizn.io/resources/social-media-dealerships), [Omegatrove](https://omegatrove.com/blog/instagram-strategy-local/), [Krew Base](https://krew-basemarketing.com/guides/instagram-for-local-businesses-a-practical-guide/). These cover car dealerships and local businesses in general; none is specific to two-wheelers.

**LinkedIn**
- Company page: complete the About text and set the website button to the tagged link; page buttons are free, personal profile buttons need Premium ([HyperClapper](https://www.hyperclapper.com/blog-posts/linkedin-custom-buttons-setup-guide)).
- Personal profiles: use the Contact info Website field and up to three Featured links, each with a title ([Mobilocard](https://www.mobilocard.com/post/how-to-add-website-link-to-linkedin-profile)).
- Posts with links in the body may get less reach (a vendor claim, unverified). Put the link in the first comment if reach falls, and keep the tag.
- LinkedIn suits staff and owner profiles, local business contacts and fleet or corporate buyers more than showroom walk-ins. Keep posting light.

## Conflicts found between docs and code

1. `track.ts` only accepts campaigns up to 32 characters (`^[a-z0-9-]{1,32}$`); `analytics.md` only says "lowercase and hyphens". A longer value is silently dropped by the site although `parseWebTag` would accept it.
2. `parseWebTag` ignores a campaign equal to the intent. A campaign named like an intent (for example `service`) never reaches the leads app. Not documented.
3. Intent extraction differs: `track.ts` reads the intent with `[a-z-]+`, so `(web: showroom page)` becomes `showroom` in Plausible, while `parseWebTag` stores `showroom page` in the leads app. The two dashboards split these differently.
4. `analytics.md` says "Bold rows are the conversions", but no table row is bold.
5. `analytics.md` states the site keeps "the campaign". Only `utm_campaign` is kept; `utm_source`, `utm_medium` and `utm_content` are visible only in Plausible and only on the arrival page view.
6. Existing `utm_medium` values (`organic`, `share`, `offline`, `print`) are custom, not GA defaults; this sheet keeps them for consistency and uses `social` and `paid-social` for new social links.
