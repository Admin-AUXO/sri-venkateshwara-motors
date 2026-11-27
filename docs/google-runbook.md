# Google runbook: Business Profile, Maps, Search Console, Bing

Step-by-step for the dealer (who signs in) and AUXO (who prepares the text). Ranking background and reviews: `local-seo.md`. Research dated 27 Nov 2026; Google changes its options often, so check the dashboard where a step says so.

## 0. Before anything

- Settle one name, address and phone (`dealer-checklist.md` items 1 to 3). Every listing must use the same text.
- Have the domain live with `PUBLIC_INDEX=true` (`costs-and-domain.md`).

## 1. Google Business Profile (Anekal)

1. Sign in at business.google.com with a Google account the dealer owns (not a staff member's personal account). Add AUXO as a manager, not owner.
2. Search for the existing listing and claim it; do not create a second one. If someone else owns it, use "Request access".
3. **Verification.** Google picks the method. In India it is usually a one-take video: the road and a landmark, the signboard, the showroom floor with vehicles, then proof of control (unlocking the shutter, the billing counter). Unedited, 30 to 60 seconds. Review takes a few working days.
4. **Name:** exactly as on the signboard and GST registration. Google allows a dealer to show the brand it sells only as its own name reads (for example "Sri Venkateshwara TVS"), never "TVS Motor" alone and never extra words like "best showroom Anekal". Name, signboard and video must match or the profile risks suspension.
5. **Categories:** primary Motorcycle dealer. Additional: Motor scooter dealer, Electric motor scooter dealer, Moped dealer. Add Motorcycle repair shop only if the workshop is at this address. Search the category box for a TVS-specific category; use it as primary if it exists.
6. **Website:** `https://svmotorsanekal.in/showrooms/anekal/?utm_source=google&utm_medium=organic&utm_campaign=gbp-anekal`
7. **Chat:** Google's own chat was retired in 2024. If Edit profile → Contact shows a "Chat" field, add the WhatsApp link `https://wa.me/<assistant number>`; WhatsApp messages from it arrive in the leads app with the source WhatsApp (no web tag).
8. **Hours** and holiday hours before every festival.
9. **Description (750 characters):** what is sold, service, languages spoken, areas served. Questions customers ask most go here and on the site FAQ, since profile Q&A is being replaced by Google's AI answers drawn from the profile, site, reviews and posts.
10. **Products:** if the Products editor is offered, add the top models with a photo and "starting ex-showroom, indicative" price.
11. **Photos:** the dealer's own, weekly (`photos.md`). **Posts:** one a week.
12. **Reviews:** the profile's "Ask for reviews" link goes in `dealer-checklist.md` section 2 and to the staff. Share it with each buyer on WhatsApp on delivery day.

### Service department

A second profile for service at the same address is allowed only with a different name (for example "Sri Venkateshwara TVS Service"), its own entrance and its own category (Motorcycle repair shop). Otherwise keep service inside the one profile.

### The two new showrooms

Create each profile only when it has a real address and signage. Info → Opening date lets a profile appear on Maps up to 90 days before opening, but video verification needs the signboard and stock, so verify after fit-out. Each links to its own showroom page with its own `utm_campaign` (`gbp-<area>`).

## 2. Search Console

1. search.google.com/search-console → Add property → **Domain** → `svmotorsanekal.in`.
2. Add the TXT record it shows at the domain's DNS host; wait, then Verify.
3. Sitemaps → submit `https://svmotorsanekal.in/sitemap-index.xml`.
4. URL Inspection → Request indexing for `/`, `/showrooms/anekal/`, `/kn/`, `/ta/`.
5. Add AUXO and the dealer as users (Full).
6. Monthly: Performance → queries and pages; Page indexing for errors.

## 3. Bing Webmaster Tools

bing.com/webmasters → Add site → **Import from Google Search Console**. It copies the site, sitemaps and users with no extra verification. Data appears in about 48 hours. Bing also feeds Copilot answers.

## 4. Other listings (same name, address, phone)

| Listing | Note |
|---|---|
| Apple Business Connect | Free; Apple verifies by calling the business phone. Check India is supported in the sign-up |
| Justdial | Free listing via mobile OTP. Skip paid ranking plans unless the leads app shows Justdial leads are worth it |
| Sulekha, IndiaMART, BikeWale and ZigWheels dealer pages | Free listings |
| TVS dealer locator | Ask the TVS area office to correct it |

## 5. Measuring it

- Business Profile → Performance: calls, chats, direction requests, website clicks. Note them monthly; the Performance API needs Google's approval and is not worth chasing for one showroom.
- Website visits from the profile show in Plausible under campaign `gbp-anekal`.
- WhatsApp chats that start from the website carry the campaign into the leads app (Stats → Leads by source).
