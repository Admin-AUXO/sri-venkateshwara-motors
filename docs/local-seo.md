# Local SEO: ranking in Google Maps and search

Google ranks local results on relevance, distance and prominence (reviews, links, how well known the business is). Distance cannot be changed. Everything below works on the other two. Research behind it: Google's local ranking help page (support.google.com/business/answer/7091), Whitespark's 2026 Local Search Ranking Factors, BrightLocal's 2026 consumer review survey.

## Already done on the site

- One page per showroom (`/showrooms/anekal/` in English, Kannada and Tamil) with address, hours, map, directions from nearby towns, popular models with starting prices and a service booking link. This is the page the Google profile should link to.
- Structured data: the home page describes the business (Organization) and each showroom page is its own `MotorcycleDealer` with address, geo, hours, phone and a link back to the business. No star-rating markup (Google ignores self-published reviews and can penalise them).
- Titles carry what people search: "TVS Showroom & Service, Anekal" in all three languages.
- Sitemap with last-modified dates and Kannada and Tamil alternates; the visiting card is kept out of search.
- Fast, accessible pages (axe: 0 WCAG 2.2 AA violations).
- Every call, WhatsApp and directions tap is measured per showroom and per source (see `analytics.md`).

## Before going live

1. Settle one name, address and phone (NAP). Directories disagree today: Weaver Colony vs Chowda Reddy Circle, 082173 06680 vs 94482 04933. Use the same text everywhere.
2. Buy the domain (svmotorsanekal.in), set `SITE_URL` and `PUBLIC_INDEX=true`, then add the site to Google Search Console (domain property) and submit the sitemap. Import into Bing Webmaster Tools.

## Google Business Profile (the dealer)

1. Claim and verify the Anekal profile.
2. **Name:** exactly as on the signboard. No extra keywords, and no repeated name in Kannada or Tamil (put those in the description).
3. **Primary category:** Motorcycle dealer (the single biggest ranking factor). Secondary: Motor scooter dealer; add Motorcycle repair shop only if the workshop is real.
4. **Website link:** `https://svmotorsanekal.in/showrooms/anekal/?utm_source=google&utm_medium=organic&utm_campaign=gbp-anekal` (not tvsmotor.com).
5. **Hours:** set them, plus holiday hours before every festival. "Open now" is a ranking factor.
6. **Products:** add the top models with photos and prices.
7. **Photos:** the dealer's own, weekly: storefront, floor, service bay, deliveries (see `photos.md`).
8. **Posts:** one a week (a delivery, a new model, a service tip).
9. **Q&A:** Google is retiring profile Q&A in favour of AI answers built from the profile, website, reviews and posts. Put the common questions in the description and keep the site FAQ current instead.
10. **New showrooms:** one profile each, only once it has a real address and signage, each linking to its own showroom page.

## Reviews (the biggest lever after the category)

- Ask every buyer and service customer the same day, on WhatsApp, with the profile's "write a review" link. A QR card at the delivery desk helps.
- Aim for a steady flow: buyers trust recent reviews and skip businesses with very few.
- Reply to every review personally, within a day if possible. Never offer anything in return for a review.

## Listings and links

- Same NAP on Justdial, Sulekha, IndiaMART, BikeWale and ZigWheels dealer pages, Bing Places and Apple Business Connect.
- Ask the TVS area office to correct the TVS dealer locator entry.
- Local links: Anekal and Chandapura business associations, local news, events or clubs the dealer sponsors.

## Content worth adding later (needs the dealer's facts)

1. A worked on-road price example for two or three models (registration, road tax, insurance).
2. Test-ride booking times and walk-in rules.
3. How exchange is valued, and the papers needed.
4. Service menu and intervals; a service-centre page if the workshop is confirmed.
5. Finance documents for farmers and the self-employed.
6. Home charging for the iQube and Orbiter.

Not worth it: separate "Jupiter price in <town>" pages for every nearby town (Google treats these as doorway pages), or a blog.
