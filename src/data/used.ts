import type { Lang } from './i18n';

export type Kind = 'bike' | 'scooter' | 'moped';
export type Band = 'u30' | 'b30' | 'o60';

export interface UsedBike {
  id: string;
  make: string;
  model: string;
  kind: Kind;
  year: number;
  km: number;
  owner: number;
  reg: 'KA' | 'TN';
  price: number;
  status: 'available' | 'reserved' | 'sold';
  added: string;
}

export const stockIsSample = true;

export const stock: UsedBike[] = [
  { id: 'sv101', make: 'TVS', model: 'Jupiter', kind: 'scooter', year: 2019, km: 28400, owner: 1, reg: 'KA', price: 52000, status: 'available', added: '2026-11-27' },
  { id: 'sv102', make: 'Honda', model: 'Activa 5G', kind: 'scooter', year: 2018, km: 34100, owner: 2, reg: 'KA', price: 45000, status: 'available', added: '2026-11-26' },
  { id: 'sv103', make: 'TVS', model: 'Apache RTR 160 4V', kind: 'bike', year: 2020, km: 21500, owner: 1, reg: 'KA', price: 78000, status: 'reserved', added: '2026-11-25' },
  { id: 'sv104', make: 'Hero', model: 'Splendor Plus', kind: 'bike', year: 2017, km: 41200, owner: 2, reg: 'TN', price: 32000, status: 'available', added: '2026-11-24' },
  { id: 'sv105', make: 'Bajaj', model: 'Pulsar 150', kind: 'bike', year: 2016, km: 52300, owner: 2, reg: 'KA', price: 38000, status: 'available', added: '2026-11-22' },
  { id: 'sv106', make: 'TVS', model: 'XL100 Heavy Duty', kind: 'moped', year: 2021, km: 12800, owner: 1, reg: 'KA', price: 36000, status: 'available', added: '2026-11-21' },
  { id: 'sv107', make: 'TVS', model: 'NTorq 125', kind: 'scooter', year: 2022, km: 9600, owner: 1, reg: 'KA', price: 74000, status: 'available', added: '2026-11-20' },
  { id: 'sv108', make: 'Hero', model: 'HF Deluxe', kind: 'bike', year: 2015, km: 60400, owner: 3, reg: 'KA', price: 22000, status: 'available', added: '2026-11-18' },
  { id: 'sv109', make: 'Yamaha', model: 'FZ-S', kind: 'bike', year: 2019, km: 26000, owner: 1, reg: 'TN', price: 68000, status: 'available', added: '2026-11-16' },
  { id: 'sv110', make: 'Suzuki', model: 'Access 125', kind: 'scooter', year: 2016, km: 38900, owner: 2, reg: 'KA', price: 29000, status: 'available', added: '2026-11-14' }
];

export const perYear = (b: UsedBike) => {
  const [y, m] = b.added.split('-').map(Number);
  const age = Math.max(0.5, y + (m - 1) / 12 - (b.year + 0.5));
  return Math.round(b.km / age / 100) * 100;
};

export const bandOf = (price: number): Band => (price < 30000 ? 'u30' : price <= 60000 ? 'b30' : 'o60');

export type TrustPage = 'home' | 'bikes' | 'sell' | 'papers' | 'visit' | 'loan' | 'first' | 'work';

const segs: Record<TrustPage, string> = { home: '', bikes: 'bikes/', sell: 'sell/', papers: 'papers/', visit: 'visit/', loan: 'loan/', first: 'first-bike/', work: 'bike-for-work/' };

export const tPath = (lang: Lang, page: TrustPage) => `${lang === 'en' ? '' : `/${lang}`}/${segs[page]}`;

export const bikeSlug = (b: UsedBike) => `${b.make}-${b.model}-${b.year}-${b.id}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const bikePath = (lang: Lang, b: UsedBike) => `${tPath(lang, 'bikes')}${bikeSlug(b)}/`;

type Item = { t: string; d: string };

export interface UsedCopy {
  nav: string;
  title: string;
  description: string;
  brand: string;
  heroTitle: string;
  heroLede: string;
  askStock: string;
  stockTitle: string;
  stockLede: string;
  sample: string;
  budgetLabel: string;
  kindLabel: string;
  bands: Record<Band | 'all', string>;
  kinds: Record<Kind | 'all', string>;
  owner: (n: number) => string;
  reg: Record<'KA' | 'TN', string>;
  km: string;
  available: string;
  empty: string;
  wantTitle: string;
  wantBody: string;
  wantCta: string;
  checksTitle: string;
  checksLede: string;
  checks: Item[];
  papersTitle: string;
  papersLede: string;
  papers: (Item & { who: string })[];
  papersNote: string;
  borderNote: string;
  sellTitle: string;
  sellLede: string;
  sellList: string[];
  sellCta: string;
  newTvs: string;
  loanTitle: string;
  loanBody: string;
  loanCta: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  visitTitle: string;
  mapBody: string;
  photoSoon: string;
  teaserTitle: string;
  teaserBody: string;
  teaserAll: string;
  teaserSell: string;
  wa: { stock: string; bike: string; want: string; sell: string; loan: string };
}

export const usedCopy: Record<Lang, UsedCopy> = {
  en: {
    nav: 'Second-hand bikes',
    title: 'Second-hand bikes and scooters in Anekal | Trust Sri Venkateshwara Motors',
    description: 'Second-hand bikes, scooters and mopeds of every make in Anekal. See the bike, ride it, and check every paper before you pay. Sell or exchange your old bike on WhatsApp.',
    brand: 'Trust Sri Venkateshwara Motors · pre-owned two-wheelers',
    heroTitle: 'See it. Ride it. Take it home.',
    heroLede: 'Second-hand bikes, scooters and mopeds of every make on Chandapura–Anekal Road, with the RC, loan and insurance papers ready to look at before you pay.',
    askStock: "Ask what's in today",
    stockTitle: 'Bikes in stock, with km and owners',
    stockLede: 'Asking prices, open to a fair talk. Stock changes every few days, so ask on WhatsApp before you come.',
    sample: 'Sample listings for this preview. The real stock list goes here.',
    budgetLabel: 'Budget',
    kindLabel: 'Type',
    bands: { all: 'Any budget', u30: 'Under ₹30,000', b30: '₹30,000 to ₹60,000', o60: 'Above ₹60,000' },
    kinds: { all: 'All', bike: 'Bikes', scooter: 'Scooters', moped: 'Mopeds' },
    owner: (n) => ['', '1st owner', '2nd owner', '3rd owner'][n] ?? `${n}th owner`,
    reg: { KA: 'Karnataka number', TN: 'Tamil Nadu number' },
    km: 'km',
    available: 'Is it still available?',
    empty: 'Nothing in this budget and type right now.',
    wantTitle: 'Don’t see your model? Tell us.',
    wantBody: 'Tell us the model and budget. We will message you when one comes in.',
    wantCta: 'Tell us what you want',
    checksTitle: 'Six checks before you pay',
    checksLede: "Do these on any second-hand bike, ours or anyone's. Ask us to show you each one.",
    checks: [
      { t: 'Chassis and engine numbers match the RC', d: 'Both are stamped on the bike. Read them against the RC card, digit by digit.' },
      { t: 'The RC is active, in the seller’s name', d: 'Look the number up on Vahan (parivahan.gov.in). The owner name should match the person selling.' },
      { t: 'No loan left on it', d: 'If the RC names a bank, the transfer needs the bank’s NOC and Form 35 first.' },
      { t: 'No unpaid fines', d: 'Pending e-challans stay with the vehicle, not the old owner. Check before you sign.' },
      { t: 'The kilometres fit the bike', d: 'Compare the odometer with service bills and with wear on the grips, pegs and seat.' },
      { t: 'Ride it, and let a mechanic look', d: 'Cold start, brakes, clutch, chain and tyres. Ask our workshop to look it over with you.' }
    ],
    papersTitle: 'Paperwork: before, on the day, after',
    papersLede: 'The bike is yours on the day; the RC moves to your name only once the transfer is filed. This is the order it happens in.',
    papers: [
      { t: 'Before you pay', who: 'We show you', d: 'The RC, insurance, pollution certificate and service record. If the bike had a loan, the bank’s NOC.' },
      { t: 'On the day', who: 'Both sign', d: 'The seller signs Form 29, you sign Form 30, and you take a delivery note. Bring your ID and address proof.' },
      { t: 'After', who: 'Ask us to file', d: 'The transfer is filed with the RTO and the insurance is moved to your name. The new RC comes by post.' }
    ],
    papersNote: 'Ask us to write down who files the transfer and by which date, and keep that note with the delivery papers.',
    borderNote: 'Bike on a Tamil Nadu number, like a Hosur registration? It needs a NOC from the Tamil Nadu RTO (Form 28) before it moves to Karnataka. Ask us how long that takes.',
    sellTitle: 'Sell or exchange your bike on WhatsApp',
    sellLede: 'Send these on WhatsApp and we will come back with a price. Take the money, or put it towards a second-hand bike or a new TVS.',
    sellList: ['Make, model and year', 'Kilometres on the meter', 'How many owners', 'A photo of the bike and of the RC', 'Whether a loan is still running'],
    sellCta: "Send my bike's details",
    newTvs: 'Exchange for a new TVS',
    loanTitle: 'Second-hand bike loan: what to bring',
    loanBody: 'Lenders usually fund bikes up to about five years old, against a down payment. Bring ID, address proof and income proof, and ask us which lenders work with us.',
    loanCta: 'Ask about a loan',
    faqTitle: 'Questions before you buy',
    faq: [
      { q: 'Do you sell only TVS?', a: 'No. You will find bikes, scooters and mopeds of most makes. Ask on WhatsApp for what is in today.' },
      { q: 'Can I take a test ride?', a: 'Ask us when you visit, and bring your driving licence so you can ride it yourself.' },
      { q: 'Is there a warranty?', a: 'Ask us which bikes carry one, what it covers and for how long, and get the answer in writing.' },
      { q: 'How long until the RC is in my name?', a: 'It depends on the RTO. Ask us for the date we file it and keep the receipt.' }
    ],
    visitTitle: 'Come see the bike. Check the papers.',
    mapBody: 'On Chandapura–Anekal Road in Kavalahosahalli, about 2 km north of the TVS showroom. Look for the Trama Club sign; we are on the ground floor.',
    photoSoon: 'Showroom photos coming soon',
    teaserTitle: 'Second-hand bikes. Papers shown first.',
    teaserBody: 'Trust Sri Venkateshwara Motors sells second-hand scooters, bikes and mopeds of every make, with the paperwork shown before you pay.',
    teaserAll: 'See second-hand bikes',
    teaserSell: 'Sell or exchange your bike',
    wa: {
      stock: "Hi, what second-hand bikes do you have in today?\nBudget:\nBike or scooter:\n(web: used-stock)",
      bike: 'Hi, is the {bike} ({year}, {km} km, {price}) still available?\n(web: used-bike)',
      want: "Hi, I'm looking for a second-hand two-wheeler.\nModel:\nBudget:\nPlease message me when one comes in.\n(web: used-want)",
      sell: "Hi, I'd like to sell or exchange my two-wheeler.\nMake and model:\nYear:\nKm:\nOwners:\nLoan running: Yes / No\n(I'll send photos of the bike and RC.)\n(web: used-sell)",
      loan: "Hi, I'd like a loan on a second-hand bike.\nBike I like:\nDown payment I can make:\nI am salaried / self-employed / a farmer\n(web: used-loan)"
    }
  },
  kn: {
    nav: 'ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್',
    title: 'ಆನೇಕಲ್‌ನಲ್ಲಿ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್, ಸ್ಕೂಟರ್ | ಟ್ರಸ್ಟ್ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್',
    description: 'ಆನೇಕಲ್‌ನಲ್ಲಿ ಎಲ್ಲಾ ಕಂಪನಿಗಳ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್, ಸ್ಕೂಟರ್, ಮೊಪೆಡ್. ಗಾಡಿ ನೋಡಿ, ಓಡಿಸಿ, ಹಣ ಕೊಡುವ ಮೊದಲು ಎಲ್ಲಾ ದಾಖಲೆ ಪರಿಶೀಲಿಸಿ. ಹಳೆಯ ಗಾಡಿ ಮಾರಲು ಅಥವಾ ಎಕ್ಸ್‌ಚೇಂಜ್‌ಗೆ ವಾಟ್ಸಾಪ್ ಮಾಡಿ.',
    brand: 'ಟ್ರಸ್ಟ್ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್ · ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಟೂ-ವೀಲರ್',
    heroTitle: 'ನೋಡಿ. ಓಡಿಸಿ. ಮನೆಗೆ ತಗೊಂಡು ಹೋಗಿ.',
    heroLede: 'ಚಂದಾಪುರ–ಆನೇಕಲ್ ರಸ್ತೆಯಲ್ಲಿ ಎಲ್ಲಾ ಕಂಪನಿಗಳ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್, ಸ್ಕೂಟರ್, ಮೊಪೆಡ್. ಹಣ ಕೊಡುವ ಮೊದಲು ಆರ್‌ಸಿ, ಲೋನ್, ಇನ್ಶೂರೆನ್ಸ್ ಪೇಪರ್ಸ್ ನೋಡಬಹುದು.',
    askStock: 'ಇಂದು ಏನಿದೆ ಕೇಳಿ',
    stockTitle: 'ಸ್ಟಾಕ್‌ನಲ್ಲಿರುವ ಗಾಡಿಗಳು, ಕಿಮೀ ಮತ್ತು ಓನರ್ ವಿವರ ಸಹಿತ',
    stockLede: 'ಹೇಳಿದ ಬೆಲೆ, ಮಾತಾಡಿ ನಿರ್ಧರಿಸಬಹುದು. ಸ್ಟಾಕ್ ಕೆಲವು ದಿನಕ್ಕೊಮ್ಮೆ ಬದಲಾಗುತ್ತದೆ, ಬರುವ ಮೊದಲು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ.',
    sample: 'ಇವು ಪ್ರಿವ್ಯೂಗಾಗಿ ಮಾದರಿ ಗಾಡಿಗಳು. ನಿಜವಾದ ಸ್ಟಾಕ್ ಪಟ್ಟಿ ಇಲ್ಲಿ ಬರುತ್ತದೆ.',
    budgetLabel: 'ಬಜೆಟ್',
    kindLabel: 'ಗಾಡಿ ವಿಧ',
    bands: { all: 'ಯಾವುದೇ ಬಜೆಟ್', u30: '₹30,000 ಒಳಗೆ', b30: '₹30,000 ರಿಂದ ₹60,000', o60: '₹60,000 ಮೇಲೆ' },
    kinds: { all: 'ಎಲ್ಲಾ', bike: 'ಬೈಕ್', scooter: 'ಸ್ಕೂಟರ್', moped: 'ಮೊಪೆಡ್' },
    owner: (n) => `${n}ನೇ ಓನರ್`,
    reg: { KA: 'ಕರ್ನಾಟಕ ನಂಬರ್', TN: 'ತಮಿಳುನಾಡು ನಂಬರ್' },
    km: 'ಕಿಮೀ',
    available: 'ಈ ಗಾಡಿ ಇನ್ನೂ ಇದೆಯಾ?',
    empty: 'ಈ ಬಜೆಟ್ ಮತ್ತು ವಿಧದಲ್ಲಿ ಈಗ ಗಾಡಿ ಇಲ್ಲ.',
    wantTitle: 'ನಿಮ್ಮ ಮಾಡೆಲ್ ಕಾಣ್ತಿಲ್ವಾ? ನಮಗೆ ಹೇಳಿ',
    wantBody: 'ಮಾಡೆಲ್ ಮತ್ತು ಬಜೆಟ್ ಹೇಳಿ. ಗಾಡಿ ಬಂದಾಗ ನಾವು ಮೆಸೇಜ್ ಮಾಡುತ್ತೇವೆ.',
    wantCta: 'ಬೇಕಾದ ಗಾಡಿ ಹೇಳಿ',
    checksTitle: 'ಹಣ ಕೊಡುವ ಮೊದಲು ಆರು ಚೆಕ್',
    checksLede: 'ಯಾವುದೇ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಗಾಡಿಗೆ ಇವನ್ನು ಮಾಡಿ, ನಮ್ಮದಾಗಲಿ ಬೇರೆಯವರದಾಗಲಿ. ಪ್ರತಿಯೊಂದನ್ನೂ ತೋರಿಸಲು ನಮ್ಮನ್ನು ಕೇಳಿ.',
    checks: [
      { t: 'ಚಾಸಿ, ಎಂಜಿನ್ ನಂಬರ್ RC ಜೊತೆ ಹೊಂದಬೇಕು', d: 'ಎರಡೂ ಗಾಡಿಯ ಮೇಲೆ ಕೆತ್ತಿರುತ್ತವೆ. RC ಕಾರ್ಡ್ ಜೊತೆ ಒಂದೊಂದು ಅಂಕಿ ಹೋಲಿಸಿ.' },
      { t: 'RC ಆಕ್ಟಿವ್ ಆಗಿದೆ, ಮಾರುವವರ ಹೆಸರಲ್ಲಿದೆ', d: 'ವಾಹನ್‌ನಲ್ಲಿ (parivahan.gov.in) ನಂಬರ್ ನೋಡಿ. ಓನರ್ ಹೆಸರು ಮಾರುವವರ ಹೆಸರೇ ಆಗಿರಬೇಕು.' },
      { t: 'ಲೋನ್ ಬಾಕಿ ಇಲ್ಲ', d: 'RC ಮೇಲೆ ಬ್ಯಾಂಕ್ ಹೆಸರಿದ್ದರೆ, ಟ್ರಾನ್ಸ್‌ಫರ್‌ಗೆ ಮೊದಲು ಬ್ಯಾಂಕ್ NOC ಮತ್ತು ಫಾರ್ಮ್ 35 ಬೇಕು.' },
      { t: 'ದಂಡ ಬಾಕಿ ಇಲ್ಲ', d: 'ಬಾಕಿ ಇ-ಚಲನ್ ಗಾಡಿಯ ಜೊತೆಯೇ ಇರುತ್ತದೆ, ಹಳೆಯ ಓನರ್ ಜೊತೆ ಅಲ್ಲ. ಸಹಿ ಮಾಡುವ ಮೊದಲು ನೋಡಿ.' },
      { t: 'ಕಿಲೋಮೀಟರ್ ಗಾಡಿಗೆ ಹೊಂದುತ್ತದೆ', d: 'ಓಡೋಮೀಟರ್ ಅನ್ನು ಸರ್ವಿಸ್ ಬಿಲ್‌ಗಳ ಜೊತೆ, ಹ್ಯಾಂಡಲ್ ಗ್ರಿಪ್, ಫುಟ್‌ರೆಸ್ಟ್, ಸೀಟ್ ಸವೆತದ ಜೊತೆ ಹೋಲಿಸಿ.' },
      { t: 'ಓಡಿಸಿ ನೋಡಿ, ಮೆಕ್ಯಾನಿಕ್‌ಗೆ ತೋರಿಸಿ', d: 'ಕೋಲ್ಡ್ ಸ್ಟಾರ್ಟ್, ಬ್ರೇಕ್, ಕ್ಲಚ್, ಚೈನ್, ಟೈರ್. ನಮ್ಮ ವರ್ಕ್‌ಶಾಪ್‌ಗೆ ನಿಮ್ಮ ಜೊತೆ ನೋಡಲು ಹೇಳಿ.' }
    ],
    papersTitle: 'ಪೇಪರ್ ವರ್ಕ್: ಮೊದಲು, ಆ ದಿನ, ನಂತರ',
    papersLede: 'ಗಾಡಿ ಅವತ್ತೇ ನಿಮ್ಮದು; RC ನಿಮ್ಮ ಹೆಸರಿಗೆ ಬರುವುದು ಟ್ರಾನ್ಸ್‌ಫರ್ ಫೈಲ್ ಆದ ಮೇಲೆ. ಇದು ನಡೆಯುವ ಕ್ರಮ.',
    papers: [
      { t: 'ಹಣ ಕೊಡುವ ಮೊದಲು', who: 'ನಾವು ತೋರಿಸುತ್ತೇವೆ', d: 'RC, ಇನ್ಶೂರೆನ್ಸ್, ಪೊಲ್ಯೂಷನ್ ಸರ್ಟಿಫಿಕೇಟ್, ಸರ್ವಿಸ್ ರೆಕಾರ್ಡ್. ಗಾಡಿಗೆ ಲೋನ್ ಇದ್ದಿದ್ದರೆ ಬ್ಯಾಂಕ್ NOC.' },
      { t: 'ಅವತ್ತು', who: 'ಇಬ್ಬರೂ ಸಹಿ', d: 'ಮಾರುವವರು ಫಾರ್ಮ್ 29, ನೀವು ಫಾರ್ಮ್ 30ಗೆ ಸಹಿ ಮಾಡುತ್ತೀರಿ, ಡೆಲಿವರಿ ನೋಟ್ ತಗೊಳ್ಳಿ. ID ಮತ್ತು ವಿಳಾಸದ ದಾಖಲೆ ತನ್ನಿ.' },
      { t: 'ನಂತರ', who: 'ಫೈಲ್ ಮಾಡಲು ನಮ್ಮನ್ನು ಕೇಳಿ', d: 'RTOನಲ್ಲಿ ಟ್ರಾನ್ಸ್‌ಫರ್ ಫೈಲ್ ಆಗುತ್ತದೆ, ಇನ್ಶೂರೆನ್ಸ್ ನಿಮ್ಮ ಹೆಸರಿಗೆ ಬರುತ್ತದೆ. ಹೊಸ RC ಪೋಸ್ಟ್‌ನಲ್ಲಿ ಬರುತ್ತದೆ.' }
    ],
    papersNote: 'ಟ್ರಾನ್ಸ್‌ಫರ್ ಯಾರು, ಯಾವ ದಿನದೊಳಗೆ ಫೈಲ್ ಮಾಡ್ತಾರೆ ಅಂತ ಬರೆದು ಕೊಡಲು ಕೇಳಿ, ಆ ಚೀಟಿಯನ್ನು ಡೆಲಿವರಿ ದಾಖಲೆಗಳ ಜೊತೆ ಇಟ್ಟುಕೊಳ್ಳಿ.',
    borderNote: 'ತಮಿಳುನಾಡು ನಂಬರ್ ಗಾಡಿ, ಉದಾ. ಹೊಸೂರು ರಿಜಿಸ್ಟ್ರೇಷನ್? ಕರ್ನಾಟಕಕ್ಕೆ ಬರಲು ತಮಿಳುನಾಡು RTO NOC (ಫಾರ್ಮ್ 28) ಮೊದಲು ಬೇಕು. ಎಷ್ಟು ದಿನ ಆಗುತ್ತದೆ ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ.',
    sellTitle: 'ನಿಮ್ಮ ಗಾಡಿ ಮಾರಿ ಅಥವಾ ಎಕ್ಸ್‌ಚೇಂಜ್ ಮಾಡಿ, ವಾಟ್ಸಾಪ್‌ನಲ್ಲೇ',
    sellLede: 'ಇವನ್ನು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳಿಸಿ, ನಾವು ಬೆಲೆ ಹೇಳುತ್ತೇವೆ. ಹಣ ತಗೊಳ್ಳಿ, ಅಥವಾ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಗಾಡಿ ಅಥವಾ ಹೊಸ TVSಗೆ ಹಾಕಿ.',
    sellList: ['ಕಂಪನಿ, ಮಾಡೆಲ್, ವರ್ಷ', 'ಮೀಟರ್‌ನಲ್ಲಿರುವ ಕಿಲೋಮೀಟರ್', 'ಎಷ್ಟು ಓನರ್‌ಗಳು', 'ಗಾಡಿ ಮತ್ತು RC ಫೋಟೋ', 'ಲೋನ್ ಇನ್ನೂ ಇದೆಯಾ'],
    sellCta: 'ನನ್ನ ಗಾಡಿ ವಿವರ ಕಳಿಸಿ',
    newTvs: 'ಹೊಸ TVSಗೆ ಎಕ್ಸ್‌ಚೇಂಜ್',
    loanTitle: 'ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್ ಲೋನ್: ಏನು ತರಬೇಕು',
    loanBody: 'ಸಾಮಾನ್ಯವಾಗಿ ಸುಮಾರು ಐದು ವರ್ಷದೊಳಗಿನ ಗಾಡಿಗಳಿಗೆ, ಡೌನ್ ಪೇಮೆಂಟ್ ಜೊತೆ ಲೋನ್ ಸಿಗುತ್ತದೆ. ID, ವಿಳಾಸ, ಆದಾಯದ ದಾಖಲೆ ತನ್ನಿ; ಯಾವ ಫೈನಾನ್ಸ್ ಕಂಪನಿಗಳು ನಮ್ಮ ಜೊತೆ ಇವೆ ಅಂತ ಕೇಳಿ.',
    loanCta: 'ಲೋನ್ ಬಗ್ಗೆ ಕೇಳಿ',
    faqTitle: 'ಕೊಳ್ಳುವ ಮೊದಲು ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು',
    faq: [
      { q: 'TVS ಮಾತ್ರ ಮಾರುತ್ತೀರಾ?', a: 'ಇಲ್ಲ. ಹೆಚ್ಚಿನ ಕಂಪನಿಗಳ ಬೈಕ್, ಸ್ಕೂಟರ್, ಮೊಪೆಡ್ ಸಿಗುತ್ತವೆ. ಇಂದು ಏನಿದೆ ಅಂತ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ.' },
      { q: 'ಟೆಸ್ಟ್ ರೈಡ್ ಮಾಡಬಹುದಾ?', a: 'ಬಂದಾಗ ಕೇಳಿ, ನೀವೇ ಓಡಿಸಲು ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್ ತನ್ನಿ.' },
      { q: 'ವಾರಂಟಿ ಇದೆಯಾ?', a: 'ಯಾವ ಗಾಡಿಗೆ ಇದೆ, ಏನು ಕವರ್ ಆಗುತ್ತದೆ, ಎಷ್ಟು ದಿನ ಅಂತ ಕೇಳಿ, ಉತ್ತರವನ್ನು ಬರಹದಲ್ಲಿ ತಗೊಳ್ಳಿ.' },
      { q: 'RC ನನ್ನ ಹೆಸರಿಗೆ ಬರಲು ಎಷ್ಟು ದಿನ?', a: 'ಅದು RTO ಮೇಲೆ ಅವಲಂಬಿತ. ನಾವು ಫೈಲ್ ಮಾಡುವ ದಿನಾಂಕ ಕೇಳಿ, ರಸೀದಿ ಇಟ್ಟುಕೊಳ್ಳಿ.' }
    ],
    visitTitle: 'ಬನ್ನಿ, ಗಾಡಿ ನೋಡಿ, ಪೇಪರ್ಸ್ ಚೆಕ್ ಮಾಡಿ',
    mapBody: 'ಕಾವಲಹೊಸಹಳ್ಳಿಯ ಚಂದಾಪುರ–ಆನೇಕಲ್ ರಸ್ತೆಯಲ್ಲಿ, TVS ಶೋರೂಂನಿಂದ ಸುಮಾರು 2 ಕಿಮೀ ಉತ್ತರಕ್ಕೆ. ಟ್ರಾಮಾ ಕ್ಲಬ್ ಬೋರ್ಡ್ ನೋಡಿ; ನಾವು ನೆಲ ಮಹಡಿಯಲ್ಲಿದ್ದೇವೆ.',
    photoSoon: 'ಶೋರೂಂ ಫೋಟೋಗಳು ಶೀಘ್ರದಲ್ಲೇ',
    teaserTitle: 'ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್. ಪೇಪರ್ಸ್ ಮೊದಲು ತೋರಿಸ್ತೀವಿ.',
    teaserBody: 'ಟ್ರಸ್ಟ್ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್ ಎಲ್ಲಾ ಕಂಪನಿಗಳ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಸ್ಕೂಟರ್, ಬೈಕ್, ಮೊಪೆಡ್ ಮಾರುತ್ತದೆ; ಹಣ ಕೊಡುವ ಮೊದಲು ದಾಖಲೆ ತೋರಿಸುತ್ತೇವೆ.',
    teaserAll: 'ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಗಾಡಿಗಳನ್ನು ನೋಡಿ',
    teaserSell: 'ನಿಮ್ಮ ಗಾಡಿ ಮಾರಿ ಅಥವಾ ಎಕ್ಸ್‌ಚೇಂಜ್ ಮಾಡಿ',
    wa: {
      stock: 'ನಮಸ್ಕಾರ, ಇಂದು ಯಾವ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಗಾಡಿಗಳಿವೆ?\nಬಜೆಟ್:\nಬೈಕ್ ಅಥವಾ ಸ್ಕೂಟರ್:\n(web: used-stock · ಕನ್ನಡ)',
      bike: 'ನಮಸ್ಕಾರ, {bike} ({year}, {km} km, {price}) ಇನ್ನೂ ಇದೆಯಾ?\n(web: used-bike · ಕನ್ನಡ)',
      want: 'ನಮಸ್ಕಾರ, ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಟೂ-ವೀಲರ್ ಬೇಕು.\nಮಾಡೆಲ್:\nಬಜೆಟ್:\nಗಾಡಿ ಬಂದಾಗ ಮೆಸೇಜ್ ಮಾಡಿ.\n(web: used-want · ಕನ್ನಡ)',
      sell: 'ನಮಸ್ಕಾರ, ನನ್ನ ಟೂ-ವೀಲರ್ ಮಾರಬೇಕು ಅಥವಾ ಎಕ್ಸ್‌ಚೇಂಜ್ ಮಾಡಬೇಕು.\nಕಂಪನಿ, ಮಾಡೆಲ್:\nವರ್ಷ:\nಕಿಮೀ:\nಓನರ್‌ಗಳು:\nಲೋನ್ ಇದೆಯಾ: ಹೌದು / ಇಲ್ಲ\n(ಗಾಡಿ ಮತ್ತು RC ಫೋಟೋ ಕಳಿಸುತ್ತೇನೆ.)\n(web: used-sell · ಕನ್ನಡ)',
      loan: 'ನಮಸ್ಕಾರ, ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಗಾಡಿಗೆ ಲೋನ್ ಬೇಕು.\nಇಷ್ಟವಾದ ಗಾಡಿ:\nಡೌನ್ ಪೇಮೆಂಟ್ ಎಷ್ಟು ಕೊಡಬಹುದು:\nನಾನು ಸಂಬಳದಾರ / ಸ್ವಂತ ಉದ್ಯೋಗ / ರೈತ\n(web: used-loan · ಕನ್ನಡ)'
    }
  },
  ta: {
    nav: 'செகண்ட் ஹேண்ட் பைக்',
    title: 'ஆனேக்கலில் செகண்ட் ஹேண்ட் பைக், ஸ்கூட்டர் | டிரஸ்ட் ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ்',
    description: 'ஆனேக்கலில் எல்லா கம்பெனி செகண்ட் ஹேண்ட் பைக், ஸ்கூட்டர், மொபெட். வண்டியைப் பாருங்க, ஓட்டிப் பாருங்க, பணம் கொடுக்கும் முன் எல்லா ஆவணங்களையும் சரிபாருங்க. பழைய வண்டியை விற்க அல்லது எக்ஸ்சேஞ்ச் செய்ய வாட்ஸ்அப் பண்ணுங்க.',
    brand: 'டிரஸ்ட் ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ் · செகண்ட் ஹேண்ட் டூ-வீலர்',
    heroTitle: 'பாருங்க. ஓட்டுங்க. வீட்டுக்கு எடுத்துட்டுப் போங்க.',
    heroLede: 'சந்தாபுரா–ஆனேக்கல் ரோட்டில் எல்லா கம்பெனி செகண்ட் ஹேண்ட் பைக், ஸ்கூட்டர், மொபெட். பணம் கொடுக்கும் முன் ஆர்சி, லோன், இன்சூரன்ஸ் பேப்பர் பார்க்கலாம்.',
    askStock: 'இன்னைக்கு என்ன இருக்குன்னு கேளுங்க',
    stockTitle: 'ஸ்டாக்ல இருக்கற வண்டிகள், கிமீ, ஓனர் விவரத்தோட',
    stockLede: 'சொல்லும் விலை, பேசி முடிவு பண்ணலாம். ஸ்டாக் சில நாளுக்கு ஒருமுறை மாறும், வரும் முன் வாட்ஸ்அப்பில் கேளுங்க.',
    sample: 'இவை பிரிவ்யூக்கான மாதிரி வண்டிகள். உண்மையான ஸ்டாக் பட்டியல் இங்கே வரும்.',
    budgetLabel: 'பட்ஜெட்',
    kindLabel: 'வண்டி வகை',
    bands: { all: 'எந்த பட்ஜெட்டும்', u30: '₹30,000-க்குள்', b30: '₹30,000 முதல் ₹60,000', o60: '₹60,000-க்கு மேல்' },
    kinds: { all: 'எல்லாம்', bike: 'பைக்', scooter: 'ஸ்கூட்டர்', moped: 'மொபெட்' },
    owner: (n) => `${n}-வது ஓனர்`,
    reg: { KA: 'கர்நாடகா நம்பர்', TN: 'தமிழ்நாடு நம்பர்' },
    km: 'கிமீ',
    available: 'இந்த வண்டி இன்னும் இருக்கா?',
    empty: 'இந்த பட்ஜெட், வகையில இப்போ வண்டி இல்லை.',
    wantTitle: 'உங்க மாடல் இல்லையா? எங்ககிட்ட சொல்லுங்க',
    wantBody: 'மாடலும் பட்ஜெட்டும் சொல்லுங்க. வண்டி வந்ததும் மெசேஜ் பண்றோம்.',
    wantCta: 'வேண்டிய வண்டியைச் சொல்லுங்க',
    checksTitle: 'பணம் கொடுக்கும் முன் ஆறு செக்',
    checksLede: 'எந்த செகண்ட் ஹேண்ட் வண்டிக்கும் இதைச் செய்யுங்க, எங்களுடையதோ வேறு யாருடையதோ. ஒவ்வொன்றையும் காட்டச் சொல்லுங்க.',
    checks: [
      { t: 'சேஸி, இன்ஜின் நம்பர் RC-யுடன் பொருந்தணும்', d: 'இரண்டும் வண்டியில் பொறிக்கப்பட்டிருக்கும். RC கார்டுடன் ஒவ்வொரு எண்ணாக ஒப்பிடுங்க.' },
      { t: 'RC ஆக்டிவ், விற்பவர் பெயரில்', d: 'வாகனில் (parivahan.gov.in) நம்பரைப் பாருங்க. ஓனர் பெயர் விற்பவர் பெயராகவே இருக்கணும்.' },
      { t: 'லோன் பாக்கி இல்லை', d: 'RC-யில் பேங்க் பெயர் இருந்தால், டிரான்ஸ்பருக்கு முன் பேங்க் NOC, ஃபார்ம் 35 வேணும்.' },
      { t: 'அபராதம் பாக்கி இல்லை', d: 'பாக்கி இ-சலான் வண்டியோடுதான் இருக்கும், பழைய ஓனரோடு அல்ல. கையெழுத்துக்கு முன் பாருங்க.' },
      { t: 'கிலோமீட்டர் வண்டிக்குப் பொருந்தணும்', d: 'ஓடோமீட்டரை சர்வீஸ் பில்களோடும், கைப்பிடி, ஃபுட்ரெஸ்ட், சீட் தேய்மானத்தோடும் ஒப்பிடுங்க.' },
      { t: 'ஓட்டிப் பாருங்க, மெக்கானிக்கிடம் காட்டுங்க', d: 'கோல்ட் ஸ்டார்ட், பிரேக், கிளட்ச், செயின், டயர். எங்க வொர்க்ஷாப்பை உங்களோடு பார்க்கச் சொல்லுங்க.' }
    ],
    papersTitle: 'பேப்பர் வேலை: முன்னாடி, அன்னைக்கு, அப்புறம்',
    papersLede: 'வண்டி அன்றே உங்களுடையது; RC உங்க பெயருக்கு வருவது டிரான்ஸ்பர் ஃபைல் ஆன பிறகுதான். நடக்கும் வரிசை இது.',
    papers: [
      { t: 'பணம் கொடுக்கும் முன்', who: 'நாங்க காட்டுவோம்', d: 'RC, இன்சூரன்ஸ், பொல்யூஷன் சர்டிபிகேட், சர்வீஸ் ரெக்கார்டு. வண்டிக்கு லோன் இருந்திருந்தால் பேங்க் NOC.' },
      { t: 'அன்று', who: 'இருவரும் கையெழுத்து', d: 'விற்பவர் ஃபார்ம் 29, நீங்க ஃபார்ம் 30-ல் கையெழுத்திடுவீங்க, டெலிவரி நோட் வாங்கிக்கோங்க. ID, முகவரிச் சான்று கொண்டு வாங்க.' },
      { t: 'பிறகு', who: 'ஃபைல் பண்ணச் சொல்லுங்க', d: 'RTO-வில் டிரான்ஸ்பர் ஃபைல் ஆகும், இன்சூரன்ஸ் உங்க பெயருக்கு மாறும். புது RC போஸ்ட்டில் வரும்.' }
    ],
    papersNote: 'டிரான்ஸ்பரை யார், எந்தத் தேதிக்குள் ஃபைல் பண்ணுவாங்கன்னு எழுதித் தரச் சொல்லுங்க, அந்தச் சீட்டை டெலிவரி ஆவணங்களோடு வெச்சுக்கோங்க.',
    borderNote: 'தமிழ்நாடு நம்பர் வண்டியா, ஓசூர் ரெஜிஸ்ட்ரேஷன் மாதிரி? கர்நாடகாவுக்கு மாற தமிழ்நாடு RTO NOC (ஃபார்ம் 28) முதலில் வேணும். எத்தனை நாள் ஆகும்னு எங்களைக் கேளுங்க.',
    sellTitle: 'உங்க வண்டியை வாட்ஸ்அப்லயே விக்கலாம், எக்ஸ்சேஞ்ச் பண்ணலாம்',
    sellLede: 'இவற்றை வாட்ஸ்அப்பில் அனுப்புங்க, நாங்க விலை சொல்றோம். பணமா வாங்கலாம், அல்லது செகண்ட் ஹேண்ட் வண்டிக்கோ புது TVS-க்கோ போடலாம்.',
    sellList: ['கம்பெனி, மாடல், வருடம்', 'மீட்டரில் உள்ள கிலோமீட்டர்', 'எத்தனை ஓனர்கள்', 'வண்டி, RC போட்டோ', 'லோன் இன்னும் ஓடுதா'],
    sellCta: 'என் வண்டி விவரத்தை அனுப்புங்க',
    newTvs: 'புது TVS-க்கு எக்ஸ்சேஞ்ச்',
    loanTitle: 'செகண்ட் ஹேண்ட் பைக் லோன்: என்ன கொண்டு வரணும்',
    loanBody: 'பொதுவா சுமார் ஐந்து வருடத்துக்குள் உள்ள வண்டிகளுக்கு, டவுன் பேமெண்ட்டோடு லோன் கிடைக்கும். ID, முகவரி, வருமானச் சான்று கொண்டு வாங்க; எந்த ஃபைனான்ஸ் கம்பெனிகள் எங்களோடு இருக்குன்னு கேளுங்க.',
    loanCta: 'லோன் பற்றிக் கேளுங்க',
    faqTitle: 'வாங்கும் முன் கேட்கற கேள்விகள்',
    faq: [
      { q: 'TVS மட்டும்தான் விற்கிறீங்களா?', a: 'இல்லை. பெரும்பாலான கம்பெனி பைக், ஸ்கூட்டர், மொபெட் கிடைக்கும். இன்னைக்கு என்ன இருக்குன்னு வாட்ஸ்அப்பில் கேளுங்க.' },
      { q: 'டெஸ்ட் ரைடு பண்ணலாமா?', a: 'வரும்போது கேளுங்க, நீங்களே ஓட்ட டிரைவிங் லைசென்ஸ் கொண்டு வாங்க.' },
      { q: 'வாரண்டி இருக்கா?', a: 'எந்த வண்டிக்கு இருக்கு, எது கவர் ஆகும், எவ்வளவு நாள்னு கேளுங்க, பதிலை எழுத்தில் வாங்கிக்கோங்க.' },
      { q: 'RC என் பெயருக்கு வர எத்தனை நாள்?', a: 'அது RTO-வைப் பொறுத்தது. நாங்க ஃபைல் பண்ணும் தேதியைக் கேட்டு, ரசீதை வெச்சுக்கோங்க.' }
    ],
    visitTitle: 'வாங்க, வண்டியைப் பாருங்க, பேப்பர் செக் பண்ணுங்க',
    mapBody: 'காவலஹொசஹள்ளி, சந்தாபுரா–ஆனேக்கல் ரோட்டில், TVS ஷோரூமிலிருந்து சுமார் 2 கிமீ வடக்கே. டிராமா கிளப் போர்டைப் பாருங்க; நாங்க தரைத்தளத்தில் இருக்கோம்.',
    photoSoon: 'ஷோரூம் போட்டோக்கள் விரைவில்',
    teaserTitle: 'செகண்ட் ஹேண்ட் பைக். பேப்பர் முதல்ல காட்டுவோம்.',
    teaserBody: 'டிரஸ்ட் ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ் எல்லா கம்பெனி செகண்ட் ஹேண்ட் ஸ்கூட்டர், பைக், மொபெட் விற்கிறது; பணம் கொடுக்கும் முன் ஆவணங்களைக் காட்டுவோம்.',
    teaserAll: 'செகண்ட் ஹேண்ட் வண்டிகளைப் பாருங்க',
    teaserSell: 'உங்க வண்டியை விற்கவும், எக்ஸ்சேஞ்ச் செய்யவும்',
    wa: {
      stock: 'வணக்கம், இன்னைக்கு என்ன செகண்ட் ஹேண்ட் வண்டிகள் இருக்கு?\nபட்ஜெட்:\nபைக் அல்லது ஸ்கூட்டர்:\n(web: used-stock · தமிழ்)',
      bike: 'வணக்கம், {bike} ({year}, {km} km, {price}) இன்னும் இருக்கா?\n(web: used-bike · தமிழ்)',
      want: 'வணக்கம், செகண்ட் ஹேண்ட் டூ-வீலர் வேணும்.\nமாடல்:\nபட்ஜெட்:\nவண்டி வந்ததும் மெசேஜ் பண்ணுங்க.\n(web: used-want · தமிழ்)',
      sell: 'வணக்கம், என் டூ-வீலரை விற்கணும் அல்லது எக்ஸ்சேஞ்ச் பண்ணணும்.\nகம்பெனி, மாடல்:\nவருடம்:\nகிமீ:\nஓனர்கள்:\nலோன் ஓடுதா: ஆம் / இல்லை\n(வண்டி, RC போட்டோ அனுப்புறேன்.)\n(web: used-sell · தமிழ்)',
      loan: 'வணக்கம், செகண்ட் ஹேண்ட் வண்டிக்கு லோன் வேணும்.\nபிடித்த வண்டி:\nகொடுக்கக்கூடிய டவுன் பேமெண்ட்:\nநான் சம்பளக்காரர் / சுயதொழில் / விவசாயி\n(web: used-loan · தமிழ்)'
    }
  }
};
