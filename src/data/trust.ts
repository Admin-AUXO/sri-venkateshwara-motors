import type { Lang } from './i18n';
import type { TrustPage } from './used';

type Meta = { title: string; description: string };
type Step = { t: string; d: string };

export interface TrustCopy {
  nav: Record<Exclude<TrustPage, 'home'>, string> & { tvs: string };
  meta: Record<'home' | 'bikes' | 'sell' | 'papers' | 'visit', Meta>;
  bikeTitle: string;
  bikeDesc: string;
  latest: string;
  seeAll: string;
  checksMore: string;
  make: string;
  allMakes: string;
  regLabel: string;
  anyReg: string;
  sort: string;
  sorts: Record<'new' | 'low' | 'high' | 'km', string>;
  count: string;
  clear: string;
  filters: string;
  back: string;
  status: Record<'available' | 'reserved' | 'sold', string>;
  facts: Record<'year' | 'km' | 'owner' | 'reg' | 'kind' | 'added', string>;
  photos: string;
  papersTitle: string;
  papersList: string[];
  tnNote: string;
  share: string;
  shareText: string;
  similar: string;
  stepsTitle: string;
  steps: Step[];
  tvsTitle: string;
  tvsBody: string;
  perYear: string;
  asking: string;
  details: string;
  byBudget: string;
  bandCount: string;
  bandOne: string;
  inStock: string;
  from: string;
  makesLine: string;
  footTag: string;
  paperFaq: string;
  split: { you: string; lender: string };
  finder: string;
  sheet: string;
  sheetMore: string;
  where: string[];
  sellReply: string;
  sellAttach: [string, string];
  sellYou: string;
  howTitle: string;
  howLede: string;
  how: { t: string; d: string; who: string }[];
  makesTitle: string;
  faqAskT: string;
  faqAskB: string;
  foot: { buy: string; sell: string; visit: string; tvs: string; budget: string; directions: string };
  chips: string[];
}

export const trustCopy: Record<Lang, TrustCopy> = {
  en: {
    nav: { bikes: 'Bikes in stock', sell: 'Sell your bike', papers: 'Checks and papers', visit: 'Visit us', tvs: 'New TVS showroom', loan: 'Loan on a second-hand bike', first: 'Your first bike', work: 'A bike for work' },
    meta: {
      home: { title: 'Trust Sri Venkateshwara Motors, Anekal | Second-hand bikes', description: 'Second-hand bikes, scooters and mopeds of every make on Chandapura–Anekal Road. See the bike, ride it, and check the RC, loan and challans before you pay.' },
      bikes: { title: 'Second-hand bikes in stock, Anekal | TSV Motors', description: 'Every second-hand bike and scooter on our floor in Anekal, with year, kilometres, owners and asking price. Filter by budget, type and make.' },
      sell: { title: 'Sell or exchange your bike in Anekal | TSV Motors', description: 'Send your bike’s details on WhatsApp for a price. Sell it, or put it towards a second-hand bike or a new TVS.' },
      papers: { title: 'Six checks and the papers for a second-hand bike | TSV Motors', description: 'What to check on any second-hand bike before you pay, and who signs which paper for the RC transfer in Karnataka.' },
      visit: { title: 'Visit Trust Sri Venkateshwara Motors, Chandapura Road, Anekal', description: 'Ground floor, 502/1, Chandapura–Anekal Road, Kavalahosahalli, below the Trama Club sign. Hours, directions, call and WhatsApp.' }
    },
    bikeTitle: '{bike} {year}, {km} km, {price} | TSV Motors',
    bikeDesc: 'Second-hand {bike}, {year}, {km} km, {owner}, {reg}. Asking {price} at Trust Sri Venkateshwara Motors, Anekal.',
    latest: 'Newly added bikes',
    seeAll: 'See all {n} bikes',
    checksMore: 'All six checks and the papers',
    make: 'Make',
    allMakes: 'All makes',
    regLabel: 'Number plate',
    anyReg: 'Any',
    sort: 'Sort',
    sorts: { new: 'Newest first', low: 'Price: low to high', high: 'Price: high to low', km: 'Lowest km' },
    clear: 'Clear filters',
    filters: 'Filters',
    count: '{n} bikes',
    back: 'All bikes',
    status: { available: 'Available', reserved: 'Reserved', sold: 'Sold' },
    facts: { year: 'Year', km: 'Kilometres', owner: 'Owners', reg: 'Number plate', kind: 'Type', added: 'On our floor since' },
    photos: 'Photos coming soon',
    papersTitle: 'Papers to see before you pay',
    papersList: ['RC in the seller’s name, chassis and engine numbers matching', 'Insurance, valid or ready to renew', 'Pollution certificate', 'Service record, if there is one', 'Bank NOC and Form 35, if it ever had a loan'],
    tnNote: 'Tamil Nadu number: it needs a NOC from the Tamil Nadu RTO (Form 28) before it moves to Karnataka. Ask us how long that takes.',
    share: 'Share on WhatsApp',
    shareText: 'Have a look at this second-hand {bike} at Trust Sri Venkateshwara Motors, Anekal: {url}',
    similar: 'More bikes in this budget',
    stepsTitle: 'Selling in four steps',
    steps: [
      { t: 'Send the details', d: 'Model, year, kilometres, owners, photos of the bike and the RC, and whether a loan is running.' },
      { t: 'We reply with a price', d: 'On WhatsApp, or with a question if we need to know more.' },
      { t: 'Bring the bike', d: 'We look it over with you at the showroom and agree the final price.' },
      { t: 'Papers and payment', d: 'You sign Form 29 and 30; a running loan is closed first. Ask us how and when you are paid.' }
    ],
    tvsTitle: 'Looking for a new TVS?',
    tvsBody: 'Our TVS showroom on Anekal–Hosur Road has the full range, finance and service.',
    perYear: 'Ridden about {km} km a year',
    asking: 'asking price',
    details: 'Details',
    byBudget: 'Start with your budget',
    bandCount: '{n} bikes',
    bandOne: '1 bike',
    inStock: 'bikes in stock',
    from: 'cheapest today',
    makesLine: 'makes on the floor',
    footTag: 'SECOND-HAND · ANEKAL',
    paperFaq: 'Paperwork questions',
    split: { you: 'Your down payment', lender: 'Loan from the lender' },
    finder: 'Find your bike',
    sheet: 'Check sheet',
    sheetMore: 'All six checks and the paperwork',
    where: ['On the frame and engine', 'Vahan, parivahan.gov.in', 'RC and bank NOC', 'e-challan website', 'Meter and service bills', 'Test ride and workshop'],
    sellReply: 'Thanks! We will send you a price here.',
    sellAttach: ['Bike photo', 'RC photo'],
    sellYou: 'You',
    howTitle: 'How buying works',
    howLede: 'Four steps from WhatsApp to the road. Ask us anything at any step.',
    how: [
      { t: 'Pick a bike', d: 'Browse here, or ask on WhatsApp what is in today and send your budget.', who: 'You' },
      { t: 'See it and ride it', d: 'Come to the showroom, look the bike over and ask us for a ride.', who: 'At the showroom' },
      { t: 'See the papers', d: 'RC, insurance, pollution certificate, and the bank NOC if it ever had a loan.', who: 'We show you' },
      { t: 'Pay, sign, ride home', d: 'Sign Form 30 and take the delivery note. Ask us who files the transfer and by when.', who: 'Both sign' }
    ],
    makesTitle: 'Browse by make',
    faqAskT: 'Another question?',
    faqAskB: 'Write to us on WhatsApp in Kannada, Tamil or English.',
    foot: { buy: 'Buy', sell: 'Sell and papers', visit: 'Visit', tvs: 'New TVS', budget: 'By budget', directions: 'Directions' },
    chips: ['Ground floor', 'Below the Trama Club sign', 'About 2 km from the TVS showroom'],
  },
  kn: {
    nav: { bikes: 'ಸ್ಟಾಕ್‌ನಲ್ಲಿರುವ ಗಾಡಿಗಳು', sell: 'ನಿಮ್ಮ ಗಾಡಿ ಮಾರಿ', papers: 'ಪರಿಶೀಲನೆ, ದಾಖಲೆಗಳು', visit: 'ನಮ್ಮಲ್ಲಿಗೆ ಬನ್ನಿ', tvs: 'ಹೊಸ TVS ಶೋರೂಂ', loan: 'ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್ ಲೋನ್', first: 'ನಿಮ್ಮ ಮೊದಲ ಬೈಕ್', work: 'ಕೆಲಸಕ್ಕೆ ಬೈಕ್' },
    meta: {
      home: { title: 'ಟ್ರಸ್ಟ್ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್ | ಆನೇಕಲ್ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್', description: 'ಚಂದಾಪುರ–ಆನೇಕಲ್ ರಸ್ತೆಯಲ್ಲಿ ಎಲ್ಲಾ ಕಂಪನಿಗಳ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್, ಸ್ಕೂಟರ್, ಮೊಪೆಡ್. ಗಾಡಿ ನೋಡಿ, ಓಡಿಸಿ, ಹಣ ಕೊಡುವ ಮೊದಲು ಆರ್‌ಸಿ, ಲೋನ್, ಚಲನ್ ಚೆಕ್ ಮಾಡಿ.' },
      bikes: { title: 'ಆನೇಕಲ್‌ನಲ್ಲಿ ಸ್ಟಾಕ್‌ನಲ್ಲಿರುವ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್‌ಗಳು | TSV Motors', description: 'ನಮ್ಮ ಶೋರೂಂನಲ್ಲಿರುವ ಎಲ್ಲಾ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್, ಸ್ಕೂಟರ್: ವರ್ಷ, ಕಿಲೋಮೀಟರ್, ಓನರ್‌ಗಳು, ಹೇಳಿದ ಬೆಲೆ. ಬಜೆಟ್, ವಿಧ, ಕಂಪನಿ ಪ್ರಕಾರ ನೋಡಿ.' },
      sell: { title: 'ಆನೇಕಲ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಗಾಡಿ ಮಾರಿ ಅಥವಾ ಎಕ್ಸ್‌ಚೇಂಜ್ ಮಾಡಿ | TSV Motors', description: 'ಗಾಡಿ ವಿವರ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳಿಸಿ, ಬೆಲೆ ಹೇಳುತ್ತೇವೆ. ಮಾರಿ, ಅಥವಾ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಗಾಡಿ ಅಥವಾ ಹೊಸ TVSಗೆ ಹಾಕಿ.' },
      papers: { title: 'ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್: ಆರು ಪರಿಶೀಲನೆ, ದಾಖಲೆಗಳು | TSV Motors', description: 'ಹಣ ಕೊಡುವ ಮೊದಲು ಯಾವುದೇ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್‌ನಲ್ಲಿ ಏನು ನೋಡಬೇಕು, ಕರ್ನಾಟಕದಲ್ಲಿ ಆರ್‌ಸಿ ಟ್ರಾನ್ಸ್‌ಫರ್‌ಗೆ ಯಾರು ಯಾವ ದಾಖಲೆಗೆ ಸಹಿ ಮಾಡಬೇಕು.' },
      visit: { title: 'ಟ್ರಸ್ಟ್ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್, ಚಂದಾಪುರ ರಸ್ತೆ, ಆನೇಕಲ್‌ಗೆ ಬನ್ನಿ', description: 'ನೆಲ ಮಹಡಿ, 502/1, ಚಂದಾಪುರ–ಆನೇಕಲ್ ರಸ್ತೆ, ಕಾವಲಹೊಸಹಳ್ಳಿ, ಟ್ರಾಮಾ ಕ್ಲಬ್ ಬೋರ್ಡ್ ಕೆಳಗೆ. ಸಮಯ, ದಾರಿ, ಕರೆ, ವಾಟ್ಸಾಪ್.' }
    },
    bikeTitle: '{bike} {year} ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್, {km} km, {price} | TSV Motors',
    bikeDesc: 'ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ {bike}, {year}, {km} km, {owner}, {reg}. ಆನೇಕಲ್‌ನ ಟ್ರಸ್ಟ್ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್‌ನಲ್ಲಿ ಹೇಳಿದ ಬೆಲೆ {price}.',
    latest: 'ಹೊಸದಾಗಿ ಸೇರಿದ ಗಾಡಿಗಳು',
    seeAll: 'ಎಲ್ಲಾ {n} ಗಾಡಿಗಳನ್ನು ನೋಡಿ',
    checksMore: 'ಆರು ಪರಿಶೀಲನೆ ಮತ್ತು ದಾಖಲೆಗಳು',
    make: 'ಕಂಪನಿ',
    allMakes: 'ಎಲ್ಲಾ ಕಂಪನಿ',
    regLabel: 'ನಂಬರ್ ಪ್ಲೇಟ್',
    anyReg: 'ಎಲ್ಲಾ',
    sort: 'ಕ್ರಮ',
    sorts: { new: 'ಹೊಸದು ಮೊದಲು', low: 'ಬೆಲೆ: ಕಡಿಮೆಯಿಂದ', high: 'ಬೆಲೆ: ಹೆಚ್ಚಿನಿಂದ', km: 'ಕಡಿಮೆ ಕಿಮೀ' },
    clear: 'ಫಿಲ್ಟರ್ ತೆಗೆಯಿರಿ',
    filters: 'ಫಿಲ್ಟರ್',
    count: '{n} ಗಾಡಿಗಳು',
    back: 'ಎಲ್ಲಾ ಗಾಡಿಗಳು',
    status: { available: 'ಲಭ್ಯವಿದೆ', reserved: 'ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ', sold: 'ಮಾರಾಟವಾಗಿದೆ' },
    facts: { year: 'ವರ್ಷ', km: 'ಕಿಲೋಮೀಟರ್', owner: 'ಓನರ್‌ಗಳು', reg: 'ನಂಬರ್ ಪ್ಲೇಟ್', kind: 'ವಿಧ', added: 'ಶೋರೂಂಗೆ ಬಂದ ದಿನ' },
    photos: 'ಫೋಟೋಗಳು ಶೀಘ್ರದಲ್ಲೇ',
    papersTitle: 'ಹಣ ಕೊಡುವ ಮೊದಲು ನೋಡಬೇಕಾದ ಪೇಪರ್ಸ್',
    papersList: ['ಮಾರುವವರ ಹೆಸರಲ್ಲಿ ಆರ್‌ಸಿ, ಚಾಸಿ ಮತ್ತು ಎಂಜಿನ್ ನಂಬರ್ ಹೊಂದಿಕೆ', 'ಇನ್ಶೂರೆನ್ಸ್, ಚಾಲ್ತಿಯಲ್ಲಿ ಅಥವಾ ರಿನ್ಯೂಗೆ ರೆಡಿ', 'ಪೊಲ್ಯೂಷನ್ ಸರ್ಟಿಫಿಕೇಟ್', 'ಸರ್ವಿಸ್ ರೆಕಾರ್ಡ್, ಇದ್ದರೆ', 'ಎಂದಾದರೂ ಲೋನ್ ಇದ್ದಿದ್ದರೆ ಬ್ಯಾಂಕ್ NOC ಮತ್ತು ಫಾರ್ಮ್ 35'],
    tnNote: 'ತಮಿಳುನಾಡು ನಂಬರ್: ಕರ್ನಾಟಕಕ್ಕೆ ಬರಲು ತಮಿಳುನಾಡು RTO NOC (ಫಾರ್ಮ್ 28) ಮೊದಲು ಬೇಕು. ಎಷ್ಟು ದಿನ ಆಗುತ್ತದೆ ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ.',
    share: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಶೇರ್ ಮಾಡಿ',
    shareText: 'ಆನೇಕಲ್‌ನ ಟ್ರಸ್ಟ್ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್‌ನಲ್ಲಿ ಈ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ {bike} ನೋಡಿ: {url}',
    similar: 'ಇದೇ ಬಜೆಟ್‌ನ ಇನ್ನಷ್ಟು ಗಾಡಿಗಳು',
    stepsTitle: 'ನಾಲ್ಕು ಹಂತದಲ್ಲಿ ಮಾರಾಟ',
    steps: [
      { t: 'ವಿವರ ಕಳಿಸಿ', d: 'ಮಾಡೆಲ್, ವರ್ಷ, ಕಿಲೋಮೀಟರ್, ಓನರ್‌ಗಳು, ಗಾಡಿ ಮತ್ತು ಆರ್‌ಸಿ ಫೋಟೋ, ಲೋನ್ ಇದೆಯಾ.' },
      { t: 'ನಾವು ಬೆಲೆ ಹೇಳುತ್ತೇವೆ', d: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ, ಅಥವಾ ಇನ್ನೂ ವಿವರ ಬೇಕಾದರೆ ಪ್ರಶ್ನೆ ಕೇಳುತ್ತೇವೆ.' },
      { t: 'ಗಾಡಿ ತನ್ನಿ', d: 'ಶೋರೂಂನಲ್ಲಿ ನಿಮ್ಮ ಜೊತೆ ಗಾಡಿ ನೋಡಿ, ಕೊನೆಯ ಬೆಲೆ ಒಪ್ಪುತ್ತೇವೆ.' },
      { t: 'ದಾಖಲೆ, ಹಣ', d: 'ನೀವು ಫಾರ್ಮ್ 29, 30ಗೆ ಸಹಿ ಮಾಡುತ್ತೀರಿ; ಲೋನ್ ಇದ್ದರೆ ಮೊದಲು ಕ್ಲೋಸ್ ಆಗುತ್ತದೆ. ಹಣ ಹೇಗೆ, ಯಾವಾಗ ಅಂತ ಕೇಳಿ.' }
    ],
    tvsTitle: 'ಹೊಸ TVS ಬೇಕಾ?',
    tvsBody: 'ಆನೇಕಲ್–ಹೊಸೂರು ರಸ್ತೆಯ ನಮ್ಮ TVS ಶೋರೂಂನಲ್ಲಿ ಎಲ್ಲಾ ಮಾಡೆಲ್, ಫೈನಾನ್ಸ್, ಸರ್ವಿಸ್.',
    perYear: 'ವರ್ಷಕ್ಕೆ ಸುಮಾರು {km} ಕಿಮೀ ಓಡಿದೆ',
    asking: 'ಹೇಳಿದ ಬೆಲೆ',
    details: 'ವಿವರ',
    byBudget: 'ನಿಮ್ಮ ಬಜೆಟ್‌ನಿಂದ ಶುರು ಮಾಡಿ',
    bandCount: '{n} ಗಾಡಿಗಳು',
    bandOne: '1 ಗಾಡಿ',
    inStock: 'ಸ್ಟಾಕ್‌ನಲ್ಲಿರುವ ಗಾಡಿಗಳು',
    from: 'ಇಂದಿನ ಕಡಿಮೆ ಬೆಲೆ',
    makesLine: 'ಕಂಪನಿಗಳ ಗಾಡಿಗಳು',
    footTag: 'ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ · ಆನೇಕಲ್',
    paperFaq: 'ಪೇಪರ್ ವರ್ಕ್ ಪ್ರಶ್ನೆಗಳು',
    split: { you: 'ನಿಮ್ಮ ಡೌನ್ ಪೇಮೆಂಟ್', lender: 'ಲೆಂಡರ್ ಕೊಡುವ ಲೋನ್' },
    finder: 'ನಿಮ್ಮ ಗಾಡಿ ಹುಡುಕಿ',
    sheet: 'ಚೆಕ್ ಶೀಟ್',
    sheetMore: 'ಆರು ಚೆಕ್ ಮತ್ತು ಪೇಪರ್ ವರ್ಕ್ ಎಲ್ಲಾ',
    where: ['ಫ್ರೇಮ್ ಮತ್ತು ಎಂಜಿನ್ ಮೇಲೆ', 'ವಾಹನ್, parivahan.gov.in', 'ಆರ್‌ಸಿ ಮತ್ತು ಬ್ಯಾಂಕ್ NOC', 'ಇ-ಚಲನ್ ವೆಬ್‌ಸೈಟ್', 'ಮೀಟರ್, ಸರ್ವಿಸ್ ಬಿಲ್', 'ಟೆಸ್ಟ್ ರೈಡ್, ವರ್ಕ್‌ಶಾಪ್'],
    sellReply: 'ಧನ್ಯವಾದ! ಇಲ್ಲೇ ಬೆಲೆ ಕಳಿಸುತ್ತೇವೆ.',
    sellAttach: ['ಗಾಡಿ ಫೋಟೋ', 'ಆರ್‌ಸಿ ಫೋಟೋ'],
    sellYou: 'ನೀವು',
    howTitle: 'ಖರೀದಿ ಹೇಗೆ ನಡೆಯುತ್ತದೆ',
    howLede: 'ವಾಟ್ಸಾಪ್‌ನಿಂದ ರಸ್ತೆಗೆ ನಾಲ್ಕು ಹಂತ. ಯಾವ ಹಂತದಲ್ಲಾದರೂ ನಮ್ಮನ್ನು ಕೇಳಿ.',
    how: [
      { t: 'ಗಾಡಿ ಆರಿಸಿ', d: 'ಇಲ್ಲಿ ನೋಡಿ, ಅಥವಾ ಇಂದು ಏನಿದೆ ಅಂತ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ, ನಿಮ್ಮ ಬಜೆಟ್ ಹೇಳಿ.', who: 'ನೀವು' },
      { t: 'ನೋಡಿ, ಓಡಿಸಿ', d: 'ಶೋರೂಂಗೆ ಬನ್ನಿ, ಗಾಡಿ ನೋಡಿ, ರೈಡ್‌ಗೆ ಕೇಳಿ.', who: 'ಶೋರೂಂನಲ್ಲಿ' },
      { t: 'ಪೇಪರ್ಸ್ ನೋಡಿ', d: 'ಆರ್‌ಸಿ, ಇನ್ಶೂರೆನ್ಸ್, ಪೊಲ್ಯೂಷನ್ ಸರ್ಟಿಫಿಕೇಟ್, ಲೋನ್ ಇದ್ದಿದ್ದರೆ ಬ್ಯಾಂಕ್ NOC.', who: 'ನಾವು ತೋರಿಸುತ್ತೇವೆ' },
      { t: 'ಹಣ, ಸಹಿ, ಮನೆಗೆ', d: 'ಫಾರ್ಮ್ 30ಗೆ ಸಹಿ ಮಾಡಿ, ಡೆಲಿವರಿ ನೋಟ್ ತಗೊಳ್ಳಿ. ಟ್ರಾನ್ಸ್‌ಫರ್ ಯಾರು, ಯಾವಾಗ ಫೈಲ್ ಮಾಡ್ತಾರೆ ಅಂತ ಕೇಳಿ.', who: 'ಇಬ್ಬರೂ ಸಹಿ' }
    ],
    makesTitle: 'ಕಂಪನಿ ಪ್ರಕಾರ ನೋಡಿ',
    faqAskT: 'ಇನ್ನೊಂದು ಪ್ರಶ್ನೆ ಇದೆಯಾ?',
    faqAskB: 'ಕನ್ನಡ, ತಮಿಳು ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ವಾಟ್ಸಾಪ್ ಮಾಡಿ.',
    foot: { buy: 'ಖರೀದಿ', sell: 'ಮಾರಾಟ, ಪೇಪರ್ಸ್', visit: 'ಭೇಟಿ', tvs: 'ಹೊಸ TVS', budget: 'ಬಜೆಟ್ ಪ್ರಕಾರ', directions: 'ದಾರಿ' },
    chips: ['ನೆಲ ಮಹಡಿ', 'ಟ್ರಾಮಾ ಕ್ಲಬ್ ಬೋರ್ಡ್ ಕೆಳಗೆ', 'TVS ಶೋರೂಂನಿಂದ ಸುಮಾರು 2 ಕಿಮೀ'],
  },
  ta: {
    nav: { bikes: 'ஸ்டாக்கில் உள்ள வண்டிகள்', sell: 'உங்க வண்டியை விற்க', papers: 'சரிபார்ப்பு, ஆவணங்கள்', visit: 'எங்களிடம் வாங்க', tvs: 'புது TVS ஷோரூம்', loan: 'செகண்ட் ஹேண்ட் பைக் லோன்', first: 'உங்க முதல் பைக்', work: 'வேலைக்கு ஒரு பைக்' },
    meta: {
      home: { title: 'டிரஸ்ட் ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ் | ஆனேக்கல் செகண்ட் ஹேண்ட் பைக்', description: 'சந்தாபுரா–ஆனேக்கல் ரோட்டில் எல்லா கம்பெனி செகண்ட் ஹேண்ட் பைக், ஸ்கூட்டர், மொபெட். வண்டியைப் பாருங்க, ஓட்டிப் பாருங்க, பணம் கொடுக்கும் முன் ஆர்சி, லோன், சலான் செக் பண்ணுங்க.' },
      bikes: { title: 'ஆனேக்கலில் ஸ்டாக்கில் உள்ள செகண்ட் ஹேண்ட் பைக்குகள் | TSV Motors', description: 'எங்க ஷோரூமில் உள்ள எல்லா செகண்ட் ஹேண்ட் பைக், ஸ்கூட்டர்: வருடம், கிலோமீட்டர், ஓனர்கள், சொல்லும் விலை. பட்ஜெட், வகை, கம்பெனி வாரியாகப் பாருங்க.' },
      sell: { title: 'ஆனேக்கலில் உங்க வண்டியை விற்கவும், எக்ஸ்சேஞ்ச் செய்யவும் | TSV Motors', description: 'வண்டி விவரத்தை வாட்ஸ்அப்பில் அனுப்புங்க, விலை சொல்றோம். விற்கலாம், அல்லது செகண்ட் ஹேண்ட் வண்டிக்கோ புது TVS-க்கோ போடலாம்.' },
      papers: { title: 'செகண்ட் ஹேண்ட் பைக்: ஆறு சரிபார்ப்பு, ஆவணங்கள் | TSV Motors', description: 'பணம் கொடுக்கும் முன் எந்த செகண்ட் ஹேண்ட் பைக்கிலும் என்ன பார்க்கணும், கர்நாடகாவில் ஆர்சி டிரான்ஸ்பருக்கு யார் எந்த ஆவணத்தில் கையெழுத்திடணும்.' },
      visit: { title: 'டிரஸ்ட் ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ், சந்தாபுரா ரோடு, ஆனேக்கல்', description: 'தரைத்தளம், 502/1, சந்தாபுரா–ஆனேக்கல் ரோடு, காவலஹொசஹள்ளி, டிராமா கிளப் போர்டுக்குக் கீழே. நேரம், வழி, கால், வாட்ஸ்அப்.' }
    },
    bikeTitle: '{bike} {year} செகண்ட் ஹேண்ட், {km} km, {price} | TSV Motors',
    bikeDesc: 'செகண்ட் ஹேண்ட் {bike}, {year}, {km} km, {owner}, {reg}. ஆனேக்கல் டிரஸ்ட் ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸில் சொல்லும் விலை {price}.',
    latest: 'புதுசா சேர்ந்த வண்டிகள்',
    seeAll: 'எல்லா {n} வண்டிகளையும் பாருங்க',
    checksMore: 'ஆறு சரிபார்ப்பும் ஆவணங்களும்',
    make: 'கம்பெனி',
    allMakes: 'எல்லா கம்பெனியும்',
    regLabel: 'நம்பர் பிளேட்',
    anyReg: 'எதுவும்',
    sort: 'வரிசை',
    sorts: { new: 'புதியது முதலில்', low: 'விலை: குறைவிலிருந்து', high: 'விலை: அதிகத்திலிருந்து', km: 'குறைந்த கிமீ' },
    clear: 'ஃபில்டரை நீக்கு',
    filters: 'ஃபில்டர்',
    count: '{n} வண்டிகள்',
    back: 'எல்லா வண்டிகளும்',
    status: { available: 'கிடைக்கும்', reserved: 'ரிசர்வ் ஆகியிருக்கு', sold: 'விற்றாச்சு' },
    facts: { year: 'வருடம்', km: 'கிலோமீட்டர்', owner: 'ஓனர்கள்', reg: 'நம்பர் பிளேட்', kind: 'வகை', added: 'ஷோரூமுக்கு வந்த நாள்' },
    photos: 'போட்டோக்கள் விரைவில்',
    papersTitle: 'பணம் கொடுக்கும் முன் பார்க்க வேண்டிய பேப்பர்',
    papersList: ['விற்பவர் பெயரில் ஆர்சி, சேஸி, இன்ஜின் நம்பர் பொருத்தம்', 'இன்சூரன்ஸ், செல்லுபடியானது அல்லது ரினியூவுக்கு ரெடி', 'பொல்யூஷன் சர்டிபிகேட்', 'சர்வீஸ் ரெக்கார்டு, இருந்தால்', 'எப்போதாவது லோன் இருந்திருந்தால் பேங்க் NOC, ஃபார்ம் 35'],
    tnNote: 'தமிழ்நாடு நம்பர்: கர்நாடகாவுக்கு மாற தமிழ்நாடு RTO NOC (ஃபார்ம் 28) முதலில் வேணும். எத்தனை நாள் ஆகும்னு எங்களைக் கேளுங்க.',
    share: 'வாட்ஸ்அப்பில் ஷேர் பண்ணுங்க',
    shareText: 'ஆனேக்கல் டிரஸ்ட் ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸில் இந்த செகண்ட் ஹேண்ட் {bike}-ஐப் பாருங்க: {url}',
    similar: 'இதே பட்ஜெட்டில இன்னும் வண்டிகள்',
    stepsTitle: 'நாலு படியில விற்பனை',
    steps: [
      { t: 'விவரம் அனுப்புங்க', d: 'மாடல், வருடம், கிலோமீட்டர், ஓனர்கள், வண்டி, ஆர்சி போட்டோ, லோன் ஓடுதா.' },
      { t: 'நாங்க விலை சொல்றோம்', d: 'வாட்ஸ்அப்பில், அல்லது இன்னும் விவரம் வேணும்னா கேள்வி கேட்போம்.' },
      { t: 'வண்டியைக் கொண்டு வாங்க', d: 'ஷோரூமில் உங்களோடு வண்டியைப் பார்த்து, இறுதி விலையை ஒப்புக்கொள்வோம்.' },
      { t: 'ஆவணம், பணம்', d: 'நீங்க ஃபார்ம் 29, 30-ல் கையெழுத்திடுவீங்க; லோன் இருந்தால் முதலில் க்ளோஸ் ஆகும். பணம் எப்படி, எப்போன்னு கேளுங்க.' }
    ],
    tvsTitle: 'புது TVS வேணுமா?',
    tvsBody: 'ஆனேக்கல்–ஓசூர் ரோட்டில் உள்ள எங்க TVS ஷோரூமில் எல்லா மாடல், ஃபைனான்ஸ், சர்வீஸ்.',
    perYear: 'வருடத்துக்கு சுமார் {km} கிமீ ஓடியிருக்கு',
    asking: 'சொல்லும் விலை',
    details: 'விவரம்',
    byBudget: 'உங்க பட்ஜெட்டிலிருந்து தொடங்குங்க',
    bandCount: '{n} வண்டிகள்',
    bandOne: '1 வண்டி',
    inStock: 'ஸ்டாக்கில் உள்ள வண்டிகள்',
    from: 'இன்றைய குறைந்த விலை',
    makesLine: 'கம்பெனி வண்டிகள்',
    footTag: 'செகண்ட் ஹேண்ட் · ஆனேக்கல்',
    paperFaq: 'பேப்பர் வேலை கேள்விகள்',
    split: { you: 'உங்க டவுன் பேமெண்ட்', lender: 'லெண்டர் கொடுக்கும் லோன்' },
    finder: 'உங்க வண்டியைத் தேடுங்க',
    sheet: 'செக் ஷீட்',
    sheetMore: 'ஆறு செக்கும் பேப்பர் வேலையும்',
    where: ['ஃப்ரேம், இன்ஜின் மேல', 'வாகன், parivahan.gov.in', 'ஆர்சி, பேங்க் NOC', 'இ-சலான் வெப்சைட்', 'மீட்டர், சர்வீஸ் பில்', 'டெஸ்ட் ரைடு, வொர்க்ஷாப்'],
    sellReply: 'நன்றி! இங்கேயே விலை அனுப்புறோம்.',
    sellAttach: ['வண்டி போட்டோ', 'ஆர்சி போட்டோ'],
    sellYou: 'நீங்க',
    howTitle: 'வாங்குவது எப்படி நடக்கும்',
    howLede: 'வாட்ஸ்அப்பிலிருந்து ரோட்டுக்கு நாலு படி. எந்தப் படியிலும் எங்களைக் கேளுங்க.',
    how: [
      { t: 'வண்டியைத் தேர்ந்தெடுங்க', d: 'இங்கே பாருங்க, அல்லது இன்னைக்கு என்ன இருக்குன்னு வாட்ஸ்அப்பில் கேட்டு பட்ஜெட் சொல்லுங்க.', who: 'நீங்க' },
      { t: 'பாருங்க, ஓட்டுங்க', d: 'ஷோரூமுக்கு வாங்க, வண்டியைப் பாருங்க, ரைடுக்குக் கேளுங்க.', who: 'ஷோரூமில்' },
      { t: 'பேப்பர் பாருங்க', d: 'ஆர்சி, இன்சூரன்ஸ், பொல்யூஷன் சர்டிபிகேட், லோன் இருந்திருந்தால் பேங்க் NOC.', who: 'நாங்க காட்டுவோம்' },
      { t: 'பணம், கையெழுத்து, வீட்டுக்கு', d: 'ஃபார்ம் 30-ல் கையெழுத்திட்டு டெலிவரி நோட் வாங்குங்க. டிரான்ஸ்பரை யார், எப்போ ஃபைல் பண்ணுவாங்கன்னு கேளுங்க.', who: 'இருவரும் கையெழுத்து' }
    ],
    makesTitle: 'கம்பெனி வாரியாகப் பாருங்க',
    faqAskT: 'இன்னொரு கேள்வி இருக்கா?',
    faqAskB: 'கன்னடம், தமிழ் அல்லது ஆங்கிலத்தில் வாட்ஸ்அப் பண்ணுங்க.',
    foot: { buy: 'வாங்க', sell: 'விற்பனை, பேப்பர்', visit: 'வருகை', tvs: 'புது TVS', budget: 'பட்ஜெட் வாரியாக', directions: 'வழி' },
    chips: ['தரைத்தளம்', 'டிராமா கிளப் போர்டுக்குக் கீழே', 'TVS ஷோரூமிலிருந்து சுமார் 2 கிமீ'],
  }
};
