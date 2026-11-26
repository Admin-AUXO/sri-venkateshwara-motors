import type { Use } from './models';

export type Lang = 'en' | 'kn' | 'ta';

export const langs: { code: Lang; label: string; path: string; hreflang: string }[] = [
  { code: 'en', label: 'English', path: '/', hreflang: 'en-IN' },
  { code: 'kn', label: 'ಕನ್ನಡ', path: '/kn/', hreflang: 'kn-IN' },
  { code: 'ta', label: 'தமிழ்', path: '/ta/', hreflang: 'ta-IN' }
];

type Step = { title: string; body: string };
type QA = { q: string; a: string };

export interface Copy {
  title: string;
  description: string;
  tagline: string;
  nav: { finder: string; range: string; costs: string; after: string; service: string; visit: string; faq: string };
  open: string;
  closed: string;
  opensAt: string;
  closesAt: string;
  call: string;
  whatsapp: string;
  directions: string;
  ask: string;
  bookRide: string;
  askPrice: string;
  strip: { v: string; l: string }[];
  closing: string;
  locale: string;
  uses: Record<Use, string>;
  finder: {
    title: string;
    intro: string;
    bodyQ: string;
    body: { scooter: string; bike: string; any: string };
    powerQ: string;
    power: { petrol: string; electric: string; any: string };
    results: string;
    empty: string;
    from: string;
    testRide: string;
  };
  range: {
    title: string;
    intro: string;
    segments: { moped: string; scooter: string; commuter: string; sport: string; electric: string };
    model: string;
    engine: string;
    economy: string;
    price: string;
    note: string;
    premium: string;
  };
  costs: {
    title: string;
    intro: string;
    run: string;
    km: string;
    petrolPrice: string;
    power: string;
    petrolBike: string;
    perMonth: string;
    petrolMonth: string;
    evMonth: string;
    saving: string;
    runNote: string;
    emi: string;
    model: string;
    price: string;
    down: string;
    months: string;
    rate: string;
    loan: string;
    monthly: string;
    interest: string;
    emiNote: string;
  };
  after: { title: string; intro: string; steps: Step[] };
  service: { title: string; body: string; book: string; roadside: string; roadsideBody: string };
  visit: { title: string; address: string; hours: string; monSat: string; sun: string; areas: string; areasBody: string; photo: string };
  faq: { title: string; items: QA[] };
  footer: { trademark: string; preview: string };
  wa: { hello: string; model: string; price: string; service: string };
}

export const copy: Record<Lang, Copy> = {
  en: {
    title: 'TVS Showroom in Anekal | Sri Venkateshwara Motors',
    description: 'TVS showroom on Anekal–Hosur Road, Anekal. Jupiter, XL100, Raider, Apache, iQube and more. Test rides, EMI, exchange and service. Call 082173 06680.',
    tagline: 'TVS showroom and service on Anekal–Hosur Road',
    nav: { finder: 'Find your TVS', range: 'The range', costs: 'Costs and EMI', after: 'After you choose', service: 'Service', visit: 'Visit', faq: 'Questions' },
    open: 'Open now',
    closed: 'Closed now',
    opensAt: 'opens',
    closesAt: 'closes',
    call: 'Call',
    whatsapp: 'WhatsApp',
    directions: 'Directions',
    ask: 'What will you ride it for?',
    bookRide: 'Book a test ride',
    askPrice: 'Ask today’s price',
    strip: [
      { v: '90 lakh+*', l: 'TVS Jupiters sold across India since launch' },
      { v: '70 km/l*', l: 'mileage of the TVS Sport, for long daily rides' },
      { v: '5 years*', l: 'standard warranty' },
      { v: '95%', l: 'of the on-road price can be financed, subject to approval' }
    ],
    closing: 'Talk to us',
    locale: 'Anekal, Karnataka',
    uses: { commute: 'Daily work trip', load: 'Load, farm and shop', college: 'College and weekends', family: 'Family and errands', delivery: 'Deliveries all day' },
    finder: {
      title: 'Find your TVS',
      intro: 'Three taps. We match the way you ride with the TVS models that suit it.',
      bodyQ: 'Scooter or motorcycle?',
      body: { scooter: 'Scooter', bike: 'Motorcycle', any: 'Either' },
      powerQ: 'Petrol or electric?',
      power: { petrol: 'Petrol', electric: 'Electric', any: 'Not sure' },
      results: 'Good fits for you',
      empty: 'Choose what you will ride it for, and your matches appear here.',
      from: 'from (ex-showroom)',
      testRide: 'Book a test ride'
    },
    range: {
      title: 'The TVS line-up',
      intro: 'Engine, mileage and starting price for the models we offer. Some models are to order, so ask us what is in stock.',
      segments: { moped: 'Moped', scooter: 'Scooters', commuter: 'Commuter motorcycles', sport: 'Sport and classic', electric: 'Electric' },
      model: 'Model',
      engine: 'Engine / battery',
      economy: 'Claimed mileage / range',
      price: 'From (ex-showroom)',
      note: 'Prices are indicative ex-showroom figures from November 2026 and change often. On-road price adds registration, road tax and insurance. Mileage and range are the figures TVS claims. Ask us for today’s full breakup.',
      premium: 'Also available to order: Apache RTR 310, Apache RR 310, Apache RTX 300, Ntorq 150 and TVS X.'
    },
    costs: {
      title: 'What it really costs',
      intro: 'Two quick calculators. Change any number to match your own.',
      run: 'Petrol or electric: running cost',
      km: 'Kilometres a day',
      petrolPrice: 'Petrol, ₹ a litre',
      power: 'Electricity, ₹ a unit',
      petrolBike: 'Petrol model',
      perMonth: 'a month',
      petrolMonth: 'Petrol',
      evMonth: 'iQube electric',
      saving: 'Difference',
      runNote: 'Assumes 26 riding days a month, the listed mileage, and about 3 units of electricity per 100 km for the iQube. Real figures depend on traffic, load and riding.',
      emi: 'Your monthly EMI',
      model: 'Model',
      price: 'On-road price, ₹',
      down: 'Down payment, ₹',
      months: 'Months',
      rate: 'Interest, % a year',
      loan: 'Loan amount',
      monthly: 'EMI a month',
      interest: 'Total interest',
      emiNote: 'An example only. The on-road price is estimated at about 15% above ex-showroom. Your lender sets the final rate, fees and eligibility. TVS Credit finances up to 95% of the on-road price for 12 to 60 months, subject to approval.'
    },
    after: {
      title: 'After you choose',
      intro: 'Every step from test ride to number plate, and what to bring. Ask your sales executive for the date of each step.',
      steps: [
        { title: 'Test ride', body: 'Ask us for a test ride time. Bring your driving licence.' },
        { title: 'Price and finance', body: 'Get the on-road breakup: ex-showroom price, registration and road tax, insurance, and any accessories you choose. Ask about EMI and exchange for your old vehicle.' },
        { title: 'Booking and papers', body: 'Bring Aadhaar, PAN and two photos. For a loan, the lender may ask for bank details and address proof.' },
        { title: 'Delivery day', body: 'Your vehicle is handed over with its keys, service book and invoice. Ask us about the day and time that suit you, and bring the family for the vehicle pooja.' },
        { title: 'Registration and number plate', body: 'We usually handle the RTO registration and the high-security number plate, and tell you when each is ready. Your RC follows.' },
        { title: 'Free services', body: 'Keep your service book, which has the free service terms. Book each service on WhatsApp and ask us what it covers.' }
      ]
    },
    service: {
      title: 'Service and repairs',
      body: 'Book a service on WhatsApp. Tell us your model and registration number, and we will confirm a time and an estimate.',
      book: 'Book a service',
      roadside: 'TVS roadside assistance',
      roadsideBody: 'Broken down on the road? TVS runs a roadside helpline.'
    },
    visit: {
      title: 'Visit the showroom',
      address: 'Address',
      hours: 'Hours',
      monSat: 'Monday to Saturday',
      sun: 'Sunday',
      areas: 'We serve riders from',
      areasBody: 'We are on the Anekal–Hosur Road, an easy ride from these places:',
      photo: 'Sri Venkateshwara Motors showroom on Anekal–Hosur Road, Anekal'
    },
    faq: {
      title: 'Questions riders ask',
      items: [
        { q: 'Where is the TVS showroom in Anekal?', a: 'Sri Venkateshwara Motors is on Anekal–Hosur Road, Weaver Colony, Anekal, Karnataka 562106. Call 082173 06680 or use the Directions button.' },
        { q: 'What are the showroom hours?', a: 'Monday to Saturday 9:00–19:00, Sunday 9:00–17:00. Call ahead on festival days.' },
        { q: 'Which TVS models can I buy here?', a: 'Most of the TVS range, including the XL100 moped, Jupiter, Ntorq and Zest scooters, Sport, Radeon and Raider commuters, the Apache range and Ronin, and the iQube and Orbiter electric scooters. Ask on WhatsApp what’s in stock and which are to order.' },
        { q: 'Do you sell electric scooters?', a: 'Yes, the TVS iQube and Orbiter. At present, electric two-wheelers are exempt from road tax in Karnataka, which lowers the on-road price. We confirm this at booking.' },
        { q: 'Can I take a test ride?', a: 'Yes. Book a time on WhatsApp and bring your driving licence.' },
        { q: 'What is included in the on-road price?', a: 'The ex-showroom price, RTO registration and road tax, and insurance. Accessories and extended warranty are optional. Ask us for the full breakup for your model.' },
        { q: 'Can I buy on EMI with a low down payment?', a: 'Yes. TVS Credit finances up to 95% of the on-road price for 12 to 60 months, subject to approval. Use the EMI calculator on this page for an estimate.' },
        { q: 'What documents do I need to buy a two-wheeler?', a: 'Aadhaar, PAN and two passport photos. For a loan, the lender may also ask for bank details and address proof.' },
        { q: 'Can I exchange my old two-wheeler?', a: 'Yes. Bring the vehicle and its RC. We inspect it and give you an exchange value against your new TVS.' },
        { q: 'Do you service TVS vehicles?', a: 'Yes. Book a service on WhatsApp. For a breakdown on the road, call TVS roadside assistance on 1800 258 7111.' },
        { q: 'I live on the Tamil Nadu side, near Hosur. Can I buy here?', a: 'You can. Registering in Karnataka usually needs a Karnataka address proof. Call us before you visit and we will check what applies to you.' },
        { q: 'Can I speak to you in Kannada or Tamil?', a: 'Yes. Call or WhatsApp us in Kannada, Tamil or English.' }
      ]
    },
    footer: {
      trademark: 'TVS, the TVS logo and model names are trademarks of TVS Motor Company Ltd. Product images belong to TVS Motor Company.',
      preview: 'Design preview. Prices, offers and hours to be confirmed by the showroom.'
    },
    wa: {
      hello: 'Hello Sri Venkateshwara Motors, I have a question about a TVS.',
      model: 'Hello, I am interested in the TVS {model}. Can I book a test ride?',
      price: 'Hello, please send me today’s on-road price for the TVS {model}.',
      service: 'Hello, I want to book a service. Model: , Registration number: '
    }
  },
  kn: {
    title: 'ಆನೇಕಲ್ ಟಿವಿಎಸ್ ಶೋರೂಂ | ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್',
    description: 'ಆನೇಕಲ್–ಹೊಸೂರು ರಸ್ತೆಯ ಟಿವಿಎಸ್ ಶೋರೂಂ. ಜುಪಿಟರ್, XL100, ರೈಡರ್, ಅಪಾಚೆ, iQube. ಟೆಸ್ಟ್ ರೈಡ್, EMI, ಎಕ್ಸ್‌ಚೇಂಜ್, ಸರ್ವಿಸ್. ಕರೆ: 082173 06680.',
    tagline: 'ಆನೇಕಲ್–ಹೊಸೂರು ರಸ್ತೆಯ ಟಿವಿಎಸ್ ಶೋರೂಂ ಮತ್ತು ಸರ್ವಿಸ್',
    nav: { finder: 'ನಿಮ್ಮ ಟಿವಿಎಸ್', range: 'ನಮ್ಮ ಮಾಡೆಲ್‌ಗಳು', costs: 'ಖರ್ಚು, EMI', after: 'ಆಯ್ಕೆ ಮಾಡಿದ ನಂತರ', service: 'ಸರ್ವಿಸ್', visit: 'ವಿಳಾಸ', faq: 'ಪ್ರಶ್ನೆಗಳು' },
    open: 'ಈಗ ತೆರೆದಿದೆ',
    closed: 'ಈಗ ಮುಚ್ಚಿದೆ',
    opensAt: 'ತೆರೆಯುವ ಸಮಯ',
    closesAt: 'ಮುಚ್ಚುವ ಸಮಯ',
    call: 'ಕರೆ ಮಾಡಿ',
    whatsapp: 'ವಾಟ್ಸಾಪ್',
    directions: 'ದಾರಿ',
    ask: 'ಯಾವುದಕ್ಕೆ ಓಡಿಸುತ್ತೀರಿ?',
    bookRide: 'ಟೆಸ್ಟ್ ರೈಡ್ ಬುಕ್ ಮಾಡಿ',
    askPrice: 'ಇವತ್ತಿನ ಬೆಲೆ ಕೇಳಿ',
    strip: [
      { v: '90 ಲಕ್ಷ+*', l: 'ಲಾಂಚ್ ಆದಾಗಿನಿಂದ ಭಾರತದಾದ್ಯಂತ ಮಾರಾಟವಾದ TVS Jupiter' },
      { v: '70 km/l*', l: 'TVS Sport ಮೈಲೇಜ್, ದಿನಾ ದೂರ ಓಡಿಸುವವರಿಗೆ' },
      { v: '5 ವರ್ಷ*', l: 'ಸ್ಟ್ಯಾಂಡರ್ಡ್ ವಾರಂಟಿ' },
      { v: '95%', l: 'ವರೆಗೆ ಆನ್-ರೋಡ್ ಬೆಲೆಗೆ ಫೈನಾನ್ಸ್, ಅಪ್ರೂವಲ್ ಸಿಕ್ಕಿದರೆ' }
    ],
    closing: 'ನಮ್ಮ ಜೊತೆ ಮಾತಾಡಿ',
    locale: 'ಆನೇಕಲ್, ಕರ್ನಾಟಕ',
    uses: { commute: 'ದಿನದ ಕೆಲಸಕ್ಕೆ', load: 'ಹೊಲ, ಅಂಗಡಿ, ಸಾಮಾನು', college: 'ಕಾಲೇಜು, ವೀಕೆಂಡ್', family: 'ಕುಟುಂಬ, ಸಣ್ಣಪುಟ್ಟ ಕೆಲಸಗಳ ಓಡಾಟ', delivery: 'ದಿನವಿಡೀ ಡೆಲಿವರಿ' },
    finder: {
      title: 'ನಿಮ್ಮ ಟಿವಿಎಸ್ ಹುಡುಕಿ',
      intro: 'ಮೂರು ಟ್ಯಾಪ್ ಸಾಕು. ನೀವು ಓಡಿಸುವ ರೀತಿಗೆ ತಕ್ಕ ಟಿವಿಎಸ್ ಮಾಡೆಲ್‌ಗಳನ್ನು ತೋರಿಸುತ್ತೇವೆ.',
      bodyQ: 'ಸ್ಕೂಟರ್ ಬೇಕೇ, ಬೈಕ್ ಬೇಕೇ?',
      body: { scooter: 'ಸ್ಕೂಟರ್', bike: 'ಬೈಕ್', any: 'ಯಾವುದಾದರೂ' },
      powerQ: 'ಪೆಟ್ರೋಲ್ ಅಥವಾ ಎಲೆಕ್ಟ್ರಿಕ್?',
      power: { petrol: 'ಪೆಟ್ರೋಲ್', electric: 'ಎಲೆಕ್ಟ್ರಿಕ್', any: 'ಇನ್ನೂ ಗೊತ್ತಿಲ್ಲ' },
      results: 'ನಿಮಗೆ ಸರಿಹೊಂದುವವು',
      empty: 'ಯಾವುದಕ್ಕೆ ಓಡಿಸುತ್ತೀರಿ ಅಂತ ಆರಿಸಿ, ನಿಮಗೆ ಸರಿಹೊಂದುವ ಮಾಡೆಲ್‌ಗಳು ಇಲ್ಲಿ ಕಾಣುತ್ತವೆ.',
      from: 'ಎಕ್ಸ್-ಶೋರೂಂ ಬೆಲೆ ಶುರು',
      testRide: 'ಟೆಸ್ಟ್ ರೈಡ್ ಬುಕ್ ಮಾಡಿ'
    },
    range: {
      title: 'ಟಿವಿಎಸ್ ಮಾಡೆಲ್‌ಗಳು',
      intro: 'ಎಂಜಿನ್, ಮೈಲೇಜ್, ಶುರುವಿನ ಬೆಲೆ ಜೊತೆ ನಮ್ಮ ಮಾಡೆಲ್‌ಗಳು. ಕೆಲವು ಆರ್ಡರ್ ಮೇಲೆ ಸಿಗುವವು, ಸ್ಟಾಕ್‌ನಲ್ಲಿ ಏನಿದೆ ಅಂತ ಕೇಳಿ.',
      segments: { moped: 'ಮೊಪೆಡ್', scooter: 'ಸ್ಕೂಟರ್‌ಗಳು', commuter: 'ಕಮ್ಯೂಟರ್ ಬೈಕ್‌ಗಳು', sport: 'ಸ್ಪೋರ್ಟ್, ಕ್ಲಾಸಿಕ್', electric: 'ಎಲೆಕ್ಟ್ರಿಕ್' },
      model: 'ಮಾಡೆಲ್',
      engine: 'ಎಂಜಿನ್ / ಬ್ಯಾಟರಿ',
      economy: 'ಕಂಪನಿ ಹೇಳುವ ಮೈಲೇಜ್ / ರೇಂಜ್',
      price: 'ಶುರುವಿನ ಬೆಲೆ (ಎಕ್ಸ್-ಶೋರೂಂ)',
      note: 'ಬೆಲೆಗಳು ನವೆಂಬರ್ 2026ರ ಅಂದಾಜು ಎಕ್ಸ್-ಶೋರೂಂ ಬೆಲೆಗಳು, ಆಗಾಗ ಬದಲಾಗುತ್ತವೆ. ಆನ್-ರೋಡ್ ಬೆಲೆಯಲ್ಲಿ ರಿಜಿಸ್ಟ್ರೇಶನ್, ರೋಡ್ ಟ್ಯಾಕ್ಸ್, ಇನ್ಶೂರೆನ್ಸ್ ಸೇರುತ್ತದೆ. ಮೈಲೇಜ್, ರೇಂಜ್ TVS ಹೇಳುವ ಅಂಕಿಗಳು. ಇವತ್ತಿನ ಪೂರ್ತಿ ಲೆಕ್ಕ ಕೇಳಿ.',
      premium: 'ಆರ್ಡರ್ ಮೇಲೆ ಸಿಗುವವು: Apache RTR 310, Apache RR 310, Apache RTX 300, Ntorq 150, TVS X.'
    },
    costs: {
      title: 'ನಿಜವಾದ ಖರ್ಚು ಎಷ್ಟು?',
      intro: 'ಎರಡು ಸುಲಭ ಲೆಕ್ಕಗಳು. ನಿಮ್ಮ ಅಂಕಿಗಳನ್ನು ಬದಲಾಯಿಸಿ ನೋಡಿ.',
      run: 'ಪೆಟ್ರೋಲ್ ಅಥವಾ ಎಲೆಕ್ಟ್ರಿಕ್: ಓಡಿಸುವ ಖರ್ಚು',
      km: 'ದಿನಕ್ಕೆ ಎಷ್ಟು km',
      petrolPrice: 'ಪೆಟ್ರೋಲ್, ಲೀಟರ್‌ಗೆ ₹',
      power: 'ಕರೆಂಟ್, ಯೂನಿಟ್‌ಗೆ ₹',
      petrolBike: 'ಪೆಟ್ರೋಲ್ ಮಾಡೆಲ್',
      perMonth: 'ತಿಂಗಳಿಗೆ',
      petrolMonth: 'ಪೆಟ್ರೋಲ್',
      evMonth: 'iQube ಎಲೆಕ್ಟ್ರಿಕ್',
      saving: 'ವ್ಯತ್ಯಾಸ',
      runNote: 'ತಿಂಗಳಿಗೆ 26 ದಿನ ಓಡಿಸುತ್ತೀರಿ, ಲಿಸ್ಟ್‌ನಲ್ಲಿರುವ ಮೈಲೇಜ್, iQubeಗೆ 100 kmಗೆ ಸುಮಾರು 3 ಯೂನಿಟ್ ಅಂತ ಲೆಕ್ಕ ಹಾಕಿದ್ದೇವೆ. ನಿಜವಾದ ಖರ್ಚು ಟ್ರಾಫಿಕ್, ಲೋಡ್, ನೀವು ಓಡಿಸುವ ರೀತಿ ಮೇಲೆ ಬದಲಾಗುತ್ತದೆ.',
      emi: 'ನಿಮ್ಮ ತಿಂಗಳ EMI',
      model: 'ಮಾಡೆಲ್',
      price: 'ಆನ್-ರೋಡ್ ಬೆಲೆ, ₹',
      down: 'ಡೌನ್ ಪೇಮೆಂಟ್, ₹',
      months: 'ತಿಂಗಳುಗಳು',
      rate: 'ಬಡ್ಡಿ, ವರ್ಷಕ್ಕೆ %',
      loan: 'ಸಾಲದ ಮೊತ್ತ',
      monthly: 'ತಿಂಗಳ EMI',
      interest: 'ಒಟ್ಟು ಬಡ್ಡಿ',
      emiNote: 'ಇದು ಉದಾಹರಣೆ ಮಾತ್ರ. ಆನ್-ರೋಡ್ ಬೆಲೆ ಎಕ್ಸ್-ಶೋರೂಂ ಬೆಲೆಗಿಂತ ಸುಮಾರು 15% ಹೆಚ್ಚು ಅಂತ ಲೆಕ್ಕ ಹಾಕಿದ್ದೇವೆ. ಕೊನೆಯ ಬಡ್ಡಿ, ಚಾರ್ಜ್, ಅರ್ಹತೆ ಸಾಲ ಕೊಡುವವರೇ ನಿರ್ಧರಿಸುತ್ತಾರೆ. TVS Credit ಆನ್-ರೋಡ್ ಬೆಲೆಯ 95% ವರೆಗೆ, 12 ರಿಂದ 60 ತಿಂಗಳಿಗೆ ಸಾಲ ಕೊಡುತ್ತದೆ, ಅಪ್ರೂವಲ್ ಸಿಕ್ಕಿದರೆ.'
    },
    after: {
      title: 'ಆಯ್ಕೆ ಮಾಡಿದ ನಂತರ',
      intro: 'ಟೆಸ್ಟ್ ರೈಡ್‌ನಿಂದ ನಂಬರ್ ಪ್ಲೇಟ್‌ವರೆಗೆ ಪ್ರತಿ ಹಂತ, ಏನೇನು ತರಬೇಕು ಅಂತಲೂ ಇಲ್ಲಿದೆ. ಪ್ರತಿ ಹಂತಕ್ಕೆ ಯಾವ ದಿನ ಅಂತ ನಿಮ್ಮ ಸೇಲ್ಸ್ ಎಕ್ಸಿಕ್ಯೂಟಿವ್ ಬಳಿ ಕೇಳಿ.',
      steps: [
        { title: 'ಟೆಸ್ಟ್ ರೈಡ್', body: 'ಟೆಸ್ಟ್ ರೈಡ್‌ಗೆ ಯಾವ ಟೈಮ್ ಸರಿ ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ. ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್ ತನ್ನಿ.' },
        { title: 'ಬೆಲೆ ಮತ್ತು ಫೈನಾನ್ಸ್', body: 'ಆನ್-ರೋಡ್ ಬೆಲೆಯ ಪೂರ್ತಿ ಲೆಕ್ಕ ಕೇಳಿ: ಎಕ್ಸ್-ಶೋರೂಂ ಬೆಲೆ, ರಿಜಿಸ್ಟ್ರೇಶನ್ ಮತ್ತು ರೋಡ್ ಟ್ಯಾಕ್ಸ್, ಇನ್ಶೂರೆನ್ಸ್, ನೀವು ಆರಿಸುವ ಆಕ್ಸೆಸರೀಸ್. EMI ಮತ್ತು ಹಳೆಯ ಗಾಡಿ ಎಕ್ಸ್‌ಚೇಂಜ್ ಬಗ್ಗೆಯೂ ಕೇಳಿ.' },
        { title: 'ಬುಕಿಂಗ್ ಮತ್ತು ದಾಖಲೆಗಳು', body: 'ಆಧಾರ್, ಪ್ಯಾನ್, ಎರಡು ಫೋಟೋ ತನ್ನಿ. ಲೋನ್ ಬೇಕಿದ್ದರೆ ಬ್ಯಾಂಕ್ ಡೀಟೇಲ್ಸ್, ಅಡ್ರೆಸ್ ಪ್ರೂಫ್ ಕೂಡ ಕೇಳಬಹುದು.' },
        { title: 'ಡೆಲಿವರಿ ದಿನ', body: 'ಗಾಡಿಯನ್ನು ಕೀ, ಸರ್ವಿಸ್ ಬುಕ್, ಇನ್‌ವಾಯ್ಸ್ ಜೊತೆ ಕೊಡುತ್ತೇವೆ. ನಿಮಗೆ ಯಾವ ದಿನ, ಯಾವ ಸಮಯ ಸರಿ ಅಂತ ಕೇಳಿ, ವಾಹನ ಪೂಜೆಗೆ ಮನೆಯವರ ಜೊತೆ ಬನ್ನಿ.' },
        { title: 'ರಿಜಿಸ್ಟ್ರೇಶನ್ ಮತ್ತು ನಂಬರ್ ಪ್ಲೇಟ್', body: 'ರಿಜಿಸ್ಟ್ರೇಶನ್ ಮತ್ತು ಹೈ-ಸೆಕ್ಯುರಿಟಿ ನಂಬರ್ ಪ್ಲೇಟ್ ಸಾಮಾನ್ಯವಾಗಿ ನಾವೇ ನೋಡಿಕೊಳ್ಳುತ್ತೇವೆ, ಯಾವಾಗ ರೆಡಿ ಅಂತ ಹೇಳುತ್ತೇವೆ. RC ಆಮೇಲೆ ಬರುತ್ತದೆ.' },
        { title: 'ಫ್ರೀ ಸರ್ವಿಸ್', body: 'ಸರ್ವಿಸ್ ಬುಕ್ ಜೋಪಾನವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಿ, ಫ್ರೀ ಸರ್ವಿಸ್ ನಿಯಮ ಅದರಲ್ಲಿದೆ. ಪ್ರತಿ ಸರ್ವಿಸ್ ಅನ್ನು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ, ಅದರಲ್ಲಿ ಏನೇನು ಸೇರಿದೆ ಅಂತ ಕೇಳಿ.' }
      ]
    },
    service: {
      title: 'ಸರ್ವಿಸ್ ಮತ್ತು ರಿಪೇರಿ',
      body: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸರ್ವಿಸ್ ಬುಕ್ ಮಾಡಿ. ಮಾಡೆಲ್, ಗಾಡಿ ನಂಬರ್ ಹೇಳಿ. ಟೈಮ್ ಮತ್ತು ಸುಮಾರು ಖರ್ಚು ಕನ್ಫರ್ಮ್ ಮಾಡುತ್ತೇವೆ.',
      book: 'ಸರ್ವಿಸ್ ಬುಕ್ ಮಾಡಿ',
      roadside: 'ಟಿವಿಎಸ್ ರೋಡ್‌ಸೈಡ್ ಅಸಿಸ್ಟೆನ್ಸ್',
      roadsideBody: 'ದಾರಿಯಲ್ಲಿ ಗಾಡಿ ಕೆಟ್ಟು ನಿಂತಿದೆಯಾ? ಟಿವಿಎಸ್ ರೋಡ್‌ಸೈಡ್ ಹೆಲ್ಪ್‌ಲೈನ್ ನಡೆಸುತ್ತದೆ.'
    },
    visit: {
      title: 'ಶೋರೂಂ‌ಗೆ ಬನ್ನಿ',
      address: 'ವಿಳಾಸ',
      hours: 'ಸಮಯ',
      monSat: 'ಸೋಮವಾರದಿಂದ ಶನಿವಾರ',
      sun: 'ಭಾನುವಾರ',
      areas: 'ಈ ಊರುಗಳ ಸವಾರರಿಗೆ ಸೇವೆ ಕೊಡುತ್ತೇವೆ',
      areasBody: 'ಆನೇಕಲ್–ಹೊಸೂರು ರಸ್ತೆಯಲ್ಲಿದ್ದೇವೆ, ಈ ಊರುಗಳಿಂದ ಸುಲಭವಾಗಿ ಬರಬಹುದು:',
      photo: 'ಆನೇಕಲ್–ಹೊಸೂರು ರಸ್ತೆಯ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್ ಶೋರೂಂ'
    },
    faq: {
      title: 'ಗ್ರಾಹಕರು ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು',
      items: [
        { q: 'ಆನೇಕಲ್‌ನಲ್ಲಿ ಟಿವಿಎಸ್ ಶೋರೂಂ ಎಲ್ಲಿದೆ?', a: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್, ಆನೇಕಲ್–ಹೊಸೂರು ರಸ್ತೆ, ವೀವರ್ ಕಾಲೋನಿ, ಆನೇಕಲ್, ಕರ್ನಾಟಕ 562106. ಕರೆ: 082173 06680, ಅಥವಾ ದಾರಿ ಬಟನ್ ಒತ್ತಿ.' },
        { q: 'ಶೋರೂಂ ಸಮಯ ಏನು?', a: 'ಸೋಮವಾರದಿಂದ ಶನಿವಾರ 9:00–19:00, ಭಾನುವಾರ 9:00–17:00. ಹಬ್ಬದ ದಿನಗಳಲ್ಲಿ ಮೊದಲೇ ಕರೆ ಮಾಡಿ.' },
        { q: 'ಇಲ್ಲಿ ಯಾವ ಟಿವಿಎಸ್ ಮಾಡೆಲ್‌ಗಳು ಸಿಗುತ್ತವೆ?', a: 'ಟಿವಿಎಸ್ ಮಾಡೆಲ್‌ಗಳಲ್ಲಿ ಹೆಚ್ಚಿನವು: XL100 ಮೊಪೆಡ್; Jupiter, Ntorq, Zest ಸ್ಕೂಟರ್‌ಗಳು; Sport, Radeon, Raider ಬೈಕ್‌ಗಳು; Apache ಸರಣಿ, Ronin; iQube, Orbiter ಎಲೆಕ್ಟ್ರಿಕ್ ಸ್ಕೂಟರ್‌ಗಳು. ಸ್ಟಾಕ್‌ನಲ್ಲಿ ಏನಿದೆ, ಯಾವುದು ಆರ್ಡರ್ ಮೇಲೆ ಸಿಗುತ್ತದೆ ಅಂತ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ.' },
        { q: 'ಎಲೆಕ್ಟ್ರಿಕ್ ಸ್ಕೂಟರ್ ಸಿಗುತ್ತದೆಯೇ?', a: 'ಹೌದು, ಟಿವಿಎಸ್ iQube ಮತ್ತು Orbiter. ಸದ್ಯಕ್ಕೆ ಕರ್ನಾಟಕದಲ್ಲಿ ಎಲೆಕ್ಟ್ರಿಕ್ ಟೂ-ವೀಲರ್‌ಗೆ ರೋಡ್ ಟ್ಯಾಕ್ಸ್ ಇಲ್ಲ, ಹಾಗಾಗಿ ಆನ್-ರೋಡ್ ಬೆಲೆ ಕಡಿಮೆ ಆಗುತ್ತದೆ. ಬುಕಿಂಗ್ ಟೈಮ್‌ನಲ್ಲಿ ಕನ್ಫರ್ಮ್ ಮಾಡುತ್ತೇವೆ.' },
        { q: 'ಟೆಸ್ಟ್ ರೈಡ್ ಮಾಡಬಹುದೇ?', a: 'ಹೌದು. ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಮಯ ಬುಕ್ ಮಾಡಿ, ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್ ತನ್ನಿ.' },
        { q: 'ಆನ್-ರೋಡ್ ಬೆಲೆಯಲ್ಲಿ ಏನೇನು ಸೇರಿದೆ?', a: 'ಎಕ್ಸ್-ಶೋರೂಂ ಬೆಲೆ, RTO ರಿಜಿಸ್ಟ್ರೇಶನ್ ಮತ್ತು ರೋಡ್ ಟ್ಯಾಕ್ಸ್, ಇನ್ಶೂರೆನ್ಸ್. ಆಕ್ಸೆಸರೀಸ್, ಎಕ್ಸ್‌ಟೆಂಡೆಡ್ ವಾರಂಟಿ ಬೇಕಿದ್ದರೆ ಮಾತ್ರ. ನಿಮ್ಮ ಮಾಡೆಲ್‌ನ ಪೂರ್ತಿ ಲೆಕ್ಕ ಕೇಳಿ.' },
        { q: 'ಕಡಿಮೆ ಡೌನ್ ಪೇಮೆಂಟ್ ಕೊಟ್ಟು EMIಯಲ್ಲಿ ತಗೊಳ್ಳಬಹುದಾ?', a: 'ಹೌದು. TVS Credit ಆನ್-ರೋಡ್ ಬೆಲೆಯ 95% ವರೆಗೆ, 12 ರಿಂದ 60 ತಿಂಗಳಿಗೆ ಸಾಲ ಕೊಡುತ್ತದೆ, ಅಪ್ರೂವಲ್ ಸಿಕ್ಕಿದರೆ. ಈ ಪೇಜ್‌ನ EMI ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ನಲ್ಲಿ ಅಂದಾಜು ನೋಡಿ.' },
        { q: 'ಗಾಡಿ ತಗೊಳ್ಳಲು ಯಾವ ದಾಖಲೆಗಳು ಬೇಕು?', a: 'ಆಧಾರ್, ಪ್ಯಾನ್, ಎರಡು ಪಾಸ್‌ಪೋರ್ಟ್ ಫೋಟೋ. ಲೋನ್ ಬೇಕಿದ್ದರೆ ಬ್ಯಾಂಕ್ ಡೀಟೇಲ್ಸ್, ಅಡ್ರೆಸ್ ಪ್ರೂಫ್ ಕೂಡ ಕೇಳಬಹುದು.' },
        { q: 'ಹಳೆಯ ಗಾಡಿ ಎಕ್ಸ್‌ಚೇಂಜ್ ಮಾಡಬಹುದಾ?', a: 'ಹೌದು. ಗಾಡಿ ಮತ್ತು ಅದರ RC ತನ್ನಿ. ನಾವು ಚೆಕ್ ಮಾಡಿ, ಹೊಸ ಟಿವಿಎಸ್‌ಗೆ ಎಕ್ಸ್‌ಚೇಂಜ್‌ನಲ್ಲಿ ಎಷ್ಟು ಸಿಗುತ್ತದೆ ಅಂತ ಹೇಳುತ್ತೇವೆ.' },
        { q: 'ಟಿವಿಎಸ್ ಗಾಡಿಗಳ ಸರ್ವಿಸ್ ಮಾಡುತ್ತೀರಾ?', a: 'ಹೌದು. ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸರ್ವಿಸ್ ಬುಕ್ ಮಾಡಿ. ದಾರಿಯಲ್ಲಿ ಗಾಡಿ ಕೆಟ್ಟು ನಿಂತರೆ ಟಿವಿಎಸ್ ರೋಡ್‌ಸೈಡ್ ಅಸಿಸ್ಟೆನ್ಸ್‌ಗೆ ಕರೆ ಮಾಡಿ: 1800 258 7111.' },
        { q: 'ನಾನು ತಮಿಳುನಾಡು ಕಡೆ, ಹೊಸೂರು ಹತ್ತಿರ ಇದ್ದೇನೆ. ಇಲ್ಲಿ ತಗೊಳ್ಳಬಹುದಾ?', a: 'ತಗೊಳ್ಳಬಹುದು. ಕರ್ನಾಟಕದಲ್ಲಿ ರಿಜಿಸ್ಟರ್ ಮಾಡಲು ಸಾಮಾನ್ಯವಾಗಿ ಕರ್ನಾಟಕದ ಅಡ್ರೆಸ್ ಪ್ರೂಫ್ ಬೇಕಾಗುತ್ತದೆ. ಬರುವ ಮೊದಲು ಒಂದು ಕರೆ ಮಾಡಿ, ನಿಮಗೆ ಏನು ಅನ್ವಯಿಸುತ್ತದೆ ಅಂತ ಚೆಕ್ ಮಾಡಿ ಹೇಳುತ್ತೇವೆ.' },
        { q: 'ಕನ್ನಡ ಅಥವಾ ತಮಿಳಿನಲ್ಲಿ ಮಾತನಾಡಬಹುದೇ?', a: 'ಹೌದು. ಕನ್ನಡ, ತಮಿಳು ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ.' }
      ]
    },
    footer: {
      trademark: 'TVS, TVS ಲೋಗೋ ಮತ್ತು ಮಾಡೆಲ್ ಹೆಸರುಗಳು TVS Motor Company Ltd.ನ ಟ್ರೇಡ್‌ಮಾರ್ಕ್‌ಗಳು. ಉತ್ಪನ್ನ ಚಿತ್ರಗಳು TVS Motor Companyಗೆ ಸೇರಿವೆ.',
      preview: 'ಇದು ಡಿಸೈನ್ ಪ್ರಿವ್ಯೂ ಮಾತ್ರ. ಬೆಲೆ, ಆಫರ್, ಸಮಯವನ್ನು ಶೋರೂಂ ಕನ್ಫರ್ಮ್ ಮಾಡಬೇಕು.'
    },
    wa: {
      hello: 'ನಮಸ್ಕಾರ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್, ಟಿವಿಎಸ್ ಬಗ್ಗೆ ಒಂದು ಪ್ರಶ್ನೆ ಇದೆ.',
      model: 'ನಮಸ್ಕಾರ, ನನಗೆ TVS {model} ಬಗ್ಗೆ ಆಸಕ್ತಿ ಇದೆ. ಟೆಸ್ಟ್ ರೈಡ್ ಬುಕ್ ಮಾಡಬಹುದೇ?',
      price: 'ನಮಸ್ಕಾರ, TVS {model}ನ ಇವತ್ತಿನ ಆನ್-ರೋಡ್ ಬೆಲೆ ಕಳಿಸಿ.',
      service: 'ನಮಸ್ಕಾರ, ಸರ್ವಿಸ್ ಬುಕ್ ಮಾಡಬೇಕು. ಮಾಡೆಲ್: , ಗಾಡಿ ನಂಬರ್: '
    }
  },
  ta: {
    title: 'ஆனேக்கல் டிவிஎஸ் ஷோரூம் | ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ்',
    description: 'ஆனேக்கல்–ஓசூர் சாலையில் டிவிஎஸ் ஷோரூம். ஜூபிடர், XL100, ரைடர், அப்பாச்சி, iQube. டெஸ்ட் ரைடு, EMI, எக்ஸ்சேஞ்ச், சர்வீஸ். போன்: 082173 06680.',
    tagline: 'ஆனேக்கல்–ஓசூர் சாலையில் டிவிஎஸ் ஷோரூம் மற்றும் சர்வீஸ்',
    nav: { finder: 'உங்கள் டிவிஎஸ்', range: 'எங்க மாடல்கள்', costs: 'செலவு, EMI', after: 'தேர்ந்தெடுத்த பின்', service: 'சர்வீஸ்', visit: 'முகவரி', faq: 'கேள்விகள்' },
    open: 'இப்போ ஓபன்',
    closed: 'இப்போ க்ளோஸ்',
    opensAt: 'ஓபன்',
    closesAt: 'க்ளோஸ்',
    call: 'போன் பண்ணுங்க',
    whatsapp: 'வாட்ஸ்அப்',
    directions: 'வழி காட்டுங்க',
    ask: 'எதுக்கு ஓட்டப் போறீங்க?',
    bookRide: 'டெஸ்ட் ரைடு புக் பண்ணுங்க',
    askPrice: 'இன்னைக்கு விலை கேளுங்க',
    strip: [
      { v: '90 லட்சம்+*', l: 'லாஞ்ச் ஆனதுல இருந்து இந்தியா முழுக்க விற்ற TVS Jupiter' },
      { v: '70 km/l*', l: 'TVS Sport மைலேஜ், தினமும் நீண்ட தூரம் ஓட்டுறவங்களுக்கு' },
      { v: '5 வருஷம்*', l: 'ஸ்டாண்டர்ட் வாரண்டி' },
      { v: '95%', l: 'வரை ஆன்-ரோடு விலைக்கு ஃபைனான்ஸ், அப்ரூவல் கிடைச்சா' }
    ],
    closing: 'எங்ககிட்ட பேசுங்க',
    locale: 'ஆனேக்கல், கர்நாடகா',
    uses: { commute: 'தினசரி வேலைக்கு', load: 'வயல், கடை, லோடு', college: 'காலேஜ், வீக்எண்ட்', family: 'குடும்பம், சின்னச் சின்ன வேலை', delivery: 'நாள் முழுக்க டெலிவரி' },
    finder: {
      title: 'உங்க டிவிஎஸ்-ஐ கண்டுபிடிங்க',
      intro: 'மூணு டேப் போதும். நீங்க ஓட்டுற விதத்துக்கு ஏத்த டிவிஎஸ் மாடல்களைக் காட்டுறோம்.',
      bodyQ: 'ஸ்கூட்டரா, பைக்கா?',
      body: { scooter: 'ஸ்கூட்டர்', bike: 'பைக்', any: 'எதுவானாலும்' },
      powerQ: 'பெட்ரோலா, எலக்ட்ரிக்கா?',
      power: { petrol: 'பெட்ரோல்', electric: 'எலக்ட்ரிக்', any: 'இன்னும் தெரியல' },
      results: 'உங்களுக்குப் பொருத்தமானவை',
      empty: 'எதுக்கு ஓட்டப் போறீங்கன்னு செலக்ட் பண்ணுங்க, ஏத்த மாடல்கள் இங்கே தெரியும்.',
      from: 'எக்ஸ்-ஷோரூம் ஆரம்ப விலை',
      testRide: 'டெஸ்ட் ரைடு புக் பண்ணுங்க'
    },
    range: {
      title: 'டிவிஎஸ் மாடல்கள்',
      intro: 'எஞ்சின், மைலேஜ், ஆரம்ப விலையோட எங்க மாடல்கள். சிலது ஆர்டர்ல கிடைக்கும், ஸ்டாக்ல என்ன இருக்குன்னு கேளுங்க.',
      segments: { moped: 'மொபெட்', scooter: 'ஸ்கூட்டர்கள்', commuter: 'கம்யூட்டர் பைக்குகள்', sport: 'ஸ்போர்ட், கிளாசிக்', electric: 'எலக்ட்ரிக்' },
      model: 'மாடல்',
      engine: 'எஞ்சின் / பேட்டரி',
      economy: 'கம்பெனி சொல்லும் மைலேஜ் / ரேஞ்ச்',
      price: 'ஆரம்ப விலை (எக்ஸ்-ஷோரூம்)',
      note: 'இவை நவம்பர் 2026-இன் தோராயமான எக்ஸ்-ஷோரூம் விலைகள், அடிக்கடி மாறும். ஆன்-ரோடு விலையில் ரெஜிஸ்ட்ரேஷன், ரோடு டேக்ஸ், இன்சூரன்ஸ் சேரும். மைலேஜ், ரேஞ்ச் TVS சொல்லும் எண்கள். இன்னைக்கு முழு விவரம் கேளுங்க.',
      premium: 'ஆர்டரின் பேரில் கிடைப்பவை: Apache RTR 310, Apache RR 310, Apache RTX 300, Ntorq 150, TVS X.'
    },
    costs: {
      title: 'உண்மையான செலவு எவ்வளவு?',
      intro: 'ரெண்டு ஈஸி கணக்கு. உங்க நம்பரை மாத்திப் பாருங்க.',
      run: 'பெட்ரோலா எலக்ட்ரிக்கா: ஓட்டும் செலவு',
      km: 'ஒரு நாளைக்கு எத்தனை km',
      petrolPrice: 'பெட்ரோல், லிட்டருக்கு ₹',
      power: 'கரண்ட், யூனிட்டுக்கு ₹',
      petrolBike: 'பெட்ரோல் மாடல்',
      perMonth: 'மாதத்துக்கு',
      petrolMonth: 'பெட்ரோல்',
      evMonth: 'iQube எலக்ட்ரிக்',
      saving: 'வித்தியாசம்',
      runNote: 'மாசம் 26 நாள் பயணம், பட்டியலில் உள்ள மைலேஜ், iQube-க்கு 100 km-க்கு சுமார் 3 யூனிட்னு கணக்கு. உண்மைச் செலவு டிராஃபிக், லோடு, நீங்க ஓட்டுற விதத்தைப் பொறுத்தது.',
      emi: 'உங்கள் மாத EMI',
      model: 'மாடல்',
      price: 'ஆன்-ரோடு விலை, ₹',
      down: 'டவுன் பேமெண்ட், ₹',
      months: 'மாதங்கள்',
      rate: 'வட்டி, ஆண்டுக்கு %',
      loan: 'கடன் தொகை',
      monthly: 'மாத EMI',
      interest: 'மொத்த வட்டி',
      emiNote: 'இது ஒரு உதாரணம் மட்டும்தான். ஆன்-ரோடு விலை எக்ஸ்-ஷோரூம் விலையை விட சுமார் 15% அதிகம்னு கணக்கு போட்டிருக்கோம். கடைசி வட்டி, சார்ஜ், தகுதி எல்லாம் லோன் தர்றவங்க முடிவு பண்ணுவாங்க. TVS Credit ஆன்-ரோடு விலையில் 95% வரை, 12 முதல் 60 மாசம் வரை கடன் தருது, அப்ரூவல் கிடைச்சா.'
    },
    after: {
      title: 'தேர்ந்தெடுத்த பின்',
      intro: 'டெஸ்ட் ரைடு முதல் நம்பர் பிளேட் வரை ஒவ்வொரு படியும், என்ன கொண்டு வரணும்னும் இங்க இருக்கு. ஒவ்வொரு படிக்கும் எந்த நாள்னு உங்க சேல்ஸ் எக்ஸிக்யூட்டிவ்கிட்ட கேளுங்க.',
      steps: [
        { title: 'டெஸ்ட் ரைடு', body: 'டெஸ்ட் ரைடுக்கு எந்த டைம் சரின்னு எங்ககிட்ட கேளுங்க. டிரைவிங் லைசென்ஸ் எடுத்துட்டு வாங்க.' },
        { title: 'விலை மற்றும் ஃபைனான்ஸ்', body: 'ஆன்-ரோடு முழு கணக்கு கேளுங்க: எக்ஸ்-ஷோரூம் விலை, ரெஜிஸ்ட்ரேஷன், ரோடு டேக்ஸ், இன்சூரன்ஸ், நீங்க தேர்வு பண்ற ஆக்சஸரீஸ். EMI, பழைய வண்டி எக்ஸ்சேஞ்ச் பத்தியும் கேளுங்க.' },
        { title: 'புக்கிங் மற்றும் ஆவணங்கள்', body: 'ஆதார், பான், ரெண்டு போட்டோ எடுத்துட்டு வாங்க. லோன் வேணும்னா பேங்க் டீடெயில்ஸ், அட்ரஸ் ப்ரூஃப் கூட கேட்கலாம்.' },
        { title: 'டெலிவரி நாள்', body: 'வண்டியை சாவி, சர்வீஸ் புக், இன்வாய்ஸோட கையில் தருவோம். உங்களுக்கு எந்த நாள், எந்த நேரம் சரின்னு கேளுங்க, வண்டி பூஜைக்கு குடும்பத்தோட வாங்க.' },
        { title: 'ரெஜிஸ்ட்ரேஷன் மற்றும் நம்பர் பிளேட்', body: 'ரெஜிஸ்ட்ரேஷனும் ஹை-செக்யூரிட்டி நம்பர் பிளேட்டும் பொதுவா நாங்களே பார்த்துக்குவோம், எப்போ ரெடின்னு சொல்றோம். RC அப்புறம் வரும்.' },
        { title: 'ஃப்ரீ சர்வீஸ்', body: 'சர்வீஸ் புக்கை பத்திரமா வச்சுக்கோங்க, ஃப்ரீ சர்வீஸ் விதிகள் அதுல இருக்கும். ஒவ்வொரு சர்வீஸையும் வாட்ஸ்அப்பில் புக் பண்ணுங்க, அதுல என்னென்ன அடங்கும்னு கேளுங்க.' }
      ]
    },
    service: {
      title: 'சர்வீஸ் மற்றும் ரிப்பேர்',
      body: 'வாட்ஸ்அப்பில் சர்வீஸ் புக் பண்ணுங்க. மாடல், வண்டி நம்பர் சொல்லுங்க. டைமும் தோராய செலவும் கன்ஃபர்ம் பண்றோம்.',
      book: 'சர்வீஸ் புக் பண்ணுங்க',
      roadside: 'டிவிஎஸ் ரோடுசைடு அசிஸ்டன்ஸ்',
      roadsideBody: 'ரோட்டுல வண்டி நின்னுடுச்சா? டிவிஎஸ் ரோடுசைடு ஹெல்ப்லைன் நடத்துது.'
    },
    visit: {
      title: 'ஷோரூமுக்கு வாங்க',
      address: 'முகவரி',
      hours: 'நேரம்',
      monSat: 'திங்கள் முதல் சனி',
      sun: 'ஞாயிறு',
      areas: 'இந்த ஊர்களைச் சேர்ந்தவங்களுக்கு சேவை தர்றோம்',
      areasBody: 'ஆனேக்கல்–ஓசூர் சாலையில் இருக்கிறோம், இந்த ஊர்களிலிருந்து எளிதாக வரலாம்:',
      photo: 'ஆனேக்கல்–ஓசூர் சாலையில் உள்ள ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ் ஷோரூம்'
    },
    faq: {
      title: 'வாடிக்கையாளர்கள் கேட்கும் கேள்விகள்',
      items: [
        { q: 'ஆனேக்கலில் டிவிஎஸ் ஷோரூம் எங்கே உள்ளது?', a: 'ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ், ஆனேக்கல்–ஓசூர் சாலை, வீவர் காலனி, ஆனேக்கல், கர்நாடகா 562106. போன்: 082173 06680, அல்லது வழி காட்டுங்க பட்டனை அழுத்துங்க.' },
        { q: 'ஷோரூம் நேரம் என்ன?', a: 'திங்கள் முதல் சனி 9:00–19:00, ஞாயிறு 9:00–17:00. பண்டிகை நாள்ல முன்னாடியே ஒரு போன் பண்ணிடுங்க.' },
        { q: 'இங்கே எந்த டிவிஎஸ் மாடல்கள் கிடைக்கும்?', a: 'டிவிஎஸ் மாடல்கள்ல பெரும்பாலானவை: XL100 மொபெட்; Jupiter, Ntorq, Zest ஸ்கூட்டர்கள்; Sport, Radeon, Raider பைக்குகள்; Apache வரிசை, Ronin; iQube, Orbiter எலக்ட்ரிக் ஸ்கூட்டர்கள். ஸ்டாக்ல என்ன இருக்கு, எது ஆர்டர்ல கிடைக்கும்னு வாட்ஸ்அப்பில் கேளுங்க.' },
        { q: 'எலக்ட்ரிக் ஸ்கூட்டர் கிடைக்குமா?', a: 'ஆமாம், டிவிஎஸ் iQube, Orbiter இருக்கு. தற்போது கர்நாடகாவில் எலக்ட்ரிக் டூ-வீலருக்கு ரோடு டேக்ஸ் இல்லை, அதனால ஆன்-ரோடு விலை குறையும். புக்கிங் பண்ணும்போது கன்ஃபர்ம் பண்ணிக்கிறோம்.' },
        { q: 'டெஸ்ட் ரைடு செய்யலாமா?', a: 'ஆமாம். வாட்ஸ்அப்பில் டைம் புக் பண்ணிட்டு, டிரைவிங் லைசென்ஸ் எடுத்துட்டு வாங்க.' },
        { q: 'ஆன்-ரோடு விலையில் என்னென்ன அடங்கும்?', a: 'எக்ஸ்-ஷோரூம் விலை, RTO ரெஜிஸ்ட்ரேஷன், ரோடு டேக்ஸ், இன்சூரன்ஸ். ஆக்சஸரீஸ், எக்ஸ்டெண்டட் வாரண்டி வேணும்னா மட்டும். உங்க மாடலுக்கு முழு விவரம் கேளுங்க.' },
        { q: 'கம்மி டவுன் பேமெண்ட் கட்டி EMI-ல வாங்கலாமா?', a: 'ஆமாம். TVS Credit ஆன்-ரோடு விலையில் 95% வரை, 12 முதல் 60 மாசம் வரை கடன் தருது, அப்ரூவல் கிடைச்சா. இந்த பேஜ்ல இருக்கிற EMI கால்குலேட்டர்ல ஒரு ஐடியா பாருங்க.' },
        { q: 'வண்டி வாங்க என்ன டாக்குமெண்ட்ஸ் வேணும்?', a: 'ஆதார், பான், ரெண்டு பாஸ்போர்ட் சைஸ் போட்டோ. லோன் வேணும்னா பேங்க் டீடெயில்ஸ், அட்ரஸ் ப்ரூஃப் கூட கேட்கலாம்.' },
        { q: 'பழைய வண்டியை எக்ஸ்சேஞ்ச் பண்ணலாமா?', a: 'ஆமாம். வண்டியையும் RC-யையும் கொண்டு வாங்க. நாங்க செக் பண்ணி, புது டிவிஎஸ்-க்கு எக்ஸ்சேஞ்ச்ல எவ்வளவு கிடைக்கும்னு சொல்றோம்.' },
        { q: 'டிவிஎஸ் வண்டிகளுக்கு சர்வீஸ் பண்ணுவீங்களா?', a: 'ஆமாம். வாட்ஸ்அப்பில் சர்வீஸ் புக் பண்ணுங்க. ரோட்டுல வண்டி நின்னுடுச்சுன்னா டிவிஎஸ் ரோடுசைடு அசிஸ்டன்ஸ் 1800 258 7111-க்கு போன் பண்ணுங்க.' },
        { q: 'நான் தமிழ்நாடு பக்கம், ஓசூர் அருகே இருக்கிறேன். இங்கே வாங்கலாமா?', a: 'வாங்கலாம். கர்நாடகால ரெஜிஸ்டர் பண்ண பொதுவா கர்நாடகா அட்ரஸ் ப்ரூஃப் வேணும். வர்றதுக்கு முன்னாடி ஒரு போன் பண்ணுங்க, உங்களுக்கு என்ன பொருந்தும்னு செக் பண்ணிச் சொல்றோம்.' },
        { q: 'கன்னடத்துலயோ தமிழ்லயோ பேசலாமா?', a: 'ஆமாம். கன்னடம், தமிழ், இங்கிலீஷ்ல போன் பண்ணலாம், வாட்ஸ்அப் பண்ணலாம்.' }
      ]
    },
    footer: {
      trademark: 'TVS, TVS லோகோ மற்றும் மாடல் பெயர்கள் TVS Motor Company Ltd.-இன் வர்த்தக முத்திரைகள். தயாரிப்புப் படங்கள் TVS Motor Company-க்குச் சொந்தமானவை.',
      preview: 'இது டிசைன் ப்ரிவ்யூ மட்டும். விலை, ஆஃபர், நேரத்தை ஷோரூம் கன்ஃபர்ம் பண்ணணும்.'
    },
    wa: {
      hello: 'வணக்கம் ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ், டிவிஎஸ் பற்றி ஒரு கேள்வி.',
      model: 'வணக்கம், எனக்கு TVS {model} பத்தி ஆர்வம் இருக்கு. டெஸ்ட் ரைடு புக் பண்ணலாமா?',
      price: 'வணக்கம், இன்னைக்கு TVS {model}-இன் ஆன்-ரோடு விலையை அனுப்புங்க.',
      service: 'வணக்கம், சர்வீஸ் புக் பண்ணணும். மாடல்: , வண்டி நம்பர்: '
    }
  }
};
