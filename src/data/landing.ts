import type { Lang } from './i18n';
import type { Kind } from './used';

type Point = { t: string; d: string };
type Block = { key: string; title: string; lede: string; points: Point[] };

interface LandingCopy {
  slug: string;
  nav: string;
  meta: { title: string; description: string };
  heroTitle: string;
  heroLede: string;
  cta: string;
  ctaSecondary: string;
  wa: string;
  blocks: Block[];
  stockTitle: string;
  stockLede: string;
  stockScooters?: string;
  stockMore: string;
  closingTitle: string;
  closingBody: string;
  closingCta: string;
}

type FirstBikeCopy = LandingCopy;
type WorkBikeCopy = LandingCopy;

interface LoanPageCopy {
  slug: string;
  nav: string;
  meta: { title: string; description: string };
  heroTitle: string;
  heroLede: string;
  cta: string;
  wa: string;
  noteTitle: string;
  note: string;
  looksTitle: string;
  looks: Point[];
  docsTitle: string;
  docsLede: string;
  docs: { who: string; list: string[] }[];
  docsBike: string;
  downTitle: string;
  down: Point[];
  stepsTitle: string;
  steps: Point[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  closingTitle: string;
  closingBody: string;
  closingCta: string;
}

export interface StockFilter {
  kinds: Kind[];
  maxPrice: number;
  maxOwners?: number;
  sort?: 'low' | 'km';
  limit: number;
  moreHref?: string;
}

export const firstBikeFilter: StockFilter = {
  kinds: ['scooter', 'bike'],
  maxPrice: 60000,
  maxOwners: 2,
  sort: 'low',
  limit: 6,
  moreHref: '/bikes/?budget=b30'
};

export const workBikeFilter: StockFilter = {
  kinds: ['bike', 'moped'],
  maxPrice: 60000,
  maxOwners: 3,
  sort: 'km',
  limit: 6,
  moreHref: '/bikes/'
};

export const workBikeScooterTail: StockFilter = {
  kinds: ['scooter'],
  maxPrice: 60000,
  limit: 3
};

export const firstBikeCopy: Record<Lang, FirstBikeCopy> = {
  en: {
    slug: 'first-bike',
    nav: 'First bike',
    meta: {
      title: 'Your first bike or scooter in Anekal | TSV Motors',
      description: 'Your first second-hand bike or scooter in Anekal: scooter or bike, what a budget buys, the papers and licence you need, and first-month tips.'
    },
    heroTitle: 'Your first ride, sorted.',
    heroLede: 'Tell us your budget and where you ride. We will send photos of second-hand scooters and bikes that fit, and explain every paper before you decide.',
    cta: 'Tell us your budget on WhatsApp',
    ctaSecondary: 'See bikes under ₹60,000',
    wa: "Hi, this is my first bike and I'd like some help choosing.\nBudget:\nWhere I ride (home, college, work):\nScooter or bike:\nI have: learner's licence / driving licence / neither yet\n(web: first-bike)",
    blocks: [
      {
        key: 'choose',
        title: 'Scooter or bike?',
        lede: 'Both work. Pick by how you ride, not by looks.',
        points: [
          { t: 'Scooter: easy to start', d: 'No gears and no clutch, so it is simple to learn. Many riders pick one for short city runs and for carrying a bag. Insurance on a scooter is often a little lower too.' },
          { t: 'Bike: easy on longer roads', d: 'A commuter bike is comfortable over longer distances and many riders like its pickup. Gears take a few days to get used to.' },
          { t: 'Mileage depends on how you ride', d: 'One insurer’s guide puts popular scooters at about 50 to 65 km per litre and commuter bikes at about 45 to 55 in city traffic. Your own riding changes it, so ask the owner what the bike gives.' },
          { t: 'Not sure? Ride both', d: 'Come to the showroom and sit on a scooter and a bike. Ask for a test ride with your licence.' }
        ]
      },
      {
        key: 'budget',
        title: 'What your budget usually gets you',
        lede: 'Prices change with year, kilometres and owners, so these are rough pointers, not quotes. Ask us for today’s bikes.',
        points: [
          { t: 'Lower budgets', d: 'Usually older commuter bikes and scooters, often with a few owners behind them. Check the papers and the service history even more carefully.' },
          { t: 'Middle budgets', d: 'Usually newer scooters and commuter bikes with fewer kilometres and fewer owners.' },
          { t: 'Higher budgets', d: 'Usually recent models and 125cc or bigger bikes.' },
          { t: 'Keep some money aside', d: 'Buying guides suggest keeping about 10 to 15% of your budget for the transfer, insurance and a first service.' }
        ]
      },
      {
        key: 'papers',
        title: 'Papers and licence you need',
        lede: 'Sort the licence early. It is the part that takes time.',
        points: [
          { t: 'Learner’s licence first', d: 'You apply for a learner’s licence (LL) online on the Parivahan Sarathi site. With an LL you ride with a licensed person beside you and an L sticker on the bike.' },
          { t: 'Then the driving licence', d: 'Guides say you can apply for the permanent licence once the LL has been held for 30 days. Age rules depend on the vehicle, and a minor needs a guardian’s consent, so check with the Sarathi site or your RTO.' },
          { t: 'For the bike: RC and insurance', d: 'The RC moves to your name and the insurance moves with it. Both are separate jobs and both are needed. Ask us to write down who files them and by when.' },
          { t: 'Bring', d: 'Your ID and address proof. If you are under 18, bring a parent or guardian.' }
        ]
      },
      {
        key: 'month',
        title: 'Your first month',
        lede: 'A few habits that help any new rider.',
        points: [
          { t: 'Ride short and quiet first', d: 'Practise on quiet roads at quiet hours before the main road in rush time.' },
          { t: 'Get the first service done', d: 'Ask us when it is due. Oil, brakes, chain and tyres are the usual things to check.' },
          { t: 'Keep the papers together', d: 'RC, insurance, pollution certificate and your licence in one cover, with a photo on your phone.' },
          { t: 'Helmet from day one', d: 'A good helmet is worth more than any accessory.' }
        ]
      }
    ],
    stockTitle: 'Scooters and bikes under ₹60,000',
    stockLede: 'Asking prices with kilometres and owners. Stock changes every few days.',
    stockMore: 'See all second-hand bikes',
    closingTitle: 'Not sure where to start?',
    closingBody: 'Send your budget and how you ride. No need to know the model. We will reply with bikes to look at.',
    closingCta: 'Ask on WhatsApp'
  },
  kn: {
    slug: 'first-bike',
    nav: 'ಮೊದಲ ಬೈಕ್',
    meta: {
      title: 'ಆನೇಕಲ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಮೊದಲ ಬೈಕ್, ಸ್ಕೂಟರ್ | TSV Motors',
      description: 'ಮೊದಲ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್ ಅಥವಾ ಸ್ಕೂಟರ್ ಆಯ್ಕೆ: ಸ್ಕೂಟರ್ ಬೇಕಾ ಬೈಕ್ ಬೇಕಾ, ಬಜೆಟ್‌ಗೆ ಏನು ಸಿಗುತ್ತದೆ, ಬೇಕಾದ ಪೇಪರ್ಸ್, ಲೈಸೆನ್ಸ್, ಮೊದಲ ತಿಂಗಳ ಟಿಪ್ಸ್.'
    },
    heroTitle: 'ನಿಮ್ಮ ಮೊದಲ ಗಾಡಿ, ಸುಲಭವಾಗಿ.',
    heroLede: 'ನಿಮ್ಮ ಬಜೆಟ್ ಮತ್ತು ಎಲ್ಲಿ ಓಡಿಸ್ತೀರಿ ಅಂತ ಹೇಳಿ. ಹೊಂದುವ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಸ್ಕೂಟರ್, ಬೈಕ್ ಫೋಟೋ ಕಳಿಸ್ತೀವಿ. ನಿರ್ಧಾರ ಮಾಡುವ ಮೊದಲು ಪ್ರತಿ ಪೇಪರ್ ಬಗ್ಗೆ ವಿವರಿಸ್ತೀವಿ.',
    cta: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಬಜೆಟ್ ಹೇಳಿ',
    ctaSecondary: '₹60,000 ಒಳಗಿನ ಗಾಡಿಗಳನ್ನು ನೋಡಿ',
    wa: 'ನಮಸ್ಕಾರ, ಇದು ನನ್ನ ಮೊದಲ ಬೈಕ್, ಆಯ್ಕೆ ಮಾಡಲು ಸಹಾಯ ಬೇಕು.\nಬಜೆಟ್:\nಎಲ್ಲಿ ಓಡಿಸ್ತೀನಿ (ಮನೆ, ಕಾಲೇಜ್, ಕೆಲಸ):\nಸ್ಕೂಟರ್ ಅಥವಾ ಬೈಕ್:\nನನ್ನ ಹತ್ತಿರ: ಎಲ್‌ಎಲ್ / ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್ / ಇನ್ನೂ ಇಲ್ಲ\n(web: first-bike · ಕನ್ನಡ)',
    blocks: [
      {
        key: 'choose',
        title: 'ಸ್ಕೂಟರ್ ಬೇಕಾ, ಬೈಕ್ ಬೇಕಾ?',
        lede: 'ಎರಡೂ ಸರಿ. ನೀವು ಹೇಗೆ ಓಡಿಸ್ತೀರಿ ಅಂತ ನೋಡಿ ಆರಿಸಿ, ಲುಕ್ ನೋಡಿ ಅಲ್ಲ.',
        points: [
          { t: 'ಸ್ಕೂಟರ್: ಶುರು ಮಾಡಲು ಸುಲಭ', d: 'ಗೇರ್, ಕ್ಲಚ್ ಇಲ್ಲ, ಕಲಿಯಲು ಸುಲಭ. ಸಿಟಿಯಲ್ಲಿ ಚಿಕ್ಕ ದೂರಕ್ಕೆ, ಬ್ಯಾಗ್ ಇಡಲು ಅನೇಕರು ಸ್ಕೂಟರ್ ತಗೊಳ್ತಾರೆ. ಇನ್ಶೂರೆನ್ಸ್ ಕೂಡ ಸ್ವಲ್ಪ ಕಡಿಮೆ ಇರುತ್ತದೆ.' },
          { t: 'ಬೈಕ್: ದೂರದ ರಸ್ತೆಗೆ ಅನುಕೂಲ', d: 'ಕಮ್ಯೂಟರ್ ಬೈಕ್ ಹೆಚ್ಚು ದೂರ ಓಡಿಸಲು ಆರಾಮ, ಪಿಕಪ್ ಇಷ್ಟಪಡುವವರು ಹೆಚ್ಚು. ಗೇರ್‌ಗೆ ಅಭ್ಯಾಸ ಆಗಲು ಕೆಲವು ದಿನ ಬೇಕು.' },
          { t: 'ಮೈಲೇಜ್ ನೀವು ಓಡಿಸುವ ರೀತಿ ಮೇಲೆ ಅವಲಂಬಿತ', d: 'ಒಂದು ಇನ್ಶೂರೆನ್ಸ್ ಕಂಪನಿಯ ಗೈಡ್ ಪ್ರಕಾರ ಜನಪ್ರಿಯ ಸ್ಕೂಟರ್ ಸುಮಾರು 50 ರಿಂದ 65 ಕಿಮೀ/ಲೀ, ಸಿಟಿ ಟ್ರಾಫಿಕ್‌ನಲ್ಲಿ ಕಮ್ಯೂಟರ್ ಬೈಕ್ ಸುಮಾರು 45 ರಿಂದ 55. ನಿಮ್ಮ ಓಡಿಸುವಿಕೆಯಿಂದ ಬದಲಾಗುತ್ತದೆ, ಆ ಗಾಡಿ ಎಷ್ಟು ಕೊಡುತ್ತದೆ ಅಂತ ಓನರ್‌ನ್ನು ಕೇಳಿ.' },
          { t: 'ಗೊತ್ತಾಗ್ತಿಲ್ವಾ? ಎರಡೂ ಓಡಿಸಿ ನೋಡಿ', d: 'ಶೋರೂಂಗೆ ಬಂದು ಸ್ಕೂಟರ್, ಬೈಕ್ ಎರಡರ ಮೇಲೂ ಕೂತು ನೋಡಿ. ಲೈಸೆನ್ಸ್ ತಂದರೆ ಟೆಸ್ಟ್ ರೈಡ್ ಬಗ್ಗೆ ಕೇಳಿ.' }
        ]
      },
      {
        key: 'budget',
        title: 'ನಿಮ್ಮ ಬಜೆಟ್‌ಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಏನು ಸಿಗುತ್ತದೆ',
        lede: 'ಬೆಲೆ ವರ್ಷ, ಕಿಮೀ, ಓನರ್‌ಗಳ ಮೇಲೆ ಬದಲಾಗುತ್ತದೆ. ಇವು ಸ್ಥೂಲ ಅಂದಾಜು, ಕೋಟ್ ಅಲ್ಲ. ಇಂದಿನ ಗಾಡಿಗಳನ್ನು ನಮ್ಮನ್ನು ಕೇಳಿ.',
        points: [
          { t: 'ಕಡಿಮೆ ಬಜೆಟ್', d: 'ಸಾಮಾನ್ಯವಾಗಿ ಹಳೆಯ ಕಮ್ಯೂಟರ್ ಬೈಕ್, ಸ್ಕೂಟರ್. ಹಿಂದೆ ಹಲವು ಓನರ್‌ಗಳು ಇರಬಹುದು. ಪೇಪರ್ಸ್, ಸರ್ವಿಸ್ ರೆಕಾರ್ಡ್ ಇನ್ನೂ ಹೆಚ್ಚು ಗಮನವಿಟ್ಟು ನೋಡಿ.' },
          { t: 'ಮಧ್ಯಮ ಬಜೆಟ್', d: 'ಸಾಮಾನ್ಯವಾಗಿ ಹೊಸ ಸ್ಕೂಟರ್, ಕಮ್ಯೂಟರ್ ಬೈಕ್, ಕಡಿಮೆ ಕಿಮೀ, ಕಡಿಮೆ ಓನರ್‌ಗಳು.' },
          { t: 'ಹೆಚ್ಚು ಬಜೆಟ್', d: 'ಸಾಮಾನ್ಯವಾಗಿ ಇತ್ತೀಚಿನ ಮಾಡೆಲ್, 125cc ಅಥವಾ ದೊಡ್ಡ ಬೈಕ್.' },
          { t: 'ಸ್ವಲ್ಪ ಹಣ ಬೇರೆ ಇಡಿ', d: 'ಟ್ರಾನ್ಸ್‌ಫರ್, ಇನ್ಶೂರೆನ್ಸ್, ಮೊದಲ ಸರ್ವಿಸ್‌ಗೆ ಬಜೆಟ್‌ನ ಸುಮಾರು 10 ರಿಂದ 15% ಇಡಿ ಅಂತ ಬೈಯಿಂಗ್ ಗೈಡ್‌ಗಳು ಹೇಳ್ತವೆ.' }
        ]
      },
      {
        key: 'papers',
        title: 'ಬೇಕಾದ ಪೇಪರ್ಸ್, ಲೈಸೆನ್ಸ್',
        lede: 'ಲೈಸೆನ್ಸ್ ಮೊದಲೇ ಮಾಡಿಸಿ. ಅದಕ್ಕೆ ಹೆಚ್ಚು ಸಮಯ ಹಿಡಿಯುತ್ತದೆ.',
        points: [
          { t: 'ಮೊದಲು ಲರ್ನರ್ಸ್ ಲೈಸೆನ್ಸ್', d: 'ಪರಿವಾಹನ್ ಸಾರಥಿ ಸೈಟ್‌ನಲ್ಲಿ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಹಾಕಿ ಲರ್ನರ್ಸ್ ಲೈಸೆನ್ಸ್ (ಎಲ್‌ಎಲ್) ತಗೊಳ್ಳಿ. ಎಲ್‌ಎಲ್ ಇದ್ದರೆ ಲೈಸೆನ್ಸ್ ಇರುವವರು ಪಕ್ಕದಲ್ಲಿರಬೇಕು, ಗಾಡಿಗೆ L ಸ್ಟಿಕ್ಕರ್ ಹಾಕಬೇಕು.' },
          { t: 'ಆಮೇಲೆ ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್', d: 'ಎಲ್‌ಎಲ್ ತಗೊಂಡು 30 ದಿನ ಆದ ಮೇಲೆ ಪರ್ಮನೆಂಟ್ ಲೈಸೆನ್ಸ್‌ಗೆ ಅರ್ಜಿ ಹಾಕಬಹುದು ಅಂತ ಗೈಡ್‌ಗಳು ಹೇಳ್ತವೆ. ವಯಸ್ಸಿನ ನಿಯಮ ಗಾಡಿ ಪ್ರಕಾರ ಬದಲಾಗುತ್ತದೆ, 18 ವರ್ಷದ ಒಳಗಿನವರಿಗೆ ಪೋಷಕರ ಒಪ್ಪಿಗೆ ಬೇಕು. ಸಾರಥಿ ಸೈಟ್ ಅಥವಾ ಆರ್‌ಟಿಒದಲ್ಲಿ ಖಚಿತ ಮಾಡಿಕೊಳ್ಳಿ.' },
          { t: 'ಗಾಡಿಗೆ: ಆರ್‌ಸಿ, ಇನ್ಶೂರೆನ್ಸ್', d: 'ಆರ್‌ಸಿ ನಿಮ್ಮ ಹೆಸರಿಗೆ ಬರಬೇಕು, ಇನ್ಶೂರೆನ್ಸ್ ಕೂಡ ನಿಮ್ಮ ಹೆಸರಿಗೆ. ಇವೆರಡೂ ಬೇರೆ ಬೇರೆ ಕೆಲಸ, ಎರಡೂ ಬೇಕು. ಯಾರು ಯಾವಾಗಲೊಳಗೆ ಫೈಲ್ ಮಾಡ್ತಾರೆ ಅಂತ ಬರೆದುಕೊಡಲು ನಮ್ಮನ್ನು ಕೇಳಿ.' },
          { t: 'ತನ್ನಿ', d: 'ID ಮತ್ತು ವಿಳಾಸದ ದಾಖಲೆ. 18 ವರ್ಷದ ಒಳಗಿದ್ದರೆ ಪೋಷಕರನ್ನು ಕರೆದುಕೊಂಡು ಬನ್ನಿ.' }
        ]
      },
      {
        key: 'month',
        title: 'ಮೊದಲ ತಿಂಗಳು',
        lede: 'ಹೊಸದಾಗಿ ಓಡಿಸುವ ಎಲ್ಲರಿಗೂ ಸಹಾಯ ಆಗುವ ಕೆಲವು ಅಭ್ಯಾಸಗಳು.',
        points: [
          { t: 'ಮೊದಲು ಶಾಂತ ರಸ್ತೆಯಲ್ಲಿ ಓಡಿಸಿ', d: 'ರಷ್ ಟೈಮ್‌ನಲ್ಲಿ ಮೇನ್ ರೋಡ್‌ಗೆ ಹೋಗುವ ಮೊದಲು ಖಾಲಿ ರಸ್ತೆ, ಖಾಲಿ ಸಮಯದಲ್ಲಿ ಅಭ್ಯಾಸ ಮಾಡಿ.' },
          { t: 'ಮೊದಲ ಸರ್ವಿಸ್ ಮಾಡಿಸಿ', d: 'ಯಾವಾಗ ಬರುತ್ತದೆ ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ. ಆಯಿಲ್, ಬ್ರೇಕ್, ಚೈನ್, ಟೈರ್ ಸಾಮಾನ್ಯವಾಗಿ ನೋಡುವ ವಿಷಯಗಳು.' },
          { t: 'ಪೇಪರ್ಸ್ ಒಂದೇ ಕಡೆ ಇಡಿ', d: 'ಆರ್‌ಸಿ, ಇನ್ಶೂರೆನ್ಸ್, ಪೊಲ್ಯೂಷನ್ ಸರ್ಟಿಫಿಕೇಟ್, ಲೈಸೆನ್ಸ್ ಒಂದೇ ಕವರ್‌ನಲ್ಲಿ, ಫೋನ್‌ನಲ್ಲೂ ಫೋಟೋ ಇರಲಿ.' },
          { t: 'ಮೊದಲ ದಿನದಿಂದಲೇ ಹೆಲ್ಮೆಟ್', d: 'ಯಾವ ಆಕ್ಸೆಸರಿಗಿಂತಲೂ ಒಳ್ಳೆಯ ಹೆಲ್ಮೆಟ್ ಮುಖ್ಯ.' }
        ]
      }
    ],
    stockTitle: '₹60,000 ಒಳಗಿನ ಸ್ಕೂಟರ್, ಬೈಕ್',
    stockLede: 'ಹೇಳಿದ ಬೆಲೆ, ಕಿಮೀ, ಓನರ್ ವಿವರ ಸಹಿತ. ಸ್ಟಾಕ್ ಕೆಲವು ದಿನಕ್ಕೊಮ್ಮೆ ಬದಲಾಗುತ್ತದೆ.',
    stockMore: 'ಎಲ್ಲಾ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಗಾಡಿಗಳನ್ನು ನೋಡಿ',
    closingTitle: 'ಎಲ್ಲಿಂದ ಶುರು ಮಾಡಬೇಕು ಅಂತ ಗೊತ್ತಿಲ್ಲವಾ?',
    closingBody: 'ನಿಮ್ಮ ಬಜೆಟ್, ಹೇಗೆ ಓಡಿಸ್ತೀರಿ ಅಂತ ಕಳಿಸಿ. ಮಾಡೆಲ್ ಗೊತ್ತಿರಬೇಕಾಗಿಲ್ಲ. ನೋಡಬೇಕಾದ ಗಾಡಿಗಳನ್ನು ನಾವು ಕಳಿಸ್ತೀವಿ.',
    closingCta: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ'
  },
  ta: {
    slug: 'first-bike',
    nav: 'முதல் பைக்',
    meta: {
      title: 'ஆனேக்கல்ல உங்க முதல் பைக், ஸ்கூட்டர் | TSV Motors',
      description: 'முதல் செகண்ட் ஹேண்ட் பைக் அல்லது ஸ்கூட்டர் தேர்வு: ஸ்கூட்டரா பைக்கா, பட்ஜெட்டுக்கு என்ன கிடைக்கும், தேவையான பேப்பர், லைசென்ஸ், முதல் மாச டிப்ஸ்.'
    },
    heroTitle: 'உங்க முதல் வண்டி, சுலபமா.',
    heroLede: 'உங்க பட்ஜெட்டும் எங்க ஓட்டுவீங்கன்னும் சொல்லுங்க. பொருந்துற செகண்ட் ஹேண்ட் ஸ்கூட்டர், பைக் போட்டோ அனுப்புறோம். முடிவு பண்றதுக்கு முன்னாடி ஒவ்வொரு பேப்பரையும் விளக்குறோம்.',
    cta: 'வாட்ஸ்அப்ல உங்க பட்ஜெட் சொல்லுங்க',
    ctaSecondary: '₹60,000-க்குள்ள வண்டிகளைப் பாருங்க',
    wa: 'வணக்கம், இது என் முதல் பைக், தேர்வு பண்ண உதவி வேணும்.\nபட்ஜெட்:\nஎங்க ஓட்டுவேன் (வீடு, காலேஜ், வேலை):\nஸ்கூட்டர் அல்லது பைக்:\nஎன்கிட்ட: எல்எல் / டிரைவிங் லைசென்ஸ் / இன்னும் இல்ல\n(web: first-bike · தமிழ்)',
    blocks: [
      {
        key: 'choose',
        title: 'ஸ்கூட்டரா, பைக்கா?',
        lede: 'ரெண்டும் சரிதான். நீங்க எப்படி ஓட்டுவீங்கன்னு பார்த்து தேர்ந்தெடுங்க, லுக் பார்த்து இல்ல.',
        points: [
          { t: 'ஸ்கூட்டர்: ஆரம்பிக்க சுலபம்', d: 'கியர், கிளட்ச் இல்ல, கத்துக்க சுலபம். சிட்டில குறைவான தூரத்துக்கும் பேக் வைக்கவும் நிறைய பேர் ஸ்கூட்டர் எடுப்பாங்க. இன்சூரன்ஸும் கொஞ்சம் குறைவா இருக்கும்.' },
          { t: 'பைக்: தூர ரோடுக்கு வசதி', d: 'கம்யூட்டர் பைக் அதிக தூரம் ஓட்ட வசதியா இருக்கும், பிக்கப் பிடிக்கும்னு நிறைய பேர் சொல்றாங்க. கியருக்குப் பழகிக்க சில நாள் ஆகும்.' },
          { t: 'மைலேஜ் நீங்க ஓட்டுற விதத்தைப் பொறுத்தது', d: 'ஒரு இன்சூரன்ஸ் கைடு படி பிரபலமான ஸ்கூட்டர் சுமார் 50 முதல் 65 கிமீ/லி, சிட்டி டிராஃபிக்ல கம்யூட்டர் பைக் சுமார் 45 முதல் 55. உங்க ஓட்டுறதைப் பொறுத்து மாறும், அந்த வண்டி எவ்வளவு தருதுன்னு ஓனர்கிட்ட கேளுங்க.' },
          { t: 'தெரியலையா? ரெண்டையும் ஓட்டிப் பாருங்க', d: 'ஷோரூம் வந்து ஸ்கூட்டர், பைக் ரெண்டுலயும் உட்கார்ந்து பாருங்க. லைசென்ஸ் கொண்டு வந்தா டெஸ்ட் ரைடு பத்தி கேளுங்க.' }
        ]
      },
      {
        key: 'budget',
        title: 'உங்க பட்ஜெட்டுக்கு பொதுவா என்ன கிடைக்கும்',
        lede: 'விலை வருஷம், கிமீ, ஓனர் எண்ணிக்கையைப் பொறுத்து மாறும். இது தோராயமான வழிகாட்டி, கோட் இல்ல. இன்னைக்கு என்ன இருக்குன்னு எங்ககிட்ட கேளுங்க.',
        points: [
          { t: 'குறைவான பட்ஜெட்', d: 'பொதுவா பழைய கம்யூட்டர் பைக், ஸ்கூட்டர். முன்னாடி சில ஓனர்கள் இருக்கலாம். பேப்பர், சர்வீஸ் ரெக்கார்டை இன்னும் கவனமா பாருங்க.' },
          { t: 'நடுத்தர பட்ஜெட்', d: 'பொதுவா புது ஸ்கூட்டர், கம்யூட்டர் பைக், குறைவான கிமீ, குறைவான ஓனர்கள்.' },
          { t: 'அதிக பட்ஜெட்', d: 'பொதுவா சமீபத்திய மாடல், 125cc அல்லது பெரிய பைக்.' },
          { t: 'கொஞ்சம் காசு தனியா வையுங்க', d: 'டிரான்ஸ்பர், இன்சூரன்ஸ், முதல் சர்வீஸுக்கு பட்ஜெட்டுல சுமார் 10 முதல் 15% வைங்கன்னு பையிங் கைடுகள் சொல்றாங்க.' }
        ]
      },
      {
        key: 'papers',
        title: 'தேவையான பேப்பர், லைசென்ஸ்',
        lede: 'லைசென்ஸை முன்னாடியே பாருங்க. அதுக்குத்தான் நேரம் ஆகும்.',
        points: [
          { t: 'முதல்ல லெர்னர்ஸ் லைசென்ஸ்', d: 'பரிவாகன் சாரதி சைட்ல ஆன்லைன்ல அப்ளை பண்ணி லெர்னர்ஸ் லைசென்ஸ் (எல்எல்) எடுங்க. எல்எல் இருந்தா லைசென்ஸ் இருக்கறவங்க பக்கத்துல இருக்கணும், வண்டியில L ஸ்டிக்கர் ஒட்டணும்.' },
          { t: 'அப்புறம் டிரைவிங் லைசென்ஸ்', d: 'எல்எல் எடுத்து 30 நாள் ஆனபிறகு பர்மனென்ட் லைசென்ஸுக்கு அப்ளை பண்ணலாம்னு கைடுகள் சொல்றாங்க. வயசு விதி வண்டிக்கு ஏத்தபடி மாறும், 18 வயசுக்குக் கீழ இருந்தா பெற்றோர் சம்மதம் வேணும். சாரதி சைட்ல இல்லன்னா ஆர்டிஓவுல உறுதிப்படுத்திக்கோங்க.' },
          { t: 'வண்டிக்கு: ஆர்சி, இன்சூரன்ஸ்', d: 'ஆர்சி உங்க பேருக்கு வரணும், இன்சூரன்ஸும் உங்க பேருக்கு. ரெண்டும் தனித்தனி வேலை, ரெண்டும் வேணும். யார் எப்ப ஃபைல் பண்றாங்கன்னு எழுதித் தர எங்ககிட்ட கேளுங்க.' },
          { t: 'கொண்டு வாங்க', d: 'ஐடி, முகவரி ஆதாரம். 18 வயசுக்குக் கீழன்னா பெற்றோரைக் கூட்டிட்டு வாங்க.' }
        ]
      },
      {
        key: 'month',
        title: 'முதல் மாசம்',
        lede: 'புதுசா ஓட்டுற எல்லாருக்கும் உதவற சில பழக்கங்கள்.',
        points: [
          { t: 'முதல்ல அமைதியான ரோட்ல ஓட்டுங்க', d: 'ரஷ் டைம்ல மெயின் ரோடுக்கு போறதுக்கு முன்னாடி, காலியான ரோடு, காலியான நேரத்துல பழகுங்க.' },
          { t: 'முதல் சர்வீஸ் பண்ணுங்க', d: 'எப்ப வரும்னு எங்ககிட்ட கேளுங்க. ஆயில், பிரேக், செயின், டயர் பொதுவா பார்க்கற விஷயங்கள்.' },
          { t: 'பேப்பரை ஒரே இடத்துல வையுங்க', d: 'ஆர்சி, இன்சூரன்ஸ், பொல்யூஷன் சர்டிஃபிகேட், லைசென்ஸ் ஒரே கவர்ல, போன்லயும் போட்டோ இருக்கட்டும்.' },
          { t: 'முதல் நாள்ல இருந்தே ஹெல்மெட்', d: 'எந்த அக்சசரியையும் விட நல்ல ஹெல்மெட் முக்கியம்.' }
        ]
      }
    ],
    stockTitle: '₹60,000-க்குள்ள ஸ்கூட்டர், பைக்',
    stockLede: 'சொன்ன விலை, கிமீ, ஓனர் விவரத்தோட. ஸ்டாக் சில நாளுக்கு ஒரு தடவை மாறும்.',
    stockMore: 'எல்லா செகண்ட் ஹேண்ட் வண்டிகளையும் பாருங்க',
    closingTitle: 'எங்க இருந்து ஆரம்பிக்கறதுன்னு தெரியலையா?',
    closingBody: 'உங்க பட்ஜெட்டும் எப்படி ஓட்டுவீங்கன்னும் அனுப்புங்க. மாடல் தெரிய வேண்டாம். பார்க்க வேண்டிய வண்டிகளை நாங்க அனுப்புறோம்.',
    closingCta: 'வாட்ஸ்அப்ல கேளுங்க'
  }
};

export const workBikeCopy: Record<Lang, WorkBikeCopy> = {
  en: {
    slug: 'bike-for-work',
    nav: 'Bike for work',
    meta: {
      title: 'Second-hand bikes for work and deliveries in Anekal | TSV Motors',
      description: 'Second-hand bikes and mopeds for commutes, factory shifts and deliveries around Anekal, Jigani and Attibele: running cost, comfort, load and servicing.'
    },
    heroTitle: 'A bike that works as hard as you do.',
    heroLede: 'For daily commutes, factory shifts and delivery rounds around Anekal. Tell us your route and your shift, and we will show second-hand bikes that suit it.',
    cta: 'Tell us your route on WhatsApp',
    ctaSecondary: 'See bikes in stock',
    wa: "Hi, I need a bike for work.\nWork: commute / factory shift / delivery\nDaily distance (km):\nBudget:\nLoad I carry (if any):\n(web: work-bike)",
    blocks: [
      {
        key: 'cost',
        title: 'Know your running cost before you buy',
        lede: 'Petrol is the cost you pay every day, so work it out with your own numbers.',
        points: [
          { t: 'A simple sum', d: 'Daily distance times working days, divided by the bike’s mileage, times the petrol price per litre. Do it for two bikes and compare.' },
          { t: 'Mileage in real riding', d: 'One insurer’s guide puts commuter bikes at about 45 to 55 km per litre in city traffic and scooters at about 50 to 65 in mixed riding. Your load, road and riding change this, so ask the owner what the bike has been giving.' },
          { t: 'Small engines usually cost less to run', d: 'Guides for delivery and work riders mostly point to 100 to 125cc commuter bikes for low fuel use and easy upkeep. Ask us what is in stock in that range.' },
          { t: 'Keep a little aside', d: 'Buying guides suggest keeping about 10 to 15% of the budget for transfer, insurance and a first service.' }
        ]
      },
      {
        key: 'comfort',
        title: 'Comfort for long days',
        lede: 'Eight or ten hours on a bike is different from a short ride. Check these when you sit on it.',
        points: [
          { t: 'Seat and posture', d: 'Sit on it for a few minutes. Your back should be easy and your feet should reach the ground.' },
          { t: 'Brakes, clutch, suspension', d: 'Ride over a bumpy patch. Press the brakes and the clutch many times. They should feel steady.' },
          { t: 'Tyres and chain', d: 'Heavy daily riding wears these faster. Look at the tread and the chain, and ask when they were changed.' },
          { t: 'Ride before you pay', d: 'Come with your work clothes and your usual bag. Ask for a test ride with your licence.' }
        ]
      },
      {
        key: 'load',
        title: 'If you carry a load',
        lede: 'Parcels, tools or a tiffin box change what suits you.',
        points: [
          { t: 'Mopeds for steady loads', d: 'A moped is built for easy riding and carrying. It is simple to ride and simple to look after. Ask us which mopeds are in stock.' },
          { t: 'Scooters for a bag and short stops', d: 'The floor space and under-seat storage help on short runs with many stops.' },
          { t: 'Bikes for longer routes', d: 'A commuter bike with a rear carrier suits longer distances. Tell us how much you carry so we can suggest.' },
          { t: 'Delivery work', d: 'Ask the platform you ride for what vehicle papers it needs, then ask us to show those papers on the bike before you pay.' }
        ]
      },
      {
        key: 'service',
        title: 'Servicing close by',
        lede: 'A bike that stops is a day without pay. Know where it will be looked after.',
        points: [
          { t: 'Our TVS showroom runs a workshop', d: 'It is about 2 km away on Anekal–Hosur Road. Ask us what it can look at on a second-hand bike of another make, and how to book.' },
          { t: 'Have a mechanic look first', d: 'Ask our workshop to look over the bike with you before you decide.' },
          { t: 'Plan the first service', d: 'Ask when the next service is due, so it does not fall on a busy week.' },
          { t: 'Spares for your make', d: 'Common commuter makes usually have spares and mechanics nearby. Ask us before you choose an unusual one.' }
        ]
      }
    ],
    stockTitle: 'Bikes and mopeds under ₹60,000',
    stockLede: 'Asking prices with kilometres and owners. Stock changes every few days.',
    stockScooters: 'Scooters in the same budget',
    stockMore: 'See all second-hand bikes',
    closingTitle: 'Starting a new job on Monday?',
    closingBody: 'Send your route, your shift and your budget. We will reply with bikes to look at, and tell you which papers to bring.',
    closingCta: 'Ask on WhatsApp'
  },
  kn: {
    slug: 'bike-for-work',
    nav: 'ಕೆಲಸಕ್ಕೆ ಬೈಕ್',
    meta: {
      title: 'ಆನೇಕಲ್‌ನಲ್ಲಿ ಕೆಲಸ, ಡೆಲಿವರಿಗೆ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್ | TSV Motors',
      description: 'ಆನೇಕಲ್, ಜಿಗಣಿ, ಬೊಮ್ಮಸಂದ್ರ, ಅತ್ತಿಬೆಲೆ, ಚಂದಾಪುರ ಸುತ್ತ ದಿನದ ಓಡಾಟ, ಫ್ಯಾಕ್ಟರಿ ಶಿಫ್ಟ್, ಡೆಲಿವರಿ ಕೆಲಸಕ್ಕೆ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್, ಮೊಪೆಡ್. ರನ್ನಿಂಗ್ ಕಾಸ್ಟ್, ಆರಾಮ, ಲೋಡ್, ಸರ್ವಿಸ್ ವಿವರ.'
    },
    heroTitle: 'ನಿಮ್ಮಷ್ಟೇ ದುಡಿಯುವ ಬೈಕ್.',
    heroLede: 'ಆನೇಕಲ್ ಸುತ್ತ ದಿನದ ಓಡಾಟ, ಫ್ಯಾಕ್ಟರಿ ಶಿಫ್ಟ್, ಡೆಲಿವರಿಗೆ. ನಿಮ್ಮ ರೂಟ್, ಶಿಫ್ಟ್ ಹೇಳಿ, ಹೊಂದುವ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್ ತೋರಿಸ್ತೀವಿ.',
    cta: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನಿಮ್ಮ ರೂಟ್ ಹೇಳಿ',
    ctaSecondary: 'ಸ್ಟಾಕ್‌ನಲ್ಲಿರುವ ಗಾಡಿ ನೋಡಿ',
    wa: 'ನಮಸ್ಕಾರ, ಕೆಲಸಕ್ಕೆ ಬೈಕ್ ಬೇಕು.\nಕೆಲಸ: ಓಡಾಟ / ಫ್ಯಾಕ್ಟರಿ ಶಿಫ್ಟ್ / ಡೆಲಿವರಿ\nದಿನಕ್ಕೆ ಎಷ್ಟು ಕಿಮೀ:\nಬಜೆಟ್:\nಲೋಡ್ ಇದ್ದರೆ:\n(web: work-bike · ಕನ್ನಡ)',
    blocks: [
      {
        key: 'cost',
        title: 'ತಗೊಳ್ಳುವ ಮೊದಲು ರನ್ನಿಂಗ್ ಕಾಸ್ಟ್ ಲೆಕ್ಕ ಹಾಕಿ',
        lede: 'ಪೆಟ್ರೋಲ್ ಪ್ರತಿದಿನ ಕೊಡುವ ಖರ್ಚು. ನಿಮ್ಮದೇ ಲೆಕ್ಕದಲ್ಲಿ ನೋಡಿ.',
        points: [
          { t: 'ಸರಳ ಲೆಕ್ಕ', d: 'ದಿನದ ಕಿಮೀ ಗುಣಿಸು ಕೆಲಸದ ದಿನ, ಭಾಗಿಸು ಬೈಕ್ ಮೈಲೇಜ್, ಗುಣಿಸು ಪೆಟ್ರೋಲ್ ಲೀಟರ್ ಬೆಲೆ. ಎರಡು ಬೈಕ್‌ಗೆ ಮಾಡಿ ಹೋಲಿಸಿ.' },
          { t: 'ನಿಜವಾದ ಓಡಾಟದಲ್ಲಿ ಮೈಲೇಜ್', d: 'ಒಂದು ಇನ್ಶೂರೆನ್ಸ್ ಕಂಪನಿಯ ಗೈಡ್ ಪ್ರಕಾರ ಸಿಟಿ ಟ್ರಾಫಿಕ್‌ನಲ್ಲಿ ಕಮ್ಯೂಟರ್ ಬೈಕ್ ಸುಮಾರು 45 ರಿಂದ 55 ಕಿಮೀ/ಲೀ, ಸ್ಕೂಟರ್ ಸುಮಾರು 50 ರಿಂದ 65. ಲೋಡ್, ರಸ್ತೆ, ಓಡಿಸುವ ರೀತಿಯಿಂದ ಬದಲಾಗುತ್ತದೆ. ಆ ಬೈಕ್ ಎಷ್ಟು ಕೊಡ್ತಾ ಇತ್ತು ಅಂತ ಓನರ್‌ನ್ನು ಕೇಳಿ.' },
          { t: 'ಚಿಕ್ಕ ಎಂಜಿನ್ ಸಾಮಾನ್ಯವಾಗಿ ಕಡಿಮೆ ಖರ್ಚು', d: 'ಡೆಲಿವರಿ, ಕೆಲಸದ ರೈಡರ್‌ಗಳಿಗೆ ಗೈಡ್‌ಗಳು ಹೆಚ್ಚಾಗಿ 100 ರಿಂದ 125cc ಕಮ್ಯೂಟರ್ ಬೈಕ್ ಹೇಳ್ತವೆ, ಪೆಟ್ರೋಲ್ ಕಡಿಮೆ, ನಿರ್ವಹಣೆ ಸುಲಭ. ಆ ರೇಂಜ್‌ನಲ್ಲಿ ಏನಿದೆ ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ.' },
          { t: 'ಸ್ವಲ್ಪ ಹಣ ಬೇರೆ ಇಡಿ', d: 'ಟ್ರಾನ್ಸ್‌ಫರ್, ಇನ್ಶೂರೆನ್ಸ್, ಮೊದಲ ಸರ್ವಿಸ್‌ಗೆ ಬಜೆಟ್‌ನ ಸುಮಾರು 10 ರಿಂದ 15% ಇಡಿ ಅಂತ ಬೈಯಿಂಗ್ ಗೈಡ್‌ಗಳು ಹೇಳ್ತವೆ.' }
        ]
      },
      {
        key: 'comfort',
        title: 'ದಿನವಿಡೀ ಆರಾಮ',
        lede: 'ಎಂಟು, ಹತ್ತು ಗಂಟೆ ಬೈಕ್ ಮೇಲೆ ಇರುವುದು ಚಿಕ್ಕ ರೈಡ್‌ಗಿಂತ ಬೇರೆ. ಕೂತು ನೋಡುವಾಗ ಇವನ್ನು ಗಮನಿಸಿ.',
        points: [
          { t: 'ಸೀಟ್, ಕೂರುವ ಭಂಗಿ', d: 'ಕೆಲವು ನಿಮಿಷ ಕೂತು ನೋಡಿ. ಬೆನ್ನು ಆರಾಮವಾಗಿರಬೇಕು, ಕಾಲು ನೆಲಕ್ಕೆ ತಲುಪಬೇಕು.' },
          { t: 'ಬ್ರೇಕ್, ಕ್ಲಚ್, ಸಸ್ಪೆನ್ಷನ್', d: 'ಹೊಂಡ ಇರುವ ರಸ್ತೆಯಲ್ಲಿ ಓಡಿಸಿ. ಬ್ರೇಕ್, ಕ್ಲಚ್ ಹಲವು ಬಾರಿ ಒತ್ತಿ ನೋಡಿ. ಸ್ಥಿರವಾಗಿ ಅನಿಸಬೇಕು.' },
          { t: 'ಟೈರ್, ಚೈನ್', d: 'ದಿನವೂ ಹೆಚ್ಚು ಓಡಿಸಿದರೆ ಇವು ಬೇಗ ಸವೆಯುತ್ತವೆ. ಟೈರ್ ಗ್ರಿಪ್, ಚೈನ್ ನೋಡಿ, ಯಾವಾಗ ಬದಲಾಯಿಸಿದ್ದು ಅಂತ ಕೇಳಿ.' },
          { t: 'ದುಡ್ಡು ಕೊಡುವ ಮೊದಲು ಓಡಿಸಿ', d: 'ನಿಮ್ಮ ಕೆಲಸದ ಬಟ್ಟೆ, ಬ್ಯಾಗ್ ಜೊತೆ ಬನ್ನಿ. ಲೈಸೆನ್ಸ್ ತಂದು ಟೆಸ್ಟ್ ರೈಡ್ ಬಗ್ಗೆ ಕೇಳಿ.' }
        ]
      },
      {
        key: 'load',
        title: 'ಲೋಡ್ ಒಯ್ಯುವುದಿದ್ದರೆ',
        lede: 'ಪಾರ್ಸೆಲ್, ಟೂಲ್ಸ್, ಟಿಫಿನ್ ಬಾಕ್ಸ್: ಲೋಡ್ ಇದ್ದರೆ ಯಾವುದು ಹೊಂದುತ್ತದೆ ಅಂತ ಬದಲಾಗುತ್ತದೆ.',
        points: [
          { t: 'ಸ್ಥಿರ ಲೋಡ್‌ಗೆ ಮೊಪೆಡ್', d: 'ಮೊಪೆಡ್ ಆರಾಮದ ಓಡಾಟ, ಲೋಡ್ ಒಯ್ಯಲು ಮಾಡಿದ್ದು. ಓಡಿಸಲು ಸುಲಭ, ನೋಡಿಕೊಳ್ಳಲೂ ಸುಲಭ. ಯಾವ ಮೊಪೆಡ್ ಸ್ಟಾಕ್‌ನಲ್ಲಿದೆ ಅಂತ ಕೇಳಿ.' },
          { t: 'ಬ್ಯಾಗ್, ಚಿಕ್ಕ ಸ್ಟಾಪ್‌ಗಳಿಗೆ ಸ್ಕೂಟರ್', d: 'ಫ್ಲೋರ್ ಜಾಗ, ಸೀಟ್ ಕೆಳಗಿನ ಸ್ಟೋರೇಜ್ ಚಿಕ್ಕ ದೂರ, ಹೆಚ್ಚು ಸ್ಟಾಪ್ ಇರುವ ಕೆಲಸಕ್ಕೆ ಸಹಾಯ.' },
          { t: 'ದೂರದ ರೂಟ್‌ಗೆ ಬೈಕ್', d: 'ಹಿಂದೆ ಕ್ಯಾರಿಯರ್ ಇರುವ ಕಮ್ಯೂಟರ್ ಬೈಕ್ ಹೆಚ್ಚು ದೂರಕ್ಕೆ ಹೊಂದುತ್ತದೆ. ಎಷ್ಟು ಲೋಡ್ ಒಯ್ಯುತ್ತೀರಿ ಅಂತ ಹೇಳಿ, ನಾವು ಸಲಹೆ ಕೊಡ್ತೀವಿ.' },
          { t: 'ಡೆಲಿವರಿ ಕೆಲಸ', d: 'ನೀವು ಕೆಲಸ ಮಾಡುವ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ನಲ್ಲಿ ಗಾಡಿಯ ಯಾವ ದಾಖಲೆ ಬೇಕು ಅಂತ ಕೇಳಿ, ದುಡ್ಡು ಕೊಡುವ ಮೊದಲು ಆ ಪೇಪರ್ಸ್ ತೋರಿಸಲು ನಮ್ಮನ್ನು ಕೇಳಿ.' }
        ]
      },
      {
        key: 'service',
        title: 'ಹತ್ತಿರದಲ್ಲೇ ಸರ್ವಿಸ್',
        lede: 'ಗಾಡಿ ನಿಂತರೆ ಆ ದಿನದ ಸಂಬಳ ಹೋಗುತ್ತದೆ. ಎಲ್ಲಿ ನೋಡಿಕೊಳ್ಳುತ್ತಾರೆ ಅಂತ ಮೊದಲೇ ತಿಳಿಯಿರಿ.',
        points: [
          { t: 'ನಮ್ಮ TVS ಶೋರೂಂನಲ್ಲಿ ವರ್ಕ್‌ಶಾಪ್ ಇದೆ', d: 'ಆನೇಕಲ್–ಹೊಸೂರು ರಸ್ತೆಯಲ್ಲಿ ಇಲ್ಲಿಂದ ಸುಮಾರು 2 ಕಿಮೀ. ಬೇರೆ ಕಂಪನಿಯ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್‌ಗೆ ಅಲ್ಲಿ ಏನು ನೋಡ್ತಾರೆ, ಬುಕ್ ಮಾಡುವುದು ಹೇಗೆ ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ.' },
          { t: 'ಮೊದಲು ಮೆಕ್ಯಾನಿಕ್ ನೋಡಲಿ', d: 'ನಿರ್ಧರಿಸುವ ಮೊದಲು ನಮ್ಮ ವರ್ಕ್‌ಶಾಪ್‌ನವರು ನಿಮ್ಮ ಜೊತೆ ಬೈಕ್ ನೋಡಲಿ ಅಂತ ಕೇಳಿ.' },
          { t: 'ಮೊದಲ ಸರ್ವಿಸ್ ಪ್ಲಾನ್ ಮಾಡಿ', d: 'ಮುಂದಿನ ಸರ್ವಿಸ್ ಯಾವಾಗ ಅಂತ ಕೇಳಿ, ಬ್ಯುಸಿ ವಾರದಲ್ಲಿ ಬರದಂತೆ.' },
          { t: 'ನಿಮ್ಮ ಕಂಪನಿಯ ಸ್ಪೇರ್ಸ್', d: 'ಸಾಮಾನ್ಯ ಕಮ್ಯೂಟರ್ ಕಂಪನಿಗಳಿಗೆ ಸ್ಪೇರ್ಸ್, ಮೆಕ್ಯಾನಿಕ್ ಹತ್ತಿರದಲ್ಲೇ ಸಿಗುತ್ತಾರೆ. ಅಪರೂಪದ ಮಾಡೆಲ್ ಆರಿಸುವ ಮೊದಲು ನಮ್ಮನ್ನು ಕೇಳಿ.' }
        ]
      }
    ],
    stockTitle: '₹60,000 ಒಳಗಿನ ಬೈಕ್, ಮೊಪೆಡ್',
    stockLede: 'ಹೇಳಿದ ಬೆಲೆ, ಕಿಮೀ, ಓನರ್ ವಿವರ ಸಹಿತ. ಸ್ಟಾಕ್ ಕೆಲವು ದಿನಕ್ಕೊಮ್ಮೆ ಬದಲಾಗುತ್ತದೆ.',
    stockScooters: 'ಇದೇ ಬಜೆಟ್‌ನ ಸ್ಕೂಟರ್‌ಗಳು',
    stockMore: 'ಎಲ್ಲಾ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಗಾಡಿಗಳನ್ನು ನೋಡಿ',
    closingTitle: 'ಸೋಮವಾರದಿಂದ ಹೊಸ ಕೆಲಸ ಶುರುನಾ?',
    closingBody: 'ನಿಮ್ಮ ರೂಟ್, ಶಿಫ್ಟ್, ಬಜೆಟ್ ಕಳಿಸಿ. ನೋಡಬೇಕಾದ ಗಾಡಿಗಳನ್ನು, ತರಬೇಕಾದ ಪೇಪರ್ಸ್ ಅನ್ನು ನಾವು ಹೇಳ್ತೀವಿ.',
    closingCta: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ'
  },
  ta: {
    slug: 'bike-for-work',
    nav: 'வேலைக்கு பைக்',
    meta: {
      title: 'ஆனேக்கல்ல வேலை, டெலிவரிக்கு செகண்ட் ஹேண்ட் பைக் | TSV Motors',
      description: 'ஆனேக்கல், ஜிகனி, பொம்மசந்திரா, அத்திப்பள்ளி, சந்தாபுரா சுத்தி தினசரி போக்குவரத்து, ஃபேக்டரி ஷிஃப்ட், டெலிவரி வேலைக்கு செகண்ட் ஹேண்ட் பைக், மொபெட். ரன்னிங் காஸ்ட், வசதி, லோடு, சர்வீஸ் விவரம்.'
    },
    heroTitle: 'உங்கள மாதிரியே உழைக்கிற பைக்.',
    heroLede: 'ஆனேக்கல் சுத்தி தினசரி போக்குவரத்து, ஃபேக்டரி ஷிஃப்ட், டெலிவரிக்கு. உங்க ரூட், ஷிஃப்ட் சொல்லுங்க, பொருந்துற செகண்ட் ஹேண்ட் பைக் காட்டுறோம்.',
    cta: 'வாட்ஸ்அப்ல உங்க ரூட் சொல்லுங்க',
    ctaSecondary: 'ஸ்டாக்ல இருக்கற வண்டிகளைப் பாருங்க',
    wa: 'வணக்கம், வேலைக்கு பைக் வேணும்.\nவேலை: போக்குவரத்து / ஃபேக்டரி ஷிஃப்ட் / டெலிவரி\nதினமும் எத்தனை கிமீ:\nபட்ஜெட்:\nலோடு இருந்தா:\n(web: work-bike · தமிழ்)',
    blocks: [
      {
        key: 'cost',
        title: 'வாங்கறதுக்கு முன்னாடி ரன்னிங் காஸ்ட் கணக்கு போடுங்க',
        lede: 'பெட்ரோல் தினமும் ஆகற செலவு. உங்க சொந்த கணக்குல பாருங்க.',
        points: [
          { t: 'சின்ன கணக்கு', d: 'தினசரி கிமீ பெருக்கல் வேலை நாள், வகுத்தல் பைக் மைலேஜ், பெருக்கல் பெட்ரோல் லிட்டர் விலை. ரெண்டு பைக்குக்கு போட்டு ஒப்பிடுங்க.' },
          { t: 'நிஜமா ஓட்டறப்ப மைலேஜ்', d: 'ஒரு இன்சூரன்ஸ் கைடு படி சிட்டி டிராஃபிக்ல கம்யூட்டர் பைக் சுமார் 45 முதல் 55 கிமீ/லி, ஸ்கூட்டர் சுமார் 50 முதல் 65. லோடு, ரோடு, ஓட்டுற விதம் பொறுத்து மாறும். அந்த பைக் எவ்வளவு கொடுத்துச்சுன்னு ஓனர்கிட்ட கேளுங்க.' },
          { t: 'சின்ன இன்ஜின் பொதுவா செலவு குறைவு', d: 'டெலிவரி, வேலை ரைடர்களுக்கு கைடுகள் பெரும்பாலும் 100 முதல் 125cc கம்யூட்டர் பைக்கை சொல்றாங்க, பெட்ரோல் குறைவு, பராமரிப்பு சுலபம். அந்த ரேஞ்சுல என்ன இருக்குன்னு எங்ககிட்ட கேளுங்க.' },
          { t: 'கொஞ்சம் காசு தனியா வையுங்க', d: 'டிரான்ஸ்பர், இன்சூரன்ஸ், முதல் சர்வீஸுக்கு பட்ஜெட்டுல சுமார் 10 முதல் 15% வைங்கன்னு பையிங் கைடுகள் சொல்றாங்க.' }
        ]
      },
      {
        key: 'comfort',
        title: 'நாள் முழுக்க வசதி',
        lede: 'எட்டு, பத்து மணி நேரம் பைக்ல இருக்கறது சின்ன ரைடை விட வேற. உட்கார்ந்து பார்க்கறப்ப இதெல்லாம் கவனிங்க.',
        points: [
          { t: 'சீட், உட்காரற விதம்', d: 'சில நிமிஷம் உட்கார்ந்து பாருங்க. முதுகு வசதியா இருக்கணும், கால் தரையில எட்டணும்.' },
          { t: 'பிரேக், கிளட்ச், சஸ்பென்ஷன்', d: 'குண்டு குழி இருக்கற ரோட்ல ஓட்டுங்க. பிரேக், கிளட்ச் பல தடவை அழுத்திப் பாருங்க. நிலையா இருக்கணும்.' },
          { t: 'டயர், செயின்', d: 'தினமும் அதிகம் ஓட்டுனா இது சீக்கிரம் தேயும். டயர் கிரிப், செயினைப் பாருங்க, எப்ப மாத்தினாங்கன்னு கேளுங்க.' },
          { t: 'பணம் கொடுக்கறதுக்கு முன்னாடி ஓட்டிப் பாருங்க', d: 'உங்க வேலை உடை, பையோட வாங்க. லைசென்ஸ் கொண்டு வந்து டெஸ்ட் ரைடு பத்தி கேளுங்க.' }
        ]
      },
      {
        key: 'load',
        title: 'லோடு எடுத்துட்டு போனா',
        lede: 'பார்சல், டூல்ஸ், டிஃபன் பாக்ஸ்: லோடு இருந்தா எது பொருந்தும்னு மாறும்.',
        points: [
          { t: 'நிலையான லோடுக்கு மொபெட்', d: 'மொபெட் வசதியா ஓட்டவும் லோடு எடுத்துட்டு போகவும் செஞ்சது. ஓட்ட சுலபம், பார்த்துக்கவும் சுலபம். எந்த மொபெட் ஸ்டாக்ல இருக்குன்னு கேளுங்க.' },
          { t: 'பை, சின்ன ஸ்டாப்புகளுக்கு ஸ்கூட்டர்', d: 'ஃப்ளோர் இடம், சீட்டுக்கு கீழ ஸ்டோரேஜ் சின்ன தூரம், நிறைய ஸ்டாப் இருக்கற வேலைக்கு உதவும்.' },
          { t: 'தூர ரூட்டுக்கு பைக்', d: 'பின்னாடி கேரியர் இருக்கற கம்யூட்டர் பைக் அதிக தூரத்துக்கு பொருந்தும். எவ்வளவு லோடு எடுத்துட்டு போவீங்கன்னு சொல்லுங்க, நாங்க சொல்றோம்.' },
          { t: 'டெலிவரி வேலை', d: 'நீங்க வேலை செய்யற பிளாட்ஃபார்ம்ல வண்டிக்கு என்ன ஆவணம் வேணும்னு கேளுங்க, பணம் கொடுக்கறதுக்கு முன்னாடி அந்த பேப்பரைக் காட்டச் சொல்லுங்க.' }
        ]
      },
      {
        key: 'service',
        title: 'பக்கத்துலயே சர்வீஸ்',
        lede: 'வண்டி நின்னா அன்னைக்கு சம்பளம் போச்சு. எங்க பார்த்துப்பாங்கன்னு முன்னாடியே தெரிஞ்சுக்கோங்க.',
        points: [
          { t: 'எங்க TVS ஷோரூம்ல வொர்க்ஷாப் இருக்கு', d: 'ஆனேக்கல்–ஓசூர் ரோட்ல இங்க இருந்து சுமார் 2 கிமீ. வேற கம்பெனி செகண்ட் ஹேண்ட் பைக்குக்கு அங்க என்ன பார்ப்பாங்க, எப்படி புக் பண்றதுன்னு எங்ககிட்ட கேளுங்க.' },
          { t: 'முதல்ல மெக்கானிக் பார்க்கட்டும்', d: 'முடிவு பண்றதுக்கு முன்னாடி எங்க வொர்க்ஷாப் ஆளை உங்களோட சேர்ந்து பைக்கைப் பார்க்கச் சொல்லுங்க.' },
          { t: 'முதல் சர்வீஸை பிளான் பண்ணுங்க', d: 'அடுத்த சர்வீஸ் எப்பன்னு கேளுங்க, பிஸியான வாரத்துல வராம இருக்க.' },
          { t: 'உங்க கம்பெனிக்கு ஸ்பேர்ஸ்', d: 'பொதுவான கம்யூட்டர் கம்பெனிகளுக்கு ஸ்பேர்ஸ், மெக்கானிக் பக்கத்துலயே கிடைக்கும். அபூர்வமான மாடல் எடுக்கறதுக்கு முன்னாடி எங்ககிட்ட கேளுங்க.' }
        ]
      }
    ],
    stockTitle: '₹60,000-க்குள்ள பைக், மொபெட்',
    stockLede: 'சொன்ன விலை, கிமீ, ஓனர் விவரத்தோட. ஸ்டாக் சில நாளுக்கு ஒரு தடவை மாறும்.',
    stockScooters: 'இதே பட்ஜெட்டுல ஸ்கூட்டர்கள்',
    stockMore: 'எல்லா செகண்ட் ஹேண்ட் வண்டிகளையும் பாருங்க',
    closingTitle: 'திங்கள்ல இருந்து புது வேலையா?',
    closingBody: 'உங்க ரூட், ஷிஃப்ட், பட்ஜெட் அனுப்புங்க. பார்க்க வேண்டிய வண்டிகளையும் கொண்டு வர வேண்டிய பேப்பரையும் நாங்க சொல்றோம்.',
    closingCta: 'வாட்ஸ்அப்ல கேளுங்க'
  }
};

export const loanPageCopy: Record<Lang, LoanPageCopy> = {
  en: {
    slug: 'loan',
    nav: 'Bike loan',
    meta: {
      title: 'Second-hand bike loan in Anekal: what to bring | TSV Motors',
      description: 'Second-hand bike loan in Anekal: what lenders look at, documents for salaried, self-employed, farmers and students, and how the down payment works.'
    },
    heroTitle: 'Planning a loan for a second-hand bike?',
    heroLede: 'Know what to bring before you apply. Lenders differ, so we tell you what is usual and then ask the lender for the rest.',
    cta: 'Ask about a loan on WhatsApp',
    wa: "Hi, I'd like a loan on a second-hand bike.\nBike I like:\nBudget:\nDown payment I can make:\nI am: salaried / self-employed / a farmer / a student\n(web: loan-page)",
    noteTitle: 'Read this first',
    note: 'This page is general guidance, not an offer. Lenders set their own rules, rates and approvals. Ask us which lenders work with us and what they need, and get every figure in writing from the lender.',
    looksTitle: 'What lenders usually look at',
    looks: [
      { t: 'Who you are', d: 'ID and address proof, and a recent photo. Aadhaar and PAN are common.' },
      { t: 'Your income', d: 'Proof that you can pay each month: salary slips, bank statements or business papers.' },
      { t: 'The bike', d: 'The RC, valid insurance and clear papers. Many lenders fund only bikes up to about five years old, so an older bike may need another way to pay.' },
      { t: 'Your repayment record', d: 'Some lenders look at how you have repaid earlier loans, if you had any. Ask the lender what they check.' }
    ],
    docsTitle: 'Documents to bring',
    docsLede: 'Lists differ by lender. This is the usual set, so you can gather it early.',
    docs: [
      { who: 'Salaried', list: ['ID and address proof (Aadhaar, PAN, voter ID)', 'Recent salary slips', 'Bank statements of the account where salary comes', 'Employee ID card or offer letter', 'Passport-size photos'] },
      { who: 'Self-employed', list: ['ID and address proof (Aadhaar, PAN)', 'Bank statements for the last several months', 'Business proof (shop licence, GST or similar), and income tax returns if you file them', 'Passport-size photos'] },
      { who: 'Farmer', list: ['ID and address proof (Aadhaar, PAN)', 'Bank statements', 'Land or crop papers, and any other income proof', 'Passport-size photos', 'Ask the lender which land papers they accept'] },
      { who: 'Student, with a parent or guardian', list: ['The parent’s or guardian’s ID, address proof and income papers, as for a salaried or self-employed person', 'The student’s ID and college ID', 'The guardian comes with you to sign', 'Ask the lender whether a student can be the borrower'] }
    ],
    docsBike: 'For the bike, we will show you the RC, insurance and, if it ever had a loan, the bank’s NOC.',
    downTitle: 'How the down payment works',
    down: [
      { t: 'You pay part, the lender pays the rest', d: 'The part you pay yourself is the down payment. Lenders commonly ask for about 10 to 30% of the bike’s value, but each decides its own.' },
      { t: 'The lender values the bike', d: 'The lender may value the bike below the asking price. You then pay the difference in cash on top of the down payment.' },
      { t: 'An example with round numbers', d: 'If a lender valued a bike at ₹40,000 and asked for 20% down, the down payment would be ₹8,000 and the loan ₹32,000. This is only arithmetic to show the idea, not an offer or a quote.' },
      { t: 'Keep money for the extras', d: 'Transfer, insurance and the first service come on top. Guides suggest about 10 to 15% of the budget.' }
    ],
    stepsTitle: 'Steps',
    steps: [
      { t: 'Choose the bike', d: 'Pick one you like and ask us for its papers.' },
      { t: 'Gather your documents', d: 'Use the list for your situation. Photos on your phone are a good start.' },
      { t: 'Apply with the lender', d: 'Ask us which lenders work with us and how to apply.' },
      { t: 'Lender checks and approves', d: 'The lender checks your papers and the bike. Ask how long it takes and when you will hear.' },
      { t: 'Pay the down payment, sign, collect', d: 'The RC transfer and insurance follow. Ask us to write down who files them and by when.' }
    ],
    faqTitle: 'Loan questions',
    faq: [
      { q: 'How much loan can I get?', a: 'The lender decides, based on your income, the bike’s value and its age. Ask the lender for the amount in writing.' },
      { q: 'Can I get a loan on any second-hand bike?', a: 'Not always. Many lenders prefer bikes up to about five years old with clear papers and no earlier loan pending. Ask us before you fall for a bike.' },
      { q: 'What if I have no salary slip?', a: 'Self-employed riders and farmers can usually show bank statements and business or land papers instead. Ask the lender what they accept.' },
      { q: 'Will you tell me the interest rate and EMI?', a: 'Rates and EMI come from the lender, and they change by person and bike. Ask the lender for the full figures, including all fees, before you sign.' }
    ],
    closingTitle: 'Send your details, we will tell you what to bring',
    closingBody: 'Tell us the bike you like, your down payment and how you earn. We will tell you which papers to gather.',
    closingCta: 'Ask on WhatsApp'
  },
  kn: {
    slug: 'loan',
    nav: 'ಬೈಕ್ ಲೋನ್',
    meta: {
      title: 'ಆನೇಕಲ್‌ನಲ್ಲಿ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್ ಲೋನ್: ಏನು ತರಬೇಕು | TSV Motors',
      description: 'ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್ ಲೋನ್‌ಗೆ ಲೆಂಡರ್ ಸಾಮಾನ್ಯವಾಗಿ ಏನು ನೋಡ್ತಾರೆ, ಸಂಬಳದವರು, ಸ್ವಂತ ಕೆಲಸದವರು, ರೈತರು, ವಿದ್ಯಾರ್ಥಿಗಳು ತರಬೇಕಾದ ದಾಖಲೆ, ಡೌನ್ ಪೇಮೆಂಟ್ ಹೇಗೆ, ಹಂತಗಳು.'
    },
    heroTitle: 'ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್‌ಗೆ ಲೋನ್ ಯೋಚನೆ ಇದೆಯಾ?',
    heroLede: 'ಅರ್ಜಿ ಹಾಕುವ ಮೊದಲು ಏನು ತರಬೇಕು ಅಂತ ತಿಳಿಯಿರಿ. ಲೆಂಡರ್‌ಗಳು ಬೇರೆ ಬೇರೆ, ಹಾಗಾಗಿ ಸಾಮಾನ್ಯವಾಗಿ ಏನು ಅಂತ ನಾವು ಹೇಳ್ತೀವಿ, ಉಳಿದದ್ದು ಲೆಂಡರ್‌ನ್ನು ಕೇಳ್ತೀವಿ.',
    cta: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಲೋನ್ ಬಗ್ಗೆ ಕೇಳಿ',
    wa: 'ನಮಸ್ಕಾರ, ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್‌ಗೆ ಲೋನ್ ಬೇಕು.\nಇಷ್ಟವಾದ ಬೈಕ್:\nಬಜೆಟ್:\nಡೌನ್ ಪೇಮೆಂಟ್ ಎಷ್ಟು ಕೊಡಬಹುದು:\nನಾನು: ಸಂಬಳದವರು / ಸ್ವಂತ ಕೆಲಸ / ರೈತ / ವಿದ್ಯಾರ್ಥಿ\n(web: loan-page · ಕನ್ನಡ)',
    noteTitle: 'ಮೊದಲು ಇದನ್ನು ಓದಿ',
    note: 'ಇದು ಸಾಮಾನ್ಯ ಮಾಹಿತಿ, ಆಫರ್ ಅಲ್ಲ. ನಿಯಮ, ಬಡ್ಡಿ, ಅನುಮೋದನೆ ಲೆಂಡರ್‌ನದ್ದು. ನಮ್ಮ ಜೊತೆ ಯಾವ ಲೆಂಡರ್‌ಗಳು ಕೆಲಸ ಮಾಡ್ತಾರೆ, ಅವರಿಗೆ ಏನು ಬೇಕು ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ. ಪ್ರತಿ ಅಂಕಿ ಲೆಂಡರ್‌ನಿಂದ ಬರವಣಿಗೆಯಲ್ಲಿ ತಗೊಳ್ಳಿ.',
    looksTitle: 'ಲೆಂಡರ್ ಸಾಮಾನ್ಯವಾಗಿ ಏನು ನೋಡ್ತಾರೆ',
    looks: [
      { t: 'ನೀವು ಯಾರು', d: 'ID, ವಿಳಾಸದ ದಾಖಲೆ, ಇತ್ತೀಚಿನ ಫೋಟೋ. ಆಧಾರ್, ಪ್ಯಾನ್ ಸಾಮಾನ್ಯ.' },
      { t: 'ನಿಮ್ಮ ಆದಾಯ', d: 'ಪ್ರತಿ ತಿಂಗಳು ಕಟ್ಟಬಲ್ಲಿರಿ ಅನ್ನುವುದಕ್ಕೆ ಪ್ರೂಫ್: ಸ್ಯಾಲರಿ ಸ್ಲಿಪ್, ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್, ಅಥವಾ ವ್ಯಾಪಾರದ ಪೇಪರ್ಸ್.' },
      { t: 'ಬೈಕ್', d: 'ಆರ್‌ಸಿ, ಇನ್ಶೂರೆನ್ಸ್ ಮಾನ್ಯವಾಗಿರಬೇಕು, ಪೇಪರ್ಸ್ ಕ್ಲೀನ್ ಇರಬೇಕು. ಹಲವು ಲೆಂಡರ್‌ಗಳು ಸುಮಾರು ಐದು ವರ್ಷದವರೆಗಿನ ಬೈಕ್‌ಗೆ ಮಾತ್ರ ಲೋನ್ ಕೊಡ್ತಾರೆ, ಹಳೆಯ ಬೈಕ್‌ಗೆ ಬೇರೆ ದಾರಿ ನೋಡಬೇಕಾಗಬಹುದು.' },
      { t: 'ನಿಮ್ಮ ಮರುಪಾವತಿ ದಾಖಲೆ', d: 'ಮೊದಲು ಲೋನ್ ಇದ್ದರೆ, ಅದನ್ನು ಹೇಗೆ ಕಟ್ಟಿದ್ದೀರಿ ಅಂತ ಕೆಲವು ಲೆಂಡರ್‌ಗಳು ನೋಡ್ತಾರೆ. ಏನು ಚೆಕ್ ಮಾಡ್ತಾರೆ ಅಂತ ಲೆಂಡರ್‌ನ್ನು ಕೇಳಿ.' }
    ],
    docsTitle: 'ತರಬೇಕಾದ ದಾಖಲೆಗಳು',
    docsLede: 'ಲೆಂಡರ್ ಪ್ರಕಾರ ಪಟ್ಟಿ ಬದಲಾಗುತ್ತದೆ. ಸಾಮಾನ್ಯ ಸೆಟ್ ಇದು, ಮೊದಲೇ ಜೋಡಿಸಿಟ್ಟುಕೊಳ್ಳಬಹುದು.',
    docs: [
      { who: 'ಸಂಬಳದವರು', list: ['ID ಮತ್ತು ವಿಳಾಸದ ದಾಖಲೆ (ಆಧಾರ್, ಪ್ಯಾನ್, ವೋಟರ್ ID)', 'ಇತ್ತೀಚಿನ ಸ್ಯಾಲರಿ ಸ್ಲಿಪ್', 'ಸಂಬಳ ಬರುವ ಖಾತೆಯ ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್', 'ಎಂಪ್ಲಾಯೀ ID ಕಾರ್ಡ್ ಅಥವಾ ಆಫರ್ ಲೆಟರ್', 'ಪಾಸ್‌ಪೋರ್ಟ್ ಸೈಜ್ ಫೋಟೋ'] },
      { who: 'ಸ್ವಂತ ಕೆಲಸದವರು', list: ['ID ಮತ್ತು ವಿಳಾಸದ ದಾಖಲೆ (ಆಧಾರ್, ಪ್ಯಾನ್)', 'ಕಳೆದ ಕೆಲವು ತಿಂಗಳ ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್', 'ವ್ಯಾಪಾರದ ಪ್ರೂಫ್ (ಅಂಗಡಿ ಲೈಸೆನ್ಸ್, GST ಅಥವಾ ಅಂಥದ್ದು), ರಿಟರ್ನ್ ಫೈಲ್ ಮಾಡಿದ್ದರೆ ಅದು', 'ಪಾಸ್‌ಪೋರ್ಟ್ ಸೈಜ್ ಫೋಟೋ'] },
      { who: 'ರೈತರು', list: ['ID ಮತ್ತು ವಿಳಾಸದ ದಾಖಲೆ (ಆಧಾರ್, ಪ್ಯಾನ್)', 'ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್', 'ಜಮೀನು ಅಥವಾ ಬೆಳೆ ದಾಖಲೆ, ಬೇರೆ ಆದಾಯದ ಪ್ರೂಫ್', 'ಪಾಸ್‌ಪೋರ್ಟ್ ಸೈಜ್ ಫೋಟೋ', 'ಯಾವ ಜಮೀನು ದಾಖಲೆ ಒಪ್ಪುತ್ತಾರೆ ಅಂತ ಲೆಂಡರ್‌ನ್ನು ಕೇಳಿ'] },
      { who: 'ವಿದ್ಯಾರ್ಥಿ, ಪೋಷಕರ ಜೊತೆ', list: ['ಪೋಷಕರ ID, ವಿಳಾಸದ ದಾಖಲೆ, ಆದಾಯದ ಪೇಪರ್ಸ್, ಸಂಬಳದವರು ಅಥವಾ ಸ್ವಂತ ಕೆಲಸದವರ ಹಾಗೆ', 'ವಿದ್ಯಾರ್ಥಿಯ ID ಮತ್ತು ಕಾಲೇಜ್ ID', 'ಸಹಿ ಮಾಡಲು ಪೋಷಕರು ಜೊತೆ ಬರಬೇಕು', 'ವಿದ್ಯಾರ್ಥಿಯೇ ಸಾಲ ಪಡೆಯಬಹುದಾ ಅಂತ ಲೆಂಡರ್‌ನ್ನು ಕೇಳಿ'] }
    ],
    docsBike: 'ಬೈಕ್‌ಗೆ, ಆರ್‌ಸಿ, ಇನ್ಶೂರೆನ್ಸ್, ಅದಕ್ಕೆ ಯಾವಾಗಲಾದರೂ ಲೋನ್ ಇದ್ದಿದ್ದರೆ ಬ್ಯಾಂಕ್ NOC ಅನ್ನು ನಾವು ತೋರಿಸ್ತೀವಿ.',
    downTitle: 'ಡೌನ್ ಪೇಮೆಂಟ್ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
    down: [
      { t: 'ಸ್ವಲ್ಪ ನೀವು, ಉಳಿದದ್ದು ಲೆಂಡರ್', d: 'ನೀವೇ ಕೊಡುವ ಭಾಗ ಡೌನ್ ಪೇಮೆಂಟ್. ಬೈಕ್ ಮೌಲ್ಯದ ಸುಮಾರು 10 ರಿಂದ 30% ಕೇಳುವುದು ಸಾಮಾನ್ಯ, ಆದರೆ ಪ್ರತಿ ಲೆಂಡರ್ ತಮ್ಮದೇ ನಿರ್ಧರಿಸ್ತಾರೆ.' },
      { t: 'ಬೈಕ್ ಮೌಲ್ಯವನ್ನು ಲೆಂಡರ್ ಹಾಕ್ತಾರೆ', d: 'ಲೆಂಡರ್ ಬೈಕ್ ಮೌಲ್ಯವನ್ನು ಹೇಳಿದ ಬೆಲೆಗಿಂತ ಕಡಿಮೆ ಹಾಕಬಹುದು. ಆಗ ವ್ಯತ್ಯಾಸವನ್ನು ಡೌನ್ ಪೇಮೆಂಟ್ ಮೇಲೆ ಕ್ಯಾಶ್ ಕೊಡಬೇಕಾಗುತ್ತದೆ.' },
      { t: 'ದುಂಡು ಅಂಕಿಗಳ ಉದಾಹರಣೆ', d: 'ಲೆಂಡರ್ ಬೈಕ್ ಮೌಲ್ಯ ₹40,000 ಅಂತ ಹಾಕಿ 20% ಡೌನ್ ಕೇಳಿದರೆ, ಡೌನ್ ಪೇಮೆಂಟ್ ₹8,000, ಲೋನ್ ₹32,000. ಇದು ಕೇವಲ ಲೆಕ್ಕ, ಆಫರ್ ಅಥವಾ ಕೋಟ್ ಅಲ್ಲ.' },
      { t: 'ಬೇರೆ ಖರ್ಚಿಗೂ ಹಣ ಇಡಿ', d: 'ಟ್ರಾನ್ಸ್‌ಫರ್, ಇನ್ಶೂರೆನ್ಸ್, ಮೊದಲ ಸರ್ವಿಸ್ ಹೆಚ್ಚುವರಿ. ಬಜೆಟ್‌ನ ಸುಮಾರು 10 ರಿಂದ 15% ಅಂತ ಗೈಡ್‌ಗಳು ಹೇಳ್ತವೆ.' }
    ],
    stepsTitle: 'ಹಂತಗಳು',
    steps: [
      { t: 'ಬೈಕ್ ಆರಿಸಿ', d: 'ಇಷ್ಟವಾದದ್ದನ್ನು ಆರಿಸಿ, ಅದರ ಪೇಪರ್ಸ್ ತೋರಿಸಲು ನಮ್ಮನ್ನು ಕೇಳಿ.' },
      { t: 'ದಾಖಲೆ ಜೋಡಿಸಿ', d: 'ನಿಮ್ಮ ಸ್ಥಿತಿಗೆ ಹೊಂದುವ ಪಟ್ಟಿ ನೋಡಿ. ಫೋನ್‌ನಲ್ಲಿ ಫೋಟೋ ತೆಗೆದಿಟ್ಟರೆ ಒಳ್ಳೆಯ ಶುರು.' },
      { t: 'ಲೆಂಡರ್‌ಗೆ ಅರ್ಜಿ', d: 'ನಮ್ಮ ಜೊತೆ ಯಾವ ಲೆಂಡರ್‌ಗಳು ಕೆಲಸ ಮಾಡ್ತಾರೆ, ಹೇಗೆ ಅರ್ಜಿ ಹಾಕಬೇಕು ಅಂತ ಕೇಳಿ.' },
      { t: 'ಲೆಂಡರ್ ಚೆಕ್ ಮಾಡಿ ಒಪ್ಪುತ್ತಾರೆ', d: 'ಲೆಂಡರ್ ನಿಮ್ಮ ಪೇಪರ್ಸ್, ಬೈಕ್ ನೋಡ್ತಾರೆ. ಎಷ್ಟು ಸಮಯ ಹಿಡಿಯುತ್ತದೆ, ಯಾವಾಗ ಗೊತ್ತಾಗುತ್ತದೆ ಅಂತ ಕೇಳಿ.' },
      { t: 'ಡೌನ್ ಪೇಮೆಂಟ್, ಸಹಿ, ಗಾಡಿ ತಗೊಳ್ಳಿ', d: 'ಆಮೇಲೆ ಆರ್‌ಸಿ ಟ್ರಾನ್ಸ್‌ಫರ್, ಇನ್ಶೂರೆನ್ಸ್. ಯಾರು ಯಾವಾಗಲೊಳಗೆ ಫೈಲ್ ಮಾಡ್ತಾರೆ ಅಂತ ಬರೆದುಕೊಡಲು ಕೇಳಿ.' }
    ],
    faqTitle: 'ಲೋನ್ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳು',
    faq: [
      { q: 'ಎಷ್ಟು ಲೋನ್ ಸಿಗುತ್ತದೆ?', a: 'ನಿಮ್ಮ ಆದಾಯ, ಬೈಕ್ ಮೌಲ್ಯ, ಬೈಕ್ ವಯಸ್ಸು ನೋಡಿ ಲೆಂಡರ್ ನಿರ್ಧರಿಸ್ತಾರೆ. ಮೊತ್ತವನ್ನು ಲೆಂಡರ್‌ನಿಂದ ಬರವಣಿಗೆಯಲ್ಲಿ ಕೇಳಿ.' },
      { q: 'ಯಾವುದೇ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್‌ಗೆ ಲೋನ್ ಸಿಗುತ್ತದೆಯಾ?', a: 'ಯಾವಾಗಲೂ ಇಲ್ಲ. ಹಲವು ಲೆಂಡರ್‌ಗಳು ಸುಮಾರು ಐದು ವರ್ಷದ ಒಳಗಿನ, ಕ್ಲೀನ್ ಪೇಪರ್ಸ್ ಇರುವ, ಹಳೆಯ ಲೋನ್ ಬಾಕಿ ಇಲ್ಲದ ಬೈಕ್ ಇಷ್ಟಪಡ್ತಾರೆ. ಬೈಕ್ ಮೇಲೆ ಮನಸ್ಸಾಗುವ ಮೊದಲು ನಮ್ಮನ್ನು ಕೇಳಿ.' },
      { q: 'ಸ್ಯಾಲರಿ ಸ್ಲಿಪ್ ಇಲ್ಲದಿದ್ದರೆ?', a: 'ಸ್ವಂತ ಕೆಲಸದವರು, ರೈತರು ಸಾಮಾನ್ಯವಾಗಿ ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್, ವ್ಯಾಪಾರ ಅಥವಾ ಜಮೀನು ಪೇಪರ್ಸ್ ತೋರಿಸಬಹುದು. ಏನು ಒಪ್ಪುತ್ತಾರೆ ಅಂತ ಲೆಂಡರ್‌ನ್ನು ಕೇಳಿ.' },
      { q: 'ಬಡ್ಡಿ, EMI ನೀವು ಹೇಳ್ತೀರಾ?', a: 'ಬಡ್ಡಿ, EMI ಲೆಂಡರ್‌ನಿಂದ ಬರುತ್ತದೆ, ವ್ಯಕ್ತಿ ಮತ್ತು ಬೈಕ್ ಪ್ರಕಾರ ಬದಲಾಗುತ್ತದೆ. ಸಹಿ ಮಾಡುವ ಮೊದಲು ಎಲ್ಲಾ ಶುಲ್ಕ ಸೇರಿದ ಪೂರ್ತಿ ಅಂಕಿಗಳನ್ನು ಲೆಂಡರ್‌ನಿಂದ ಕೇಳಿ.' }
    ],
    closingTitle: 'ವಿವರ ಕಳಿಸಿ, ಏನು ತರಬೇಕು ಅಂತ ಹೇಳ್ತೀವಿ',
    closingBody: 'ಇಷ್ಟವಾದ ಬೈಕ್, ಡೌನ್ ಪೇಮೆಂಟ್, ನೀವು ಹೇಗೆ ಸಂಪಾದಿಸ್ತೀರಿ ಅಂತ ಹೇಳಿ. ಯಾವ ಪೇಪರ್ಸ್ ಜೋಡಿಸಬೇಕು ಅಂತ ನಾವು ಹೇಳ್ತೀವಿ.',
    closingCta: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ'
  },
  ta: {
    slug: 'loan',
    nav: 'பைக் லோன்',
    meta: {
      title: 'ஆனேக்கல்ல செகண்ட் ஹேண்ட் பைக் லோன்: என்ன கொண்டு வரணும் | TSV Motors',
      description: 'செகண்ட் ஹேண்ட் பைக் லோனுக்கு லெண்டர் பொதுவா என்ன பார்ப்பாங்க, சம்பளக்காரர், சுயதொழில், விவசாயி, மாணவர் கொண்டு வர வேண்டிய ஆவணம், டவுன் பேமெண்ட் எப்படி, படிகள்.'
    },
    heroTitle: 'செகண்ட் ஹேண்ட் பைக்குக்கு லோன் யோசிக்கறீங்களா?',
    heroLede: 'அப்ளை பண்றதுக்கு முன்னாடி என்ன கொண்டு வரணும்னு தெரிஞ்சுக்கோங்க. லெண்டர்கள் வேற வேற, அதனால பொதுவா என்னன்னு நாங்க சொல்றோம், மீதியை லெண்டர்கிட்ட கேட்போம்.',
    cta: 'வாட்ஸ்அப்ல லோன் பத்தி கேளுங்க',
    wa: 'வணக்கம், செகண்ட் ஹேண்ட் பைக்குக்கு லோன் வேணும்.\nபிடிச்ச பைக்:\nபட்ஜெட்:\nடவுன் பேமெண்ட் எவ்வளவு கொடுக்கலாம்:\nநான்: சம்பளக்காரர் / சுயதொழில் / விவசாயி / மாணவர்\n(web: loan-page · தமிழ்)',
    noteTitle: 'முதல்ல இதைப் படிங்க',
    note: 'இது பொதுவான தகவல், ஆஃபர் இல்ல. விதி, வட்டி, அனுமதி எல்லாம் லெண்டரோடது. எங்க கூட எந்த லெண்டர்கள் வேலை செய்றாங்க, அவங்களுக்கு என்ன வேணும்னு எங்ககிட்ட கேளுங்க. ஒவ்வொரு எண்ணையும் லெண்டர்கிட்ட எழுத்துல வாங்கிக்கோங்க.',
    looksTitle: 'லெண்டர் பொதுவா என்ன பார்ப்பாங்க',
    looks: [
      { t: 'நீங்க யாரு', d: 'ஐடி, முகவரி ஆதாரம், சமீபத்திய போட்டோ. ஆதார், பான் பொதுவா கேட்பாங்க.' },
      { t: 'உங்க வருமானம்', d: 'மாசா மாசம் கட்ட முடியும்ங்கறதுக்கு ஆதாரம்: சேலரி ஸ்லிப், பேங்க் ஸ்டேட்மெண்ட், இல்லன்னா தொழில் பேப்பர்.' },
      { t: 'பைக்', d: 'ஆர்சி, இன்சூரன்ஸ் செல்லுபடியா இருக்கணும், பேப்பர் கிளீனா இருக்கணும். நிறைய லெண்டர்கள் சுமார் அஞ்சு வருஷத்துக்குள்ள இருக்கற பைக்குக்குத்தான் லோன் தராங்க, பழைய பைக்குக்கு வேற வழி பார்க்க வேண்டியிருக்கலாம்.' },
      { t: 'உங்க திருப்பிச் செலுத்தின பதிவு', d: 'முன்னாடி லோன் இருந்தா அதை எப்படி கட்டினீங்கன்னு சில லெண்டர்கள் பார்ப்பாங்க. என்ன செக் பண்றாங்கன்னு லெண்டர்கிட்ட கேளுங்க.' }
    ],
    docsTitle: 'கொண்டு வர வேண்டிய ஆவணங்கள்',
    docsLede: 'லெண்டருக்கு ஏத்தபடி லிஸ்ட் மாறும். பொதுவான செட் இது, முன்னாடியே சேர்த்து வச்சுக்கலாம்.',
    docs: [
      { who: 'சம்பளக்காரர்', list: ['ஐடி, முகவரி ஆதாரம் (ஆதார், பான், வோட்டர் ஐடி)', 'சமீபத்திய சேலரி ஸ்லிப்', 'சம்பளம் வர்ற அக்கவுண்ட்டோட பேங்க் ஸ்டேட்மெண்ட்', 'எம்ப்ளாயி ஐடி கார்டு அல்லது ஆஃபர் லெட்டர்', 'பாஸ்போர்ட் சைஸ் போட்டோ'] },
      { who: 'சுயதொழில் செய்றவங்க', list: ['ஐடி, முகவரி ஆதாரம் (ஆதார், பான்)', 'கடந்த சில மாசத்து பேங்க் ஸ்டேட்மெண்ட்', 'தொழில் ஆதாரம் (கடை லைசென்ஸ், ஜிஎஸ்டி அல்லது அது மாதிரி), ரிட்டர்ன் ஃபைல் பண்ணியிருந்தா அது', 'பாஸ்போர்ட் சைஸ் போட்டோ'] },
      { who: 'விவசாயி', list: ['ஐடி, முகவரி ஆதாரம் (ஆதார், பான்)', 'பேங்க் ஸ்டேட்மெண்ட்', 'நிலம் அல்லது பயிர் ஆவணம், வேற வருமான ஆதாரம்', 'பாஸ்போர்ட் சைஸ் போட்டோ', 'எந்த நில ஆவணத்தை ஏத்துக்குவாங்கன்னு லெண்டர்கிட்ட கேளுங்க'] },
      { who: 'மாணவர், பெற்றோரோட', list: ['பெற்றோரோட ஐடி, முகவரி ஆதாரம், வருமான பேப்பர், சம்பளக்காரர் அல்லது சுயதொழில் மாதிரி', 'மாணவரோட ஐடி, காலேஜ் ஐடி', 'கையெழுத்து போட பெற்றோர் கூட வரணும்', 'மாணவரே கடன் வாங்கலாமான்னு லெண்டர்கிட்ட கேளுங்க'] }
    ],
    docsBike: 'பைக்குக்கு, ஆர்சி, இன்சூரன்ஸ், அதுக்கு எப்பவாவது லோன் இருந்தா பேங்க் NOC-ஐ நாங்க காட்டுறோம்.',
    downTitle: 'டவுன் பேமெண்ட் எப்படி வேலை செய்யும்',
    down: [
      { t: 'கொஞ்சம் நீங்க, மீதி லெண்டர்', d: 'நீங்களே கொடுக்கற பகுதி டவுன் பேமெண்ட். பைக் மதிப்புல சுமார் 10 முதல் 30% கேட்கறது வழக்கம், ஆனா ஒவ்வொரு லெண்டரும் அவங்களே முடிவு பண்றாங்க.' },
      { t: 'பைக் மதிப்பை லெண்டர் போடுவாங்க', d: 'லெண்டர் பைக் மதிப்பை சொன்ன விலையை விட குறைவா போடலாம். அப்ப வித்தியாசத்தை டவுன் பேமெண்ட் மேல கேஷா கொடுக்கணும்.' },
      { t: 'சுற்று எண்களோட ஒரு எடுத்துக்காட்டு', d: 'லெண்டர் பைக் மதிப்பு ₹40,000 போட்டு 20% டவுன் கேட்டா, டவுன் பேமெண்ட் ₹8,000, லோன் ₹32,000. இது கணக்கு மட்டும், ஆஃபர் அல்லது கோட் இல்ல.' },
      { t: 'மத்த செலவுக்கும் காசு வையுங்க', d: 'டிரான்ஸ்பர், இன்சூரன்ஸ், முதல் சர்வீஸ் கூடுதல். பட்ஜெட்டுல சுமார் 10 முதல் 15%னு கைடுகள் சொல்றாங்க.' }
    ],
    stepsTitle: 'படிகள்',
    steps: [
      { t: 'பைக்கை தேர்ந்தெடுங்க', d: 'பிடிச்சதை எடுத்துட்டு அதோட பேப்பரை காட்டச் சொல்லி எங்ககிட்ட கேளுங்க.' },
      { t: 'ஆவணங்களை சேருங்க', d: 'உங்க நிலைமைக்கு ஏத்த லிஸ்டைப் பாருங்க. போன்ல போட்டோ எடுத்து வச்சா நல்ல ஆரம்பம்.' },
      { t: 'லெண்டருக்கு அப்ளை', d: 'எங்க கூட எந்த லெண்டர்கள் வேலை செய்றாங்க, எப்படி அப்ளை பண்றதுன்னு கேளுங்க.' },
      { t: 'லெண்டர் செக் பண்ணி ஒப்புக்குவாங்க', d: 'லெண்டர் உங்க பேப்பர், பைக்கைப் பார்ப்பாங்க. எவ்வளவு நேரம் ஆகும், எப்ப தெரியும்னு கேளுங்க.' },
      { t: 'டவுன் பேமெண்ட், கையெழுத்து, வண்டி எடுங்க', d: 'அப்புறம் ஆர்சி டிரான்ஸ்பர், இன்சூரன்ஸ். யார் எப்ப ஃபைல் பண்றாங்கன்னு எழுதித் தரச் சொல்லுங்க.' }
    ],
    faqTitle: 'லோன் பத்தி கேள்விகள்',
    faq: [
      { q: 'எவ்வளவு லோன் கிடைக்கும்?', a: 'உங்க வருமானம், பைக் மதிப்பு, பைக் வயசு பார்த்து லெண்டர் முடிவு பண்றாங்க. தொகையை லெண்டர்கிட்ட எழுத்துல கேளுங்க.' },
      { q: 'எந்த செகண்ட் ஹேண்ட் பைக்குக்கும் லோன் கிடைக்குமா?', a: 'எப்பவும் இல்ல. நிறைய லெண்டர்கள் சுமார் அஞ்சு வருஷத்துக்குள்ள, கிளீன் பேப்பர் இருக்கற, பழைய லோன் பாக்கி இல்லாத பைக்கை விரும்புவாங்க. ஒரு பைக் மேல மனசு போகறதுக்கு முன்னாடி எங்ககிட்ட கேளுங்க.' },
      { q: 'சேலரி ஸ்லிப் இல்லன்னா?', a: 'சுயதொழில் செய்றவங்க, விவசாயிகள் பொதுவா பேங்க் ஸ்டேட்மெண்ட், தொழில் அல்லது நில பேப்பரைக் காட்டலாம். எதை ஏத்துக்குவாங்கன்னு லெண்டர்கிட்ட கேளுங்க.' },
      { q: 'வட்டி, EMI நீங்க சொல்வீங்களா?', a: 'வட்டி, EMI லெண்டர்கிட்ட இருந்து வரும், ஆளுக்கும் பைக்குக்கும் ஏத்தபடி மாறும். கையெழுத்து போடறதுக்கு முன்னாடி எல்லா கட்டணமும் சேர்ந்த முழு எண்களை லெண்டர்கிட்ட கேளுங்க.' }
    ],
    closingTitle: 'விவரம் அனுப்புங்க, என்ன கொண்டு வரணும்னு சொல்றோம்',
    closingBody: 'பிடிச்ச பைக், டவுன் பேமெண்ட், எப்படி சம்பாதிக்கறீங்கன்னு சொல்லுங்க. எந்த பேப்பர் சேர்க்கணும்னு நாங்க சொல்றோம்.',
    closingCta: 'வாட்ஸ்அப்ல கேளுங்க'
  }
};

export const homeFaq6: Record<Lang, { q: string; a: string }[]> = {
  en: [
    { q: 'Can I see the papers before I pay?', a: 'Yes. Ask to see the RC, insurance, pollution certificate and, if the bike ever had a loan, the bank’s NOC. Check them at the showroom, and take your time.' },
    { q: 'Which bikes do you have, and in what budget?', a: 'Scooters, bikes and mopeds of most makes, not only TVS. Tell us your budget on WhatsApp and we will send photos of what fits today. Stock changes every few days.' },
    { q: 'I have never owned a bike. Can you help me choose?', a: 'Yes. Tell us where you ride and how much you can spend, and we will suggest a scooter or a bike and explain the papers and the licence. Our First bike page has the details.' },
    { q: 'Can I take a test ride?', a: 'Ask us when you visit, and bring your driving licence so you can ride it yourself. If you only have a learner’s licence, ask us how we can help.' },
    { q: 'Can I buy with a loan, and can I sell or exchange my old bike?', a: 'Ask us which lenders work with us and what you will need to bring. To sell or exchange, send your bike’s make, year, kilometres, owners and photos on WhatsApp, and tell us whether a loan is still running.' },
    { q: 'Who does the RC transfer, and how long does it take?', a: 'The transfer is filed with the RTO and the insurance moves to your name. Ask us who files it and by which date, and ask for it in writing. The time depends on the RTO.' }
  ],
  kn: [
    { q: 'ಹಣ ಕೊಡುವ ಮೊದಲು ಪೇಪರ್ಸ್ ನೋಡಬಹುದಾ?', a: 'ಹೌದು. ಆರ್‌ಸಿ, ಇನ್ಶೂರೆನ್ಸ್, ಪೊಲ್ಯೂಷನ್ ಸರ್ಟಿಫಿಕೇಟ್, ಬೈಕ್‌ಗೆ ಲೋನ್ ಇದ್ದಿದ್ದರೆ ಬ್ಯಾಂಕ್ NOC ತೋರಿಸಲು ಕೇಳಿ. ಶೋರೂಂನಲ್ಲಿ ಚೆಕ್ ಮಾಡಿ, ಆರಾಮವಾಗಿ ನೋಡಿ.' },
    { q: 'ಯಾವ ಗಾಡಿಗಳಿವೆ, ಯಾವ ಬಜೆಟ್‌ನಲ್ಲಿ?', a: 'ಹೆಚ್ಚಿನ ಕಂಪನಿಗಳ ಸ್ಕೂಟರ್, ಬೈಕ್, ಮೊಪೆಡ್ ಇವೆ, TVS ಮಾತ್ರ ಅಲ್ಲ. ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಬಜೆಟ್ ಹೇಳಿ, ಇಂದು ಹೊಂದುವ ಗಾಡಿಗಳ ಫೋಟೋ ಕಳಿಸ್ತೀವಿ. ಸ್ಟಾಕ್ ಕೆಲವು ದಿನಕ್ಕೊಮ್ಮೆ ಬದಲಾಗುತ್ತದೆ.' },
    { q: 'ಇದುವರೆಗೆ ಬೈಕ್ ಇಲ್ಲ. ಆಯ್ಕೆ ಮಾಡಲು ಸಹಾಯ ಮಾಡ್ತೀರಾ?', a: 'ಹೌದು. ಎಲ್ಲಿ ಓಡಿಸ್ತೀರಿ, ಎಷ್ಟು ಬಜೆಟ್ ಅಂತ ಹೇಳಿ, ಸ್ಕೂಟರ್ ಅಥವಾ ಬೈಕ್ ಸಲಹೆ ಕೊಟ್ಟು ಪೇಪರ್ಸ್, ಲೈಸೆನ್ಸ್ ವಿವರಿಸ್ತೀವಿ. ವಿವರ ನಮ್ಮ ಮೊದಲ ಬೈಕ್ ಪೇಜ್‌ನಲ್ಲಿದೆ.' },
    { q: 'ಟೆಸ್ಟ್ ರೈಡ್ ಮಾಡಬಹುದಾ?', a: 'ಬಂದಾಗ ನಮ್ಮನ್ನು ಕೇಳಿ, ನೀವೇ ಓಡಿಸಲು ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್ ತನ್ನಿ. ಲರ್ನರ್ಸ್ ಲೈಸೆನ್ಸ್ ಮಾತ್ರ ಇದ್ದರೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು ಅಂತ ಕೇಳಿ.' },
    { q: 'ಲೋನ್‌ನಲ್ಲಿ ತಗೊಳ್ಳಬಹುದಾ? ಹಳೆಯ ಗಾಡಿ ಮಾರಬಹುದಾ, ಎಕ್ಸ್‌ಚೇಂಜ್ ಮಾಡಬಹುದಾ?', a: 'ನಮ್ಮ ಜೊತೆ ಯಾವ ಲೆಂಡರ್‌ಗಳು ಕೆಲಸ ಮಾಡ್ತಾರೆ, ಏನು ತರಬೇಕು ಅಂತ ಕೇಳಿ. ಮಾರಲು ಅಥವಾ ಎಕ್ಸ್‌ಚೇಂಜ್‌ಗೆ ಗಾಡಿಯ ಕಂಪನಿ, ವರ್ಷ, ಕಿಮೀ, ಓನರ್‌ಗಳು, ಫೋಟೋ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳಿಸಿ, ಲೋನ್ ಇನ್ನೂ ಇದೆಯಾ ಅಂತ ಹೇಳಿ.' },
    { q: 'ಆರ್‌ಸಿ ಟ್ರಾನ್ಸ್‌ಫರ್ ಯಾರು ಮಾಡ್ತಾರೆ, ಎಷ್ಟು ದಿನ ಬೇಕು?', a: 'ಟ್ರಾನ್ಸ್‌ಫರ್ ಆರ್‌ಟಿಒದಲ್ಲಿ ಫೈಲ್ ಆಗುತ್ತದೆ, ಇನ್ಶೂರೆನ್ಸ್ ನಿಮ್ಮ ಹೆಸರಿಗೆ ಬರುತ್ತದೆ. ಯಾರು, ಯಾವ ದಿನದೊಳಗೆ ಫೈಲ್ ಮಾಡ್ತಾರೆ ಅಂತ ಕೇಳಿ, ಬರವಣಿಗೆಯಲ್ಲಿ ತಗೊಳ್ಳಿ. ಎಷ್ಟು ದಿನ ಅನ್ನುವುದು ಆರ್‌ಟಿಒ ಮೇಲೆ ಅವಲಂಬಿತ.' }
  ],
  ta: [
    { q: 'பணம் கொடுக்கறதுக்கு முன்னாடி பேப்பரைப் பார்க்கலாமா?', a: 'பார்க்கலாம். ஆர்சி, இன்சூரன்ஸ், பொல்யூஷன் சர்டிஃபிகேட், பைக்குக்கு லோன் இருந்தா பேங்க் NOC காட்டச் சொல்லுங்க. ஷோரூம்ல செக் பண்ணுங்க, நிதானமா பாருங்க.' },
    { q: 'என்ன வண்டிகள் இருக்கு, என்ன பட்ஜெட்டுல?', a: 'பெரும்பாலான கம்பெனிகளோட ஸ்கூட்டர், பைக், மொபெட் இருக்கு, TVS மட்டும் இல்ல. வாட்ஸ்அப்ல உங்க பட்ஜெட் சொல்லுங்க, இன்னைக்கு பொருந்துறதோட போட்டோ அனுப்புறோம். ஸ்டாக் சில நாளுக்கு ஒரு தடவை மாறும்.' },
    { q: 'இதுவரை பைக் இல்ல. தேர்வு பண்ண உதவுவீங்களா?', a: 'உதவுவோம். எங்க ஓட்டுவீங்க, எவ்வளவு பட்ஜெட்னு சொல்லுங்க, ஸ்கூட்டரா பைக்கான்னு சொல்லி, பேப்பர், லைசென்ஸ் பத்தி விளக்குறோம். விவரம் எங்க முதல் பைக் பேஜ்ல இருக்கு.' },
    { q: 'டெஸ்ட் ரைடு பண்ணலாமா?', a: 'வரும்போது எங்ககிட்ட கேளுங்க, நீங்களே ஓட்ட டிரைவிங் லைசென்ஸ் கொண்டு வாங்க. லெர்னர்ஸ் லைசென்ஸ் மட்டும்தான் இருந்தா எப்படி உதவலாம்னு கேளுங்க.' },
    { q: 'லோன்ல வாங்கலாமா? பழைய வண்டியை விக்கலாமா, எக்ஸ்சேஞ்ச் பண்ணலாமா?', a: 'எங்க கூட எந்த லெண்டர்கள் வேலை செய்றாங்க, என்ன கொண்டு வரணும்னு கேளுங்க. விக்க அல்லது எக்ஸ்சேஞ்சுக்கு வண்டியோட கம்பெனி, வருஷம், கிமீ, ஓனர்கள், போட்டோ வாட்ஸ்அப்ல அனுப்புங்க, லோன் இன்னும் இருக்கான்னு சொல்லுங்க.' },
    { q: 'ஆர்சி டிரான்ஸ்பர் யார் பண்றாங்க, எவ்வளவு நாள் ஆகும்?', a: 'டிரான்ஸ்பர் ஆர்டிஓவுல ஃபைல் ஆகும், இன்சூரன்ஸ் உங்க பேருக்கு மாறும். யார், எந்த தேதிக்குள்ள ஃபைல் பண்றாங்கன்னு கேளுங்க, எழுத்துல வாங்கிக்கோங்க. எத்தனை நாள்னு ஆர்டிஓவைப் பொறுத்தது.' }
  ]
};

export const papersFaq: Record<Lang, { q: string; a: string }[]> = {
  en: [
    { q: 'How soon must the transfer be filed?', a: 'Buying guides say the seller and buyer should file Forms 29 and 30 within about 14 days of the sale. Rules and fees change, so check with the RTO, and ask us who files it and by which date.' },
    { q: 'Does the insurance move with the bike?', a: 'It has to be moved to your name as a separate step. Guides say to do it within about 14 days, because own-damage cover may not pay out until it is in your name. Ask us to show you the policy first.' },
    { q: 'The bike has a Tamil Nadu number. What changes?', a: 'Before it can move to a Karnataka registration it needs a NOC from the Tamil Nadu RTO (Form 28). Ask us how long that usually takes before you decide.' },
    { q: 'The RC still shows a bank. Can I still buy it?', a: 'Only once the loan is closed. The seller needs the bank’s NOC and Form 35 so the bank’s name comes off the RC. Ask to see both before you pay.' }
  ],
  kn: [
    { q: 'ಟ್ರಾನ್ಸ್‌ಫರ್ ಎಷ್ಟು ಬೇಗ ಫೈಲ್ ಮಾಡಬೇಕು?', a: 'ಮಾರಾಟವಾದ ಸುಮಾರು 14 ದಿನದೊಳಗೆ ಫಾರ್ಮ್ 29, 30 ಫೈಲ್ ಮಾಡಬೇಕು ಅಂತ ಗೈಡ್‌ಗಳು ಹೇಳುತ್ತವೆ. ನಿಯಮ, ಶುಲ್ಕ ಬದಲಾಗಬಹುದು, RTOನಲ್ಲಿ ಕೇಳಿ; ಯಾರು, ಯಾವ ದಿನದೊಳಗೆ ಫೈಲ್ ಮಾಡ್ತಾರೆ ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ.' },
    { q: 'ಇನ್ಶೂರೆನ್ಸ್ ಗಾಡಿಯ ಜೊತೆ ಬರುತ್ತಾ?', a: 'ಅದನ್ನು ಬೇರೆಯಾಗಿ ನಿಮ್ಮ ಹೆಸರಿಗೆ ಮಾಡಿಸಬೇಕು. ಸುಮಾರು 14 ದಿನದೊಳಗೆ ಮಾಡಿ ಅಂತ ಗೈಡ್‌ಗಳು ಹೇಳುತ್ತವೆ, ಇಲ್ಲದಿದ್ದರೆ ಓನ್ ಡ್ಯಾಮೇಜ್ ಕ್ಲೇಮ್ ಸಿಗದೇ ಇರಬಹುದು. ಮೊದಲು ಪಾಲಿಸಿ ತೋರಿಸಲು ಕೇಳಿ.' },
    { q: 'ಗಾಡಿಗೆ ತಮಿಳುನಾಡು ನಂಬರ್ ಇದೆ. ಏನು ಬದಲಾಗುತ್ತದೆ?', a: 'ಕರ್ನಾಟಕ ನಂಬರ್‌ಗೆ ಬರುವ ಮೊದಲು ತಮಿಳುನಾಡು RTOನಿಂದ NOC (ಫಾರ್ಮ್ 28) ಬೇಕು. ನಿರ್ಧಾರ ಮಾಡುವ ಮೊದಲು ಎಷ್ಟು ದಿನ ಆಗುತ್ತದೆ ಅಂತ ಕೇಳಿ.' },
    { q: 'RC ಮೇಲೆ ಇನ್ನೂ ಬ್ಯಾಂಕ್ ಹೆಸರಿದೆ. ತಗೊಳ್ಳಬಹುದಾ?', a: 'ಲೋನ್ ಕ್ಲೋಸ್ ಆದ ಮೇಲೆ ಮಾತ್ರ. RCಯಿಂದ ಬ್ಯಾಂಕ್ ಹೆಸರು ತೆಗೆಯಲು ಮಾರುವವರಿಗೆ ಬ್ಯಾಂಕ್ NOC ಮತ್ತು ಫಾರ್ಮ್ 35 ಬೇಕು. ಹಣ ಕೊಡುವ ಮೊದಲು ಎರಡನ್ನೂ ನೋಡಿ.' }
  ],
  ta: [
    { q: 'டிரான்ஸ்பரை எவ்வளவு சீக்கிரம் ஃபைல் பண்ணணும்?', a: 'விற்ற சுமார் 14 நாளுக்குள் ஃபார்ம் 29, 30 ஃபைல் பண்ணணும்னு கைடுகள் சொல்லுது. விதி, கட்டணம் மாறலாம், RTO-வில் கேளுங்க; யார், எந்தத் தேதிக்குள் ஃபைல் பண்ணுவாங்கன்னு எங்களைக் கேளுங்க.' },
    { q: 'இன்சூரன்ஸ் வண்டியோடு வருமா?', a: 'அதைத் தனியா உங்க பெயருக்கு மாத்தணும். சுமார் 14 நாளுக்குள் பண்ணுங்கன்னு கைடுகள் சொல்லுது, இல்லைன்னா ஓன் டேமேஜ் க்ளெய்ம் கிடைக்காமப் போகலாம். முதல்ல பாலிசியைக் காட்டச் சொல்லுங்க.' },
    { q: 'வண்டிக்குத் தமிழ்நாடு நம்பர். என்ன மாறும்?', a: 'கர்நாடகா நம்பருக்கு மாற முன் தமிழ்நாடு RTO-விடம் NOC (ஃபார்ம் 28) வேணும். முடிவு பண்ணும் முன் எத்தனை நாள் ஆகும்னு கேளுங்க.' },
    { q: 'RC-யில் இன்னும் பேங்க் பெயர் இருக்கு. வாங்கலாமா?', a: 'லோன் க்ளோஸ் ஆன பிறகுதான். RC-யிலிருந்து பேங்க் பெயர் நீக்க விற்பவருக்குப் பேங்க் NOC, ஃபார்ம் 35 வேணும். பணம் கொடுக்கும் முன் இரண்டையும் பாருங்க.' }
  ]
};
