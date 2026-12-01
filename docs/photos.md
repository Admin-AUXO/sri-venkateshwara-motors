# Photos: what to shoot and where it goes

Until real photos arrive, every photo slot shows a placeholder naming its file. Each row below is one photo to take (the full list is under "What to use where"), the file name to save it as, and where the site uses it. A photo saved with its file name replaces the placeholder automatically on the next build (drop it in `src/assets/photos/`). How to take each one is further down.

| Priority | Shot | Save as | Used on the site |
|---|---|---|---|
| 1 | Storefront, day (shot 1) | `src/assets/photos/storefront-day.jpg` | Our showrooms card, Anekal page, WhatsApp/Google link preview |
| 1 | Service bay at work (shot 6) | `src/assets/photos/service-bay.jpg` | Service and repairs |
| 1 | Delivery moment (shot 8) | `src/assets/photos/delivery.jpg` | After you choose, "Bring it home on your day" |
| 1 | Every new customer (shot 13) | `src/assets/customers/YYYY-MM-firstname-model.jpg` + an entry in `src/data/customers.ts` | "New riders, new stories" (hidden on the live site until the first one) |
| 2 | XL100 with a load (shot 4) | `src/assets/photos/load-moped.jpg` | The "Milk cans at dawn" rider story card |
| 2 | Team photo (shot 10) | keep for now | Anekal page "who you'll meet", only with consent |
| 2 | Third showroom (shot 11) | keep for now | Its showroom page, when the address is confirmed |
| 3 | EV charging, lounge, paperwork (shots 5, 9, 12) | keep for now | Google Business Profile posts and later sections |

Every Google Business Profile post and photo upload helps ranking (see `local-seo.md`), so the same photos do double duty.

## What to use where

Each empty slot on the preview shows its role, file name, what to shoot and the size. Save the photo as `src/assets/photos/<slot>.jpg` (jpg, png or webp) and rebuild; the placeholder disappears. Shoot everything landscape. A placeholder always keeps the shape of the photo it stands for (4:3 unless the slot says otherwise); in small boxes the description shortens and the size line, camera icon and then the description drop out.

**Which photo suits which role**

| Role | Use | Avoid |
| --- | --- | --- |
| Hero background | Wide scene, subject on the right, calm space on the left for the heading (a dark fade covers the left side) | Faces, signboards or text on the left half |
| Section background | Texture or a quiet wide scene; an 86% dark layer covers it, so only shapes show | Anything the visitor must recognise or read |
| Main or card photo | The one clear, recognisable shot: whole signboard, whole bike, whole bay | Collages, heavy crops, posters |
| Gallery | Different views: outside, inside, detail, paperwork | Two similar angles; staff or customers without consent |

**Hero backgrounds** (2400 × 1200)

| File | Goes on | Shoot |
| --- | --- | --- |
| `trust-hero` | Trust home | Bikes lined up on the forecourt, shutter open, morning light |
| `trust-sell` | Trust /sell/ | Keys and RC handed across the counter, hands only |
| `trust-first` | Trust /first-bike/ | A scooter and a commuter bike side by side |
| `trust-work` | Trust /bike-for-work/ | A commuter bike and a loaded moped on the road to the industrial area |
| `trust-loan` | Trust /loan/ | Papers, a pen and bike keys on the counter |

**Section backgrounds** (2400 × 1200)

| File | Goes on | Shoot |
| --- | --- | --- |
| `tvs-hub` | TVS home, "Visit, buy, service" | Showroom front at dusk, sign lit, quiet road |
| `trust-buying` | Trust home, "How buying works" | A rider looking over a bike, seen from behind |
| `trust-closing` | Last band of /first-bike/, /bike-for-work/ and /loan/ | Row of handlebars and mirrors, close-up, dark |

**Main and card photos**

| File | Goes on | Shoot | Size |
| --- | --- | --- | --- |
| `storefront-day` | Anekal page main photo, TVS /showrooms/ card, TVS link preview | Shot 1 | 2400 × 1600 |
| `trust-storefront` | TVS /showrooms/ Trust card; also Trust gallery 1 | Storefront from across the road, Trama Club sign above, shutter open | 1600 × 1200 |
| `service-bay` | TVS /service/ main photo | Shot 6 | 1600 × 1000 |
| `delivery` | TVS /after-you-choose/ delivery card | Shot 8, with consent | 1600 × 1067 |
| `load-moped` | TVS home, XL100 rider card (a TVS product image until then) | XL100 with a load | 1600 × 1200 |

**Galleries** (1600 × 1200, in display order)

| Gallery | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| TVS Anekal page | `tvs-floor`: floor, wide (shot 3) | `tvs-desk`: service desk and waiting area (shots 7, 9) | `tvs-lineup`: one model, hero style (shot 4) | `storefront-evening` (shot 2) |
| Trust /visit/ | `trust-storefront` | `trust-floor`: bikes in rows, price tags visible | `trust-row`: bikes in a line outside | `trust-counter`: RC, insurance and keys, numbers hidden |

**Each pre-owned bike:** `src/assets/used/<bike id>/`. `01` front three-quarter is the main and card photo; then the gallery: `02` side, `03` rear, `04` dashboard and odometer, `05` engine, `06` tyres, `07` papers with numbers masked. Once the first photo arrives, that bike's placeholders go.

**Customer deliveries:** `src/assets/customers/`, shown in the stories gallery once there is consent (shot 13).

## Before the shoot

- **Phone:** main (1x) camera, not the wide lens. HDR on, no filters, beauty mode, portrait blur or zoom. Wipe the lens first.
- **Level:** turn on the grid; keep pillars and door frames vertical. Chest height, about 1.3 m. Step back rather than tilt.
- **Both shapes:** one horizontal and one vertical of every shot (phones and computers crop differently). Keep important things away from the outer 10% of the frame.
- **People:** only with consent (a WhatsApp "yes" is enough). No children's faces. Hide customer number plates.
- **Clean up:** dustbins, cartons, cables, mops and staff bikes out of frame. Avoid TVS campaign posters and film-star standees in focus.
- **Send:** originals on WhatsApp as Document (not Photo) or via Google Drive, one folder per showroom, with a note on anything that must not be shown.

## The shots

### 1. Storefront, day (top priority)
- **Used for:** the Our showrooms card, the branch page, and the preview image when the link is shared on WhatsApp.
- **When:** a bright overcast day, or 8:00–9:30 am or 4:30–5:30 pm, so there are no harsh shadows. The sun should be behind you, not behind the building. Shutter open and lights on.
- **How:** stand across the road, directly opposite the entrance. Frame the whole signboard ("SRI VENKATESHWARA TVS") plus the entrance and a strip of ground in front. Hold the phone level, not tilted up; step back rather than tilting.
- **Keep clear:** no vehicle parked across the entrance. Line 4–6 new vehicles neatly in front, all facing the same way.
- **Takes:** 3 horizontal, 3 vertical, and 1 tighter shot of only the signboard.

### 2. Storefront, evening
- **Used for:** festival posts and Google Business Profile updates.
- **When:** 15–25 minutes after sunset, when the sky is deep blue and the sign and showroom lights are on.
- **How:** the same position as shot 1. Rest the phone on something steady, or hold your breath while shooting. Night mode on.
- **Takes:** 3 horizontal, 3 vertical.

### 3. Showroom floor, wide
- **Used for:** Visit, Service and the branch page. It shows the size of the floor and the range.
- **How:** stand in a corner at chest height and shoot diagonally across the floor. All lights on. Vehicles in neat rows, mirrors straight and handlebars turned the same way. Turn the front vehicle slightly towards the camera.
- **Keep clear:** no staff or customers, or one staff member at the far end.
- **Takes:** 2 corners × horizontal and vertical.

### 4. One vehicle on the floor, hero style
- **Used for:** a Choose-section backdrop and social posts. Do the four most popular models: Jupiter, Raider, Apache and iQube.
- **How:** clear space around one vehicle. Turn it to a three-quarter front view, 45° to the camera. Kneel so the phone sits at the height of the headlamp. Keep the background simple: a plain wall or the floor behind.
- **Takes:** 2 per model.

### 5. Electric corner and charging
- **Used for:** the running-cost and electric FAQ answers.
- **How:** an iQube or Orbiter with the charger plugged in, the cable neat and the charger's light visible. Shoot it from the side.

### 6. Service bay at work
- **Used for:** the Service section. It is the biggest gap today: there is no workshop photo at all.
- **How:** a vehicle on the lift or stand with a technician working, in a clean uniform, with consent. Clean the floor and arrange the tools on the trolley. Shoot from the bay entrance at chest height, plus one close-up of hands and a tool on the engine.
- **Avoid:** customer number plates. Cover them or angle them away.
- **Takes:** 2 wide, 2 close.

### 7. Service reception and job card
- **Used for:** the Service checklist ("send us your model, registration, day").
- **How:** the service desk with a job card and keys on it, and no customer details readable. Shoot from the customer's side of the desk.

### 8. Delivery moment
- **Used for:** the "Bring it home on your day" panel in After you choose.
- **How:** a new vehicle with the decorated entrance or a garland, and the family or customer receiving the keys or doing the pooja, with consent. Take it from 2–3 m back so the vehicle and people are both in frame. Also take a detail shot of the garland or kumkum on the vehicle without faces, as a fallback if consent is not given.
- **Takes:** as many as the moment allows. Do not stage it if the customer is not comfortable.

### 9. Lounge and customer area
- **Used for:** the branch page and FAQ. It shows comfort while waiting.
- **How:** tidy seating, water or tea area, lights on, from the entrance side.

### 10. Team photo, one per showroom
- **Used for:** the branch page ("who you'll meet"), and only if the staff agree to be named.
- **How:** 3–6 staff in uniform in front of the vehicles or the sign. Everyone looking at the camera, 2–3 m away, phone at chest height, outdoors in shade or on the lit floor. Take 5 shots in a row; someone will blink.

### 11. The other two showrooms
- For each branch, do shots 1, 2, 3 and 10, plus a photo of the nearest landmark or turning (a temple, bus stop or junction). These are used on the branch pages and in the "find us" directions.

### 12. Paperwork table (optional)
- **Used for:** the documents checklist in After you choose.
- **How:** a flat-lay on the desk: a blank booking form, a pen, a key and the service book. No real ID cards or personal details, ever.

### 13. Every new customer, at delivery
- **Used for:** the customer stories section on the home page (one card per customer: photo, first name, town, model, month, and their own words if they want).
- **When:** right after handover, at the delivery arch or in front of the signboard, before they ride away.
- **How:** portrait (vertical) 4:5. The customer stands beside the new vehicle, three-quarter view, both of them fully in frame with a little space above the head. Phone at chest height, 2–3 m away, light on their faces (turn them towards the entrance light or daylight, never with the sun behind them). Hide or angle away the number plate. Take 3–5 in a row and keep the one with eyes open and a natural smile.
- **Ask, every time:** "Can we put this photo on our website with your first name, town and the model?" Keep the yes as a WhatsApp message. Ask for one line in their own words, in their language ("why this model", "who it's for"); never write it for them.
- **Send:** the photo as a Document plus first name, town, model and the line, to whoever updates the site.

