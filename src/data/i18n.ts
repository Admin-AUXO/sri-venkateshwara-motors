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
  nav: { finder: string; costs: string; after: string; service: string; visit: string; faq: string };
  open: string;
  closed: string;
  opensAt: string;
  closesAt: string;
  call: string;
  whatsapp: string;
  directions: string;
  bookRide: string;
  askPrice: string;
  strip: { v: string; l: string }[];
  closing: string;
  uses: Record<Use, string>;
  finder: {
    title: string;
    bodyQ: string;
    body: { scooter: string; bike: string; any: string };
    powerQ: string;
    power: { petrol: string; electric: string; any: string };
    from: string;
    testRide: string;
  };
  range: {
    title: string;
    engine: string;
    economy: string;
    note: string;
    premium: string;
  };
  costs: {
    km: string;
    petrolPrice: string;
    power: string;
    perMonth: string;
    emi: string;
    down: string;
    months: string;
    rate: string;
    loan: string;
    interest: string;
    emiNote: string;
  };
  after: { title: string; intro: string; steps: Step[] };
  service: { title: string; body: string; book: string };
  visit: { hours: string; photo: string };
  faq: { title: string; items: QA[] };
  footer: { trademark: string; preview: string };
}

export const copy: Record<Lang, Copy> = {
  en: {
    title: 'Sri Venkateshwara Motors | TVS Showroom & Service, Anekal',
    description: 'Our Anekal showroom is on Anekal–Hosur Road, with two more showrooms coming soon. TVS Jupiter, Raider, Apache, iQube and more. Call 082173 06680.',
    tagline: 'TVS two-wheelers, test rides and service. Main showroom on Anekal–Hosur Road.',
    nav: { finder: 'Choose your TVS', costs: 'Costs and EMI', after: 'After you choose', service: 'Service', visit: 'Showrooms', faq: 'Questions' },
    open: 'Open now',
    closed: 'Closed now',
    opensAt: 'opens',
    closesAt: 'closes',
    call: 'Call',
    whatsapp: 'WhatsApp',
    directions: 'Directions',
    bookRide: 'Book a test ride',
    askPrice: 'Ask today’s price',
    strip: [
      { v: '90 lakh+*', l: 'Jupiters sold in India' },
      { v: '70 km/l*', l: 'Sport mileage, owner-reported' },
      { v: '5 years*', l: 'standard warranty' },
      { v: '95%', l: 'maximum finance, subject to approval' }
    ],
    closing: 'Talk to us',
    uses: { commute: 'Daily work trip', load: 'Load, farm and shop', college: 'College and weekends', family: 'Family and errands', delivery: 'Deliveries all day' },
    finder: {
      title: 'Find your TVS',
      bodyQ: 'Scooter or motorcycle?',
      body: { scooter: 'Scooter', bike: 'Motorcycle', any: 'Either' },
      powerQ: 'Petrol or electric?',
      power: { petrol: 'Petrol', electric: 'Electric', any: 'Not sure' },
      from: 'from (ex-showroom)',
      testRide: 'Book a test ride'
    },
    range: {
      title: 'The TVS line-up',
      engine: 'Engine / battery',
      economy: 'Typical mileage / range',
      note: 'Prices are indicative starting ex-showroom prices for Bengaluru from public price listings on 27 November 2026 and change often. Specs are from tvsmotor.com. On-road price adds registration, road tax and insurance. Range is the figure TVS states; mileage is a typical figure, and TVS lists some as owner-reported. Ask us for today’s full breakup.',
      premium: 'Apache RTR 310, Apache RR 310, Apache RTX, Ntorq 150 and TVS X are usually supplied to order. Ask us about delivery time.'
    },
    costs: {
      km: 'Kilometres a day',
      petrolPrice: 'Petrol, ₹ a litre',
      power: 'Electricity, ₹ a unit',
      perMonth: 'a month',
      emi: 'Your monthly EMI',
      down: 'Down payment, ₹',
      months: 'Months',
      rate: 'Interest, % a year',
      loan: 'Loan amount',
      interest: 'Total interest',
      emiNote: 'Your lender sets the final rate, fees and eligibility. TVS Credit finances up to 95% of the on-road price for 12 to 60 months, subject to approval. The 15% estimate is for petrol models. Ask us for electric on-road prices.'
    },
    after: {
      title: 'After you choose',
      intro: 'Every step from test ride to number plate, and what to bring.',
      steps: [
        { title: 'Test ride', body: 'Ask us for a test ride time. Bring your driving licence.' },
        { title: 'Price and finance', body: 'Get the on-road breakup: ex-showroom price, registration and road tax, insurance, and any accessories you choose. Ask about EMI and exchange for your old vehicle.' },
        { title: 'Booking and papers', body: 'Bring Aadhaar, PAN and two photos. For a loan, the lender may ask for bank details and address proof.' },
        { title: 'Delivery day', body: 'Your vehicle is usually handed over with its keys, service book and invoice. Ask us about the day and time that suit you, and whether the family can join for the vehicle pooja.' },
        { title: 'Registration and number plate', body: 'We usually handle the RTO registration and the high-security number plate, and tell you when each is ready. Your RC follows.' },
        { title: 'Free services', body: 'Keep your service book, which has the free service terms. Book each service on WhatsApp and ask us what it covers.' }
      ]
    },
    service: {
      title: 'Service and repairs',
      body: 'Book a service on WhatsApp. Tell us your model and registration number, and ask us for a time and an estimate.',
      book: 'Book a service'
    },
    visit: {
      hours: 'Hours',
      photo: 'Sri Venkateshwara Motors showroom on Anekal–Hosur Road, Anekal'
    },
    faq: {
      title: 'Questions riders ask',
      items: [
        { q: 'What is in the on-road price, and why is it higher than ex-showroom?', a: 'The on-road price is the ex-showroom price plus RTO registration, road tax and insurance. Accessories and extended warranty are optional. The EMI calculator on this page estimates about 15% above ex-showroom for petrol models. Ask us for the full breakup for your model.' },
        { q: 'Can I get a loan without a salary slip? I am a farmer or self-employed.', a: 'Ask us. The lender decides, and usually asks for ID, address proof and bank details. Tell us what you do and we will check what the lender is likely to ask for before you visit. TVS Credit finances up to 95% of the on-road price, subject to approval.' },
        { q: 'How does exchange of my old two-wheeler work?', a: 'Bring the vehicle and its RC. We usually inspect it and tell you the exchange value against a new TVS. Ask us on WhatsApp first if you want a rough idea.' },
        { q: 'Petrol or electric for my daily kilometres?', a: 'It depends on how far you ride and what you pay for petrol and power. Put your daily kilometres into the running-cost calculator on this page and compare. Ask us about the iQube and Orbiter, and about road tax on electric models.' },
        { q: 'How long until the number plate and RC arrive?', a: 'Ask us for the date when you book. We usually handle the RTO registration and the high-security number plate, and tell you when each is ready. Your RC follows.' },
        { q: 'What do the free services cover, and when are they due?', a: 'Your service book has the free service terms. Book each service on WhatsApp with your model and registration number, and ask us what it covers and when it is due.' },
        { q: 'I live on the Tamil Nadu side, near Hosur. Can I buy here?', a: 'You can. Registering in Karnataka usually needs a Karnataka address proof. Call us before you visit and we will check what applies to you.' },
        { q: 'What should I check on delivery day?', a: 'You should usually get the keys, service book and invoice. Check the model and colour are what you booked, look the vehicle over in daylight, and ask us to show you the lights, horn and brakes. Ask whether the family can join for the pooja.' }
      ]
    },
    footer: {
      trademark: 'TVS, the TVS logo and model names are trademarks of TVS Motor Company Ltd. Product images belong to TVS Motor Company.',
      preview: 'Design preview. Address, phone, hours, prices, offers and TVS dealer status to be confirmed by the showroom. Nov 2026.'
    }
  },
  kn: {
    title: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್ | ಆನೇಕಲ್ TVS ಶೋರೂಂ ಮತ್ತು ಸರ್ವಿಸ್',
    description: 'ನಮ್ಮ ಆನೇಕಲ್ ಶೋರೂಂ ಆನೇಕಲ್–ಹೊಸೂರು ರಸ್ತೆಯಲ್ಲಿದೆ, ಇನ್ನೆರಡು ಶೋರೂಂಗಳು ಶೀಘ್ರದಲ್ಲೇ. TVS ಜುಪಿಟರ್, ರೈಡರ್, ಅಪಾಚೆ, iQube ಮತ್ತು ಇನ್ನಷ್ಟು. ಕರೆ: 082173 06680.',
    tagline: 'TVS ಟೂ-ವೀಲರ್, ಟೆಸ್ಟ್ ರೈಡ್ ಮತ್ತು ಸರ್ವಿಸ್. ಮುಖ್ಯ ಶೋರೂಂ ಆನೇಕಲ್–ಹೊಸೂರು ರಸ್ತೆಯಲ್ಲಿ.',
    nav: { finder: 'ನಿಮ್ಮ TVS ಆರಿಸಿ', costs: 'ಖರ್ಚು, EMI', after: 'ಆಯ್ಕೆ ಮಾಡಿದ ನಂತರ', service: 'ಸರ್ವಿಸ್', visit: 'ಶೋರೂಂಗಳು', faq: 'ಪ್ರಶ್ನೆಗಳು' },
    open: 'ಈಗ ತೆರೆದಿದೆ',
    closed: 'ಈಗ ಮುಚ್ಚಿದೆ',
    opensAt: 'ತೆರೆಯುವ ಸಮಯ',
    closesAt: 'ಮುಚ್ಚುವ ಸಮಯ',
    call: 'ಕರೆ ಮಾಡಿ',
    whatsapp: 'ವಾಟ್ಸಾಪ್',
    directions: 'ದಾರಿ',
    bookRide: 'ಟೆಸ್ಟ್ ರೈಡ್ ಬುಕ್ ಮಾಡಿ',
    askPrice: 'ಇವತ್ತಿನ ಬೆಲೆ ಕೇಳಿ',
    strip: [
      { v: '90 ಲಕ್ಷ+*', l: 'ಭಾರತದಲ್ಲಿ ಮಾರಾಟವಾದ Jupiter' },
      { v: '70 km/l*', l: 'Sport ಮೈಲೇಜ್, ಓನರ್ಸ್ ಹೇಳುವುದು' },
      { v: '5 ವರ್ಷ*', l: 'ಸ್ಟ್ಯಾಂಡರ್ಡ್ ವಾರಂಟಿ' },
      { v: '95%', l: 'ಗರಿಷ್ಠ ಫೈನಾನ್ಸ್, ಅಪ್ರೂವಲ್ ಸಿಕ್ಕಿದರೆ' }
    ],
    closing: 'ನಮ್ಮ ಜೊತೆ ಮಾತಾಡಿ',
    uses: { commute: 'ದಿನದ ಕೆಲಸಕ್ಕೆ', load: 'ಹೊಲ, ಅಂಗಡಿ, ಸಾಮಾನು', college: 'ಕಾಲೇಜು, ವೀಕೆಂಡ್', family: 'ಕುಟುಂಬ, ಸಣ್ಣಪುಟ್ಟ ಕೆಲಸಗಳ ಓಡಾಟ', delivery: 'ದಿನವಿಡೀ ಡೆಲಿವರಿ' },
    finder: {
      title: 'ನಿಮ್ಮ ಟಿವಿಎಸ್ ಹುಡುಕಿ',
      bodyQ: 'ಸ್ಕೂಟರ್ ಬೇಕೇ, ಬೈಕ್ ಬೇಕೇ?',
      body: { scooter: 'ಸ್ಕೂಟರ್', bike: 'ಬೈಕ್', any: 'ಯಾವುದಾದರೂ' },
      powerQ: 'ಪೆಟ್ರೋಲ್ ಅಥವಾ ಎಲೆಕ್ಟ್ರಿಕ್?',
      power: { petrol: 'ಪೆಟ್ರೋಲ್', electric: 'ಎಲೆಕ್ಟ್ರಿಕ್', any: 'ಇನ್ನೂ ಗೊತ್ತಿಲ್ಲ' },
      from: 'ಎಕ್ಸ್-ಶೋರೂಂ ಬೆಲೆ ಶುರು',
      testRide: 'ಟೆಸ್ಟ್ ರೈಡ್ ಬುಕ್ ಮಾಡಿ'
    },
    range: {
      title: 'ಟಿವಿಎಸ್ ಮಾಡೆಲ್‌ಗಳು',
      engine: 'ಎಂಜಿನ್ / ಬ್ಯಾಟರಿ',
      economy: 'ಸಾಮಾನ್ಯ ಮೈಲೇಜ್ / ರೇಂಜ್',
      note: 'ಬೆಲೆಗಳು 27 ನವೆಂಬರ್ 2026ರ ಸಾರ್ವಜನಿಕ ಬೆಲೆ ಪಟ್ಟಿಗಳ ಬೆಂಗಳೂರು ಆರಂಭಿಕ ಎಕ್ಸ್-ಶೋರೂಂ ಬೆಲೆಗಳು (ಅಂದಾಜು), ಆಗಾಗ ಬದಲಾಗುತ್ತವೆ. ವಿವರಗಳು tvsmotor.comನಿಂದ. ಆನ್-ರೋಡ್ ಬೆಲೆಯಲ್ಲಿ ರಿಜಿಸ್ಟ್ರೇಶನ್, ರೋಡ್ ಟ್ಯಾಕ್ಸ್, ಇನ್ಶೂರೆನ್ಸ್ ಸೇರುತ್ತದೆ. ರೇಂಜ್ TVS ಹೇಳುವ ಅಂಕಿ; ಮೈಲೇಜ್ ಸಾಮಾನ್ಯ ಅಂಕಿ. ಇವತ್ತಿನ ಪೂರ್ತಿ ಲೆಕ್ಕ ಕೇಳಿ.',
      premium: 'Apache RTR 310, Apache RR 310, Apache RTX, Ntorq 150, TVS X ಸಾಮಾನ್ಯವಾಗಿ ಆರ್ಡರ್ ಮೇಲೆ ಬರುತ್ತವೆ. ಡೆಲಿವರಿ ಸಮಯ ನಮ್ಮನ್ನು ಕೇಳಿ.'
    },
    costs: {
      km: 'ದಿನಕ್ಕೆ ಎಷ್ಟು km',
      petrolPrice: 'ಪೆಟ್ರೋಲ್, ಲೀಟರ್‌ಗೆ ₹',
      power: 'ಕರೆಂಟ್, ಯೂನಿಟ್‌ಗೆ ₹',
      perMonth: 'ತಿಂಗಳಿಗೆ',
      emi: 'ನಿಮ್ಮ ತಿಂಗಳ EMI',
      down: 'ಡೌನ್ ಪೇಮೆಂಟ್, ₹',
      months: 'ತಿಂಗಳುಗಳು',
      rate: 'ಬಡ್ಡಿ, ವರ್ಷಕ್ಕೆ %',
      loan: 'ಸಾಲದ ಮೊತ್ತ',
      interest: 'ಒಟ್ಟು ಬಡ್ಡಿ',
      emiNote: 'ಕೊನೆಯ ಬಡ್ಡಿ, ಚಾರ್ಜ್, ಅರ್ಹತೆ ಸಾಲ ಕೊಡುವವರೇ ನಿರ್ಧರಿಸುತ್ತಾರೆ. TVS Credit ಆನ್-ರೋಡ್ ಬೆಲೆಯ 95% ವರೆಗೆ, 12 ರಿಂದ 60 ತಿಂಗಳಿಗೆ ಸಾಲ ಕೊಡುತ್ತದೆ, ಅಪ್ರೂವಲ್ ಸಿಕ್ಕಿದರೆ. 15% ಅಂದಾಜು ಪೆಟ್ರೋಲ್ ಮಾಡೆಲ್‌ಗಳಿಗೆ. ಎಲೆಕ್ಟ್ರಿಕ್ ಆನ್-ರೋಡ್ ಬೆಲೆ ಕೇಳಿ.'
    },
    after: {
      title: 'ಆಯ್ಕೆ ಮಾಡಿದ ನಂತರ',
      intro: 'ಟೆಸ್ಟ್ ರೈಡ್‌ನಿಂದ ನಂಬರ್ ಪ್ಲೇಟ್‌ವರೆಗೆ ಪ್ರತಿ ಹಂತ, ಏನೇನು ತರಬೇಕು ಅಂತಲೂ ಇಲ್ಲಿದೆ.',
      steps: [
        { title: 'ಟೆಸ್ಟ್ ರೈಡ್', body: 'ಟೆಸ್ಟ್ ರೈಡ್‌ಗೆ ಯಾವ ಟೈಮ್ ಸರಿ ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ. ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್ ತನ್ನಿ.' },
        { title: 'ಬೆಲೆ ಮತ್ತು ಫೈನಾನ್ಸ್', body: 'ಆನ್-ರೋಡ್ ಬೆಲೆಯ ಪೂರ್ತಿ ಲೆಕ್ಕ ಕೇಳಿ: ಎಕ್ಸ್-ಶೋರೂಂ ಬೆಲೆ, ರಿಜಿಸ್ಟ್ರೇಶನ್ ಮತ್ತು ರೋಡ್ ಟ್ಯಾಕ್ಸ್, ಇನ್ಶೂರೆನ್ಸ್, ನೀವು ಆರಿಸುವ ಆಕ್ಸೆಸರೀಸ್. EMI ಮತ್ತು ಹಳೆಯ ಗಾಡಿ ಎಕ್ಸ್‌ಚೇಂಜ್ ಬಗ್ಗೆಯೂ ಕೇಳಿ.' },
        { title: 'ಬುಕಿಂಗ್ ಮತ್ತು ದಾಖಲೆಗಳು', body: 'ಆಧಾರ್, ಪ್ಯಾನ್, ಎರಡು ಫೋಟೋ ತನ್ನಿ. ಲೋನ್ ಬೇಕಿದ್ದರೆ ಬ್ಯಾಂಕ್ ಡೀಟೇಲ್ಸ್, ಅಡ್ರೆಸ್ ಪ್ರೂಫ್ ಕೂಡ ಕೇಳಬಹುದು.' },
        { title: 'ಡೆಲಿವರಿ ದಿನ', body: 'ಗಾಡಿಯನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಕೀ, ಸರ್ವಿಸ್ ಬುಕ್, ಇನ್‌ವಾಯ್ಸ್ ಜೊತೆ ಕೊಡುತ್ತೇವೆ. ನಿಮಗೆ ಯಾವ ದಿನ, ಯಾವ ಸಮಯ ಸರಿ ಅಂತ ಕೇಳಿ, ವಾಹನ ಪೂಜೆಗೆ ಮನೆಯವರು ಬರಬಹುದಾ ಅಂತಲೂ ಕೇಳಿ.' },
        { title: 'ರಿಜಿಸ್ಟ್ರೇಶನ್ ಮತ್ತು ನಂಬರ್ ಪ್ಲೇಟ್', body: 'ರಿಜಿಸ್ಟ್ರೇಶನ್ ಮತ್ತು ಹೈ-ಸೆಕ್ಯುರಿಟಿ ನಂಬರ್ ಪ್ಲೇಟ್ ಸಾಮಾನ್ಯವಾಗಿ ನಾವೇ ನೋಡಿಕೊಳ್ಳುತ್ತೇವೆ, ಯಾವಾಗ ರೆಡಿ ಅಂತ ಹೇಳುತ್ತೇವೆ. RC ಆಮೇಲೆ ಬರುತ್ತದೆ.' },
        { title: 'ಫ್ರೀ ಸರ್ವಿಸ್', body: 'ಸರ್ವಿಸ್ ಬುಕ್ ಜೋಪಾನವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಿ, ಫ್ರೀ ಸರ್ವಿಸ್ ನಿಯಮ ಅದರಲ್ಲಿದೆ. ಪ್ರತಿ ಸರ್ವಿಸ್ ಅನ್ನು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ, ಅದರಲ್ಲಿ ಏನೇನು ಸೇರಿದೆ ಅಂತ ಕೇಳಿ.' }
      ]
    },
    service: {
      title: 'ಸರ್ವಿಸ್ ಮತ್ತು ರಿಪೇರಿ',
      body: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸರ್ವಿಸ್ ಬುಕ್ ಮಾಡಿ. ಮಾಡೆಲ್, ಗಾಡಿ ನಂಬರ್ ಹೇಳಿ. ಟೈಮ್ ಮತ್ತು ಸುಮಾರು ಖರ್ಚು ನಮ್ಮನ್ನು ಕೇಳಿ.',
      book: 'ಸರ್ವಿಸ್ ಬುಕ್ ಮಾಡಿ'
    },
    visit: {
      hours: 'ಸಮಯ',
      photo: 'ಆನೇಕಲ್–ಹೊಸೂರು ರಸ್ತೆಯ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್ ಶೋರೂಂ'
    },
    faq: {
      title: 'ಗ್ರಾಹಕರು ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು',
      items: [
        { q: 'ಆನ್-ರೋಡ್ ಬೆಲೆಯಲ್ಲಿ ಏನೇನು ಇರುತ್ತದೆ? ಎಕ್ಸ್-ಶೋರೂಂ ಬೆಲೆಗಿಂತ ಯಾಕೆ ಹೆಚ್ಚು?', a: 'ಎಕ್ಸ್-ಶೋರೂಂ ಬೆಲೆಗೆ RTO ರಿಜಿಸ್ಟ್ರೇಶನ್, ರೋಡ್ ಟ್ಯಾಕ್ಸ್, ಇನ್ಶೂರೆನ್ಸ್ ಸೇರಿ ಆನ್-ರೋಡ್ ಬೆಲೆ ಆಗುತ್ತದೆ. ಆಕ್ಸೆಸರೀಸ್, ಎಕ್ಸ್‌ಟೆಂಡೆಡ್ ವಾರಂಟಿ ಬೇಕಿದ್ದರೆ ಮಾತ್ರ. ಈ ಪೇಜ್‌ನ EMI ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಪೆಟ್ರೋಲ್ ಮಾಡೆಲ್‌ಗಳಿಗೆ ಸುಮಾರು 15% ಹೆಚ್ಚು ಅಂತ ಅಂದಾಜು ಹಾಕುತ್ತದೆ. ನಿಮ್ಮ ಮಾಡೆಲ್‌ನ ಪೂರ್ತಿ ಲೆಕ್ಕ ಕೇಳಿ.' },
        { q: 'ಸಂಬಳದ ಸ್ಲಿಪ್ ಇಲ್ಲದೆ ಲೋನ್ ಸಿಗುತ್ತದೆಯೇ? ನಾನು ರೈತ ಅಥವಾ ಸ್ವಂತ ಕೆಲಸ ಮಾಡುತ್ತೇನೆ.', a: 'ನಮ್ಮನ್ನು ಕೇಳಿ. ಲೋನ್ ನಿರ್ಧರಿಸುವುದು ಲೆಂಡರ್. ಸಾಮಾನ್ಯವಾಗಿ ಐಡಿ, ಅಡ್ರೆಸ್ ಪ್ರೂಫ್, ಬ್ಯಾಂಕ್ ಡೀಟೇಲ್ಸ್ ಕೇಳುತ್ತಾರೆ. ನೀವು ಏನು ಕೆಲಸ ಮಾಡುತ್ತೀರಿ ಅಂತ ಹೇಳಿ, ಬರುವ ಮೊದಲೇ ಲೆಂಡರ್ ಏನು ಕೇಳಬಹುದು ಅಂತ ಚೆಕ್ ಮಾಡುತ್ತೇವೆ. TVS Credit ಆನ್-ರೋಡ್ ಬೆಲೆಯ 95% ವರೆಗೆ ಕೊಡುತ್ತದೆ, ಅಪ್ರೂವಲ್ ಸಿಕ್ಕಿದರೆ.' },
        { q: 'ಹಳೆಯ ಗಾಡಿ ಎಕ್ಸ್‌ಚೇಂಜ್ ಹೇಗೆ ನಡೆಯುತ್ತದೆ?', a: 'ಗಾಡಿ ಮತ್ತು ಅದರ RC ತನ್ನಿ. ಸಾಮಾನ್ಯವಾಗಿ ನಾವು ಚೆಕ್ ಮಾಡಿ, ಹೊಸ ಟಿವಿಎಸ್‌ಗೆ ಎಕ್ಸ್‌ಚೇಂಜ್‌ನಲ್ಲಿ ಎಷ್ಟು ಸಿಗುತ್ತದೆ ಅಂತ ಹೇಳುತ್ತೇವೆ. ಮೊದಲು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿದರೆ ಒಂದು ಅಂದಾಜು ಸಿಗುತ್ತದೆ.' },
        { q: 'ದಿನದ ಕಿಲೋಮೀಟರ್‌ಗೆ ಪೆಟ್ರೋಲ್ ಒಳ್ಳೆಯದೋ, ಎಲೆಕ್ಟ್ರಿಕ್ ಒಳ್ಳೆಯದೋ?', a: 'ನೀವು ಎಷ್ಟು ಓಡಿಸುತ್ತೀರಿ, ಪೆಟ್ರೋಲ್ ಮತ್ತು ಕರೆಂಟ್ ಬೆಲೆ ಎಷ್ಟು ಅನ್ನುವುದರ ಮೇಲೆ ಇದೆ. ಈ ಪೇಜ್‌ನ ರನ್ನಿಂಗ್ ಕಾಸ್ಟ್ ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ನಲ್ಲಿ ನಿಮ್ಮ ದಿನದ ಕಿಲೋಮೀಟರ್ ಹಾಕಿ ಹೋಲಿಸಿ. iQube, Orbiter ಮತ್ತು ಎಲೆಕ್ಟ್ರಿಕ್‌ಗೆ ರೋಡ್ ಟ್ಯಾಕ್ಸ್ ಬಗ್ಗೆ ನಮ್ಮನ್ನು ಕೇಳಿ.' },
        { q: 'ನಂಬರ್ ಪ್ಲೇಟ್, RC ಎಷ್ಟು ದಿನದಲ್ಲಿ ಬರುತ್ತದೆ?', a: 'ಬುಕ್ ಮಾಡುವಾಗ ದಿನಾಂಕ ಕೇಳಿ. ಸಾಮಾನ್ಯವಾಗಿ RTO ರಿಜಿಸ್ಟ್ರೇಶನ್ ಮತ್ತು ಹೈ-ಸೆಕ್ಯುರಿಟಿ ನಂಬರ್ ಪ್ಲೇಟ್ ನಾವೇ ನೋಡಿಕೊಳ್ಳುತ್ತೇವೆ, ಯಾವುದು ಯಾವಾಗ ರೆಡಿ ಅಂತ ಹೇಳುತ್ತೇವೆ. RC ಆಮೇಲೆ ಬರುತ್ತದೆ.' },
        { q: 'ಫ್ರೀ ಸರ್ವಿಸ್‌ಗಳಲ್ಲಿ ಏನೇನು ಇರುತ್ತದೆ, ಯಾವಾಗ?', a: 'ಫ್ರೀ ಸರ್ವಿಸ್ ನಿಯಮಗಳು ನಿಮ್ಮ ಸರ್ವಿಸ್ ಬುಕ್‌ನಲ್ಲಿ ಇವೆ. ಪ್ರತಿ ಸರ್ವಿಸ್‌ಗೂ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಮಾಡೆಲ್ ಮತ್ತು ರಿಜಿಸ್ಟ್ರೇಶನ್ ನಂಬರ್ ಹೇಳಿ ಬುಕ್ ಮಾಡಿ. ಏನೇನು ಇರುತ್ತದೆ, ಯಾವಾಗ ಬರಬೇಕು ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ.' },
        { q: 'ನಾನು ತಮಿಳುನಾಡು ಕಡೆ, ಹೊಸೂರು ಹತ್ತಿರ ಇದ್ದೇನೆ. ಇಲ್ಲಿ ತಗೊಳ್ಳಬಹುದಾ?', a: 'ತಗೊಳ್ಳಬಹುದು. ಕರ್ನಾಟಕದಲ್ಲಿ ರಿಜಿಸ್ಟರ್ ಮಾಡಲು ಸಾಮಾನ್ಯವಾಗಿ ಕರ್ನಾಟಕದ ಅಡ್ರೆಸ್ ಪ್ರೂಫ್ ಬೇಕಾಗುತ್ತದೆ. ಬರುವ ಮೊದಲು ಒಂದು ಕರೆ ಮಾಡಿ, ನಿಮಗೆ ಏನು ಅನ್ವಯಿಸುತ್ತದೆ ಅಂತ ಚೆಕ್ ಮಾಡಿ ಹೇಳುತ್ತೇವೆ.' },
        { q: 'ಡೆಲಿವರಿ ದಿನ ಏನೇನು ಚೆಕ್ ಮಾಡಬೇಕು?', a: 'ಸಾಮಾನ್ಯವಾಗಿ ಕೀ, ಸರ್ವಿಸ್ ಬುಕ್, ಇನ್‌ವಾಯ್ಸ್ ಸಿಗುತ್ತದೆ. ಬುಕ್ ಮಾಡಿದ ಮಾಡೆಲ್, ಬಣ್ಣ ಸರಿ ಇದೆಯಾ ನೋಡಿ, ಹಗಲು ಬೆಳಕಿನಲ್ಲಿ ಗಾಡಿಯನ್ನು ಒಮ್ಮೆ ಪರೀಕ್ಷಿಸಿ, ಲೈಟ್, ಹಾರ್ನ್, ಬ್ರೇಕ್ ತೋರಿಸಲು ಕೇಳಿ. ಪೂಜೆಗೆ ಮನೆಯವರು ಬರಬಹುದಾ ಅಂತಲೂ ಕೇಳಿ.' }
      ]
    },
    footer: {
      trademark: 'TVS, TVS ಲೋಗೋ ಮತ್ತು ಮಾಡೆಲ್ ಹೆಸರುಗಳು TVS Motor Company Ltd.ನ ಟ್ರೇಡ್‌ಮಾರ್ಕ್‌ಗಳು. ಉತ್ಪನ್ನ ಚಿತ್ರಗಳು TVS Motor Companyಗೆ ಸೇರಿವೆ.',
      preview: 'ಇದು ಡಿಸೈನ್ ಪ್ರಿವ್ಯೂ ಮಾತ್ರ. ವಿಳಾಸ, ಫೋನ್, ಸಮಯ, ಬೆಲೆ, ಆಫರ್, TVS ಡೀಲರ್ ಸ್ಥಿತಿಯನ್ನು ಶೋರೂಂ ಕನ್ಫರ್ಮ್ ಮಾಡಬೇಕು. ನವೆಂಬರ್ 2026.'
    }
  },
  ta: {
    title: 'ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ் | ஆனேக்கல் TVS ஷோரூம் & சர்வீஸ்',
    description: 'எங்க ஆனேக்கல் ஷோரூம் ஆனேக்கல்–ஓசூர் சாலையில் இருக்கு, இன்னும் ரெண்டு ஷோரூம்கள் விரைவில். TVS ஜூபிடர், ரைடர், அப்பாச்சி, iQube இன்னும் பல. போன்: 082173 06680.',
    tagline: 'TVS டூ-வீலர், டெஸ்ட் ரைடு மற்றும் சர்வீஸ். முதன்மை ஷோரூம் ஆனேக்கல்–ஓசூர் சாலையில்.',
    nav: { finder: 'உங்க TVS-ஐ தேர்ந்தெடுங்க', costs: 'செலவு, EMI', after: 'தேர்ந்தெடுத்த பின்', service: 'சர்வீஸ்', visit: 'ஷோரூம்கள்', faq: 'கேள்விகள்' },
    open: 'இப்போ ஓபன்',
    closed: 'இப்போ க்ளோஸ்',
    opensAt: 'ஓபன்',
    closesAt: 'க்ளோஸ்',
    call: 'போன் பண்ணுங்க',
    whatsapp: 'வாட்ஸ்அப்',
    directions: 'வழி காட்டுங்க',
    bookRide: 'டெஸ்ட் ரைடு புக் பண்ணுங்க',
    askPrice: 'இன்னைக்கு விலை கேளுங்க',
    strip: [
      { v: '90 லட்சம்+*', l: 'இந்தியாவில் விற்ற Jupiter' },
      { v: '70 km/l*', l: 'Sport மைலேஜ், ஓனர்கள் சொல்வது' },
      { v: '5 வருஷம்*', l: 'ஸ்டாண்டர்ட் வாரண்டி' },
      { v: '95%', l: 'அதிகபட்ச ஃபைனான்ஸ், அப்ரூவல் கிடைச்சா' }
    ],
    closing: 'எங்ககிட்ட பேசுங்க',
    uses: { commute: 'தினசரி வேலைக்கு', load: 'வயல், கடை, லோடு', college: 'காலேஜ், வீக்எண்ட்', family: 'குடும்பம், சின்னச் சின்ன வேலை', delivery: 'நாள் முழுக்க டெலிவரி' },
    finder: {
      title: 'உங்க டிவிஎஸ்-⁠ஐ கண்டுபிடிங்க',
      bodyQ: 'ஸ்கூட்டரா, பைக்கா?',
      body: { scooter: 'ஸ்கூட்டர்', bike: 'பைக்', any: 'எதுவானாலும்' },
      powerQ: 'பெட்ரோலா, எலக்ட்ரிக்கா?',
      power: { petrol: 'பெட்ரோல்', electric: 'எலக்ட்ரிக்', any: 'இன்னும் தெரியல' },
      from: 'எக்ஸ்-ஷோரூம் ஆரம்ப விலை',
      testRide: 'டெஸ்ட் ரைடு புக் பண்ணுங்க'
    },
    range: {
      title: 'டிவிஎஸ் மாடல்கள்',
      engine: 'எஞ்சின் / பேட்டரி',
      economy: 'சராசரி மைலேஜ் / ரேஞ்ச்',
      note: 'இவை 27 நவம்பர் 2026 அன்று பொது விலைப் பட்டியல்களில் உள்ள பெங்களூரு ஆரம்ப எக்ஸ்-ஷோரூம் விலைகள் (தோராயம்), அடிக்கடி மாறும். விவரங்கள் tvsmotor.com-இல் இருந்து. ஆன்-ரோடு விலையில் ரெஜிஸ்ட்ரேஷன், ரோடு டேக்ஸ், இன்சூரன்ஸ் சேரும். ரேஞ்ச் TVS சொல்லும் எண்; மைலேஜ் சராசரி எண். இன்னைக்கு முழு விவரம் கேளுங்க.',
      premium: 'Apache RTR 310, Apache RR 310, Apache RTX, Ntorq 150, TVS X பொதுவா ஆர்டர் பண்ணி தான் வரும். டெலிவரி டைம் எங்ககிட்ட கேளுங்க.'
    },
    costs: {
      km: 'ஒரு நாளைக்கு எத்தனை km',
      petrolPrice: 'பெட்ரோல், லிட்டருக்கு ₹',
      power: 'கரண்ட், யூனிட்டுக்கு ₹',
      perMonth: 'மாதத்துக்கு',
      emi: 'உங்கள் மாத EMI',
      down: 'டவுன் பேமெண்ட், ₹',
      months: 'மாதங்கள்',
      rate: 'வட்டி, ஆண்டுக்கு %',
      loan: 'கடன் தொகை',
      interest: 'மொத்த வட்டி',
      emiNote: 'கடைசி வட்டி, சார்ஜ், தகுதி எல்லாம் லோன் தர்றவங்க முடிவு பண்ணுவாங்க. TVS Credit ஆன்-ரோடு விலையில் 95% வரை, 12 முதல் 60 மாசம் வரை கடன் தருது, அப்ரூவல் கிடைச்சா. 15% கணக்கு பெட்ரோல் மாடல்களுக்கு. எலக்ட்ரிக் ஆன்-ரோடு விலை கேளுங்க.'
    },
    after: {
      title: 'தேர்ந்தெடுத்த பின்',
      intro: 'டெஸ்ட் ரைடு முதல் நம்பர் பிளேட் வரை ஒவ்வொரு படியும், என்ன கொண்டு வரணும்னும் இங்க இருக்கு.',
      steps: [
        { title: 'டெஸ்ட் ரைடு', body: 'டெஸ்ட் ரைடுக்கு எந்த டைம் சரின்னு எங்ககிட்ட கேளுங்க. டிரைவிங் லைசென்ஸ் எடுத்துட்டு வாங்க.' },
        { title: 'விலை மற்றும் ஃபைனான்ஸ்', body: 'ஆன்-ரோடு முழு கணக்கு கேளுங்க: எக்ஸ்-ஷோரூம் விலை, ரெஜிஸ்ட்ரேஷன், ரோடு டேக்ஸ், இன்சூரன்ஸ், நீங்க தேர்வு பண்ற ஆக்சஸரீஸ். EMI, பழைய வண்டி எக்ஸ்சேஞ்ச் பத்தியும் கேளுங்க.' },
        { title: 'புக்கிங் மற்றும் ஆவணங்கள்', body: 'ஆதார், பான், ரெண்டு போட்டோ எடுத்துட்டு வாங்க. லோன் வேணும்னா பேங்க் டீடெயில்ஸ், அட்ரஸ் ப்ரூஃப் கூட கேட்கலாம்.' },
        { title: 'டெலிவரி நாள்', body: 'வண்டியை பொதுவா சாவி, சர்வீஸ் புக், இன்வாய்ஸோட கையில் தருவோம். உங்களுக்கு எந்த நாள், எந்த நேரம் சரின்னு கேளுங்க, வண்டி பூஜைக்கு குடும்பத்தோட வரலாமான்னும் கேளுங்க.' },
        { title: 'ரெஜிஸ்ட்ரேஷன் மற்றும் நம்பர் பிளேட்', body: 'ரெஜிஸ்ட்ரேஷனும் ஹை-செக்யூரிட்டி நம்பர் பிளேட்டும் பொதுவா நாங்களே பார்த்துக்குவோம், எப்போ ரெடின்னு சொல்றோம். RC அப்புறம் வரும்.' },
        { title: 'ஃப்ரீ சர்வீஸ்', body: 'சர்வீஸ் புக்கை பத்திரமா வச்சுக்கோங்க, ஃப்ரீ சர்வீஸ் விதிகள் அதுல இருக்கும். ஒவ்வொரு சர்வீஸையும் வாட்ஸ்அப்பில் புக் பண்ணுங்க, அதுல என்னென்ன அடங்கும்னு கேளுங்க.' }
      ]
    },
    service: {
      title: 'சர்வீஸ் மற்றும் ரிப்பேர்',
      body: 'வாட்ஸ்அப்பில் சர்வீஸ் புக் பண்ணுங்க. மாடல், வண்டி நம்பர் சொல்லுங்க. டைமும் தோராய செலவும் எங்களிடம் கேளுங்க.',
      book: 'சர்வீஸ் புக் பண்ணுங்க'
    },
    visit: {
      hours: 'நேரம்',
      photo: 'ஆனேக்கல்–ஓசூர் சாலையில் உள்ள ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ் ஷோரூம்'
    },
    faq: {
      title: 'நீங்க கேட்கும் கேள்விகள்',
      items: [
        { q: 'ஆன்-ரோடு விலையில் என்னென்ன இருக்கு? எக்ஸ்-ஷோரூம் விலையைவிட ஏன் அதிகம்?', a: 'எக்ஸ்-ஷோரூம் விலையோட RTO ரெஜிஸ்ட்ரேஷன், ரோடு டேக்ஸ், இன்சூரன்ஸ் சேர்ந்தது தான் ஆன்-ரோடு விலை. ஆக்சஸரீஸ், எக்ஸ்டெண்டட் வாரண்டி வேணும்னா மட்டும். இந்த பேஜ்ல இருக்கிற EMI கால்குலேட்டர் பெட்ரோல் மாடலுக்கு சுமார் 15% அதிகம்னு கணக்கு போடுது. உங்க மாடலுக்கு முழு விவரம் கேளுங்க.' },
        { q: 'சம்பள சிலிப் இல்லாம லோன் கிடைக்குமா? நான் விவசாயி / சுயதொழில் செய்றவன்.', a: 'எங்களிடம் கேளுங்க. லோன் முடிவு பண்றது லெண்டர். பொதுவா ஐடி, அட்ரஸ் ப்ரூஃப், பேங்க் டீடெயில்ஸ் கேட்பாங்க. நீங்க என்ன தொழில் பண்றீங்கன்னு சொல்லுங்க, வர்றதுக்கு முன்னாடியே லெண்டர் என்ன கேட்கலாம்னு செக் பண்றோம். TVS Credit ஆன்-ரோடு விலையில் 95% வரை தருது, அப்ரூவல் கிடைச்சா.' },
        { q: 'பழைய வண்டி எக்ஸ்சேஞ்ச் எப்படி நடக்கும்?', a: 'வண்டியையும் RC-யையும் கொண்டு வாங்க. பொதுவா நாங்க செக் பண்ணி, புது டிவிஎஸ்-க்கு எக்ஸ்சேஞ்ச்ல எவ்வளவு கிடைக்கும்னு சொல்றோம். முதல்ல வாட்ஸ்அப்பில் கேட்டா ஒரு ஐடியா கிடைக்கும்.' },
        { q: 'தினசரி கிலோமீட்டருக்கு பெட்ரோலா, எலக்ட்ரிக்கா?', a: 'நீங்க எவ்வளவு ஓட்டுறீங்க, பெட்ரோல், கரண்ட் விலை என்னங்கறதைப் பொறுத்தது. இந்த பேஜ்ல இருக்கிற ரன்னிங் காஸ்ட் கால்குலேட்டர்ல உங்க தினசரி கிலோமீட்டரைப் போட்டு ஒப்பிடுங்க. iQube, Orbiter, எலக்ட்ரிக்குக்கான ரோடு டேக்ஸ் பத்தி எங்களிடம் கேளுங்க.' },
        { q: 'நம்பர் பிளேட், RC எத்தனை நாள்ல வரும்?', a: 'புக் பண்ணும்போது தேதி கேளுங்க. பொதுவா RTO ரெஜிஸ்ட்ரேஷன், ஹை-செக்யூரிட்டி நம்பர் பிளேட்டை நாங்களே பார்த்துக்குறோம், எது எப்ப ரெடின்னு சொல்றோம். RC அதுக்கப்புறம் வரும்.' },
        { q: 'ஃப்ரீ சர்வீஸ்ல என்னென்ன இருக்கும், எப்போ?', a: 'ஃப்ரீ சர்வீஸ் விதிமுறைகள் உங்க சர்வீஸ் புக்ல இருக்கு. ஒவ்வொரு சர்வீஸுக்கும் வாட்ஸ்அப்பில் மாடல், ரெஜிஸ்ட்ரேஷன் நம்பர் சொல்லி புக் பண்ணுங்க. என்னென்ன இருக்கும், எப்ப வரணும்னு எங்களிடம் கேளுங்க.' },
        { q: 'நான் தமிழ்நாடு பக்கம், ஓசூர் அருகே இருக்கிறேன். இங்கே வாங்கலாமா?', a: 'வாங்கலாம். கர்நாடகால ரெஜிஸ்டர் பண்ண பொதுவா கர்நாடகா அட்ரஸ் ப்ரூஃப் வேணும். வர்றதுக்கு முன்னாடி ஒரு போன் பண்ணுங்க, உங்களுக்கு என்ன பொருந்தும்னு செக் பண்ணிச் சொல்றோம்.' },
        { q: 'டெலிவரி அன்னிக்கு என்னென்ன செக் பண்ணணும்?', a: 'பொதுவா சாவி, சர்வீஸ் புக், இன்வாய்ஸ் கிடைக்கும். புக் பண்ண மாடல், கலர் சரியா இருக்கான்னு பாருங்க, பகல் வெளிச்சத்துல வண்டியை ஒரு தடவை பாருங்க, லைட், ஹாரன், பிரேக் காட்டச் சொல்லுங்க. பூஜைக்கு குடும்பத்தோட வரலாமான்னும் கேளுங்க.' }
      ]
    },
    footer: {
      trademark: 'TVS, TVS லோகோ மற்றும் மாடல் பெயர்கள் TVS Motor Company Ltd.-இன் வர்த்தக முத்திரைகள். தயாரிப்புப் படங்கள் TVS Motor Company-க்குச் சொந்தமானவை.',
      preview: 'இது டிசைன் ப்ரிவ்யூ மட்டும். முகவரி, போன், நேரம், விலை, ஆஃபர், TVS டீலர் நிலையை ஷோரூம் கன்ஃபர்ம் பண்ணணும். நவம்பர் 2026.'
    }
  }
};
