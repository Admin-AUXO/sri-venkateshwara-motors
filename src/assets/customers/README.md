# Customer delivery photos

Photos here feed the "New riders, new stories" section. The section stays empty on the live site until the first entry exists.

## Add a customer

1. Get written consent first (a WhatsApp message saying yes is enough; keep it).
2. Save the photo in this folder as `YYYY-MM-firstname-model.jpg`, for example `2026-12-ravi-jupiter-125.jpg`. Lowercase, hyphens only. Model matches an `id` in `src/data/models.ts`.
3. Add one entry to `src/data/customers.ts`:

```ts
{
  id: '2026-12-ravi-jupiter-125',
  photo: '2026-12-ravi-jupiter-125.jpg',
  firstName: 'Ravi',
  town: 'Chandapura',
  model: 'jupiter-125',
  month: '2026-12',
  showroom: 'anekal',
  story: { en: 'Short line in the customer’s own words.' },
  consent: true
}
```

`story` is optional. Use only the customer's own words, translated only if they agree. Newest entries go first.

## Photo spec

- 4:5 portrait, at least 1200 px tall, JPG, WebP or PNG.
- Customer with the vehicle in front of the storefront or the delivery arch.
- Faces lit and visible, vehicle clean, nothing cluttered behind.
- No number plate visible: cover it or shoot from an angle.

## Consent checklist

- Customer agreed in writing to the photo on the website.
- Customer agreed to first name and town only. No surname, phone, address or plate.
- Story, if any, is theirs, and they approved any translation.
- No gift, discount or payment was given for the photo or story. If one was, do not use it as a review.
- Customer can ask us to remove it at any time: delete the entry and the file.
