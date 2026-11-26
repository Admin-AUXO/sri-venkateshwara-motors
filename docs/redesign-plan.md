# Redesign plan, 27 Nov 2026

Built from a multi-device screenshot audit (`.claude/skills/auxo-client-pitch/scripts/shots.cjs`, 6 widths × 3 languages) and four section reviews (overall narrative; hero, facts and stories; finder, range and costs; after-sale, service, visit and FAQ). Overlapping ideas are merged here once.

## Done in round 1

- FAQ questions broke into one or two letters per line on phones. Fixed; the FAQ is 1,350 px tall on a phone instead of 4,100.
- The phone menu opened off the left edge in Kannada and Tamil. It now spans the screen under the header.
- Three-showroom data in `src/data/site.ts` (`showrooms`, `showroomCopy`). Anekal is live; the other two show "Address coming soon" with a WhatsApp question. Fill in `street`, `phoneDisplay`, `tel` and `directionsUrl` and set `status: 'open'` when the dealer sends them.
- Visit moved up to third, under the key facts, opening with the showroom cards. Open-now, Directions and phone appear once, on the Anekal card.
- Removed the repeated contact blocks: the "Talk to us" band and both FAQ "Still have a question?" boxes (now one text link). The sticky phone bar and the showroom cards carry contact.
- Map embed and the two floor photos show from tablet width up; phones get the directions list only.
- Phone section padding tightened. Phone page height went from 17,975 px to about 13,800 px at 390 px wide.
- Digital visiting card at `/card/`, `/kn/card/`, `/ta/card/`, with `/contact.vcf`.

## Round 2, recommended order

1. **One "Choose your TVS" flow (L).** Finder, range and costs each pick a model today, so a visitor chooses three times. Merge them into one section with a single selected model: three chip rows (use, body, power), a ranked shelf of model cards with the best three marked, a detail panel for the chosen model, and the EMI and running-cost calculator driven by that choice. Put the result above the inputs on phones. Keep `#finder`, `#range` and `#costs` as anchors. In `app.ts`: add `state.model` and one `select()` and drop the costs model rail. Remove the decorative showroom photo from the finder.
2. **Stories into the finder (M).** The five rider stories ask the same five "what will you ride it for" questions as the finder. Use them as the finder's first step, with their photos, instead of a separate rail.
3. **Hero rebuilt on the real signboard (M).** Use the storefront photo, not a blurred scooter. Remove the five-slide spotlight rotator (it is a carousel, which DESIGN.md rules out). Name, one-line tagline, Book a test ride, Find your TVS, open-now and a "3 showrooms" link to Visit.
4. **Key facts (S).** All four are national TVS figures. Keep the 5-year warranty and the 95% finance figure and move them into the costs flow. Drop 90 lakh+ and 70 km/l from the top of the page, or keep the strip as a single compact row.
5. **After you choose (S).** On phones, collapse step bodies behind a tap. Make the delivery-day chips real choices that change the WhatsApp message.
6. **Service (S).** Add a branch choice once the dealer confirms which showrooms service vehicles. Label roadside as the TVS helpline for all branches.
7. **Per-branch pages (M, after addresses arrive).** `/showrooms/<slug>/` in all three languages from the same data. Each gets its own `MotorcycleDealer` JSON-LD with `parentOrganization`. Generate them only for confirmed branches.

Phone height target after round 2: about 8,000 px.

## Visiting card

Each item and why it is there:
- **Save contact:** puts the number in the phone book, which is how most customers find a dealer again.
- **Call, WhatsApp and Directions:** each one tap away.
- **Three WhatsApp starters (test ride, on-road price, service):** each carries a `(web: …)` tag so staff can see where the message came from.
- **Showroom list:** all three, with the two placeholders.
- **Hours.**
- **Share button:** uses the phone's share sheet, falling back to WhatsApp. Customers forward dealer contacts on WhatsApp.
- **Link to the full site:** for models and EMI.

Worth adding once the dealer supplies or confirms them:
- **Google review link:** needs the listing's place ID. The current link opens the listing.
- **UPI booking-amount QR:** only with the dealer's own UPI ID and their decision to take booking amounts online.
- **Printable QR:** for the counter, the visiting card and the signboard, pointing at `/card/`.
- **Google Wallet pass:** later, as on the AUXO card.
- **Salesperson cards (`/card/<name>/`):** only with staff consent.

## Domain

Availability was checked through registry RDAP on 27 Nov 2026 and is not reserved. A registrar check before buying is authoritative.

- **Primary: `svmotorsanekal.in`.** It is short to say ("S V Motors Anekal"), has no tricky spelling, and is tied to the place. It is also free in .com.
- **Also register:** `svmotorsanekal.com` and `srivenkateshwaramotors.in`, both redirecting to the primary. The full name has spelling variants (Venkateswara, Venkatesh), so keep it off print.
- **Runner-up:** `anekalmotors.in`. It is shorter but generic, and weaker once the other two showrooms open.
- **Avoid "tvs" in the domain until TVS confirms in writing.** Many dealers use it, but TVS's terms bar use of its marks without written permission.
- **Taken:** `svmotors` in .com, .in and .co.in.
- **Cost:** about ₹600 to ₹1,100 a year to renew .in and ₹1,300 to ₹1,600 for .com, plus GST.

## Questions for the dealer

1. Addresses, phone numbers, WhatsApp numbers and hours for the two new showrooms.
2. Which showrooms do service.
3. The domain choice, and whether TVS allows "tvs" in it.
4. Whether to take booking amounts by UPI.
