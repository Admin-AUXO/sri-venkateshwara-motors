import type { Lang } from './i18n';

export type FaqCat = 'visit' | 'buy' | 'money' | 'service';

export const faqCats: FaqCat[] = ['visit', 'visit', 'buy', 'buy', 'buy', 'money', 'money', 'money', 'buy', 'service', 'visit', 'visit'];

export const extra: Record<Lang, {
  assume: string;
  savingLead: string;
  emiLead: string;
  total: string;
  estPrice: string;
  faqAll: string;
  cats: Record<FaqCat, string>;
  stillTitle: string;
  stillBody: string;
  copy: string;
  copied: string;
  factHint: string;
  heroNext: string;
  budgetTitle: string;
  budgetIntro: string;
  runTab: string;
  runLead: string;
  perKm: string;
  compare: string;
  noCompare: string;
  diff: string;
  evNudge: string;
  runNote: string;
  noMatch: string;
  allTab: string;
  deliveryPick: string;
  close: string;
  fact: Record<'jupiter' | 'mileage' | 'warranty' | 'finance', string>;
  factCta: string[];
}> = {
  en: {
    assume: 'Change assumptions',
    savingLead: 'With an iQube you could save about',
    emiLead: 'Your EMI would be about',
    total: 'Total cost (down payment + EMIs)',
    estPrice: 'Estimated on-road price, ₹',
    faqAll: 'All',
    cats: { visit: 'Visiting', buy: 'Buying', money: 'Price and papers', service: 'Service' },
    stillTitle: 'Still have a question?',
    stillBody: 'Message us on WhatsApp.',
    copy: 'Copy address',
    copied: 'Copied',
    factHint: 'What it means for you',
    heroNext: 'Spotlight:',
    budgetTitle: 'Plan your monthly budget',
    budgetIntro: 'Pick a model to see its EMI and what it costs to run each month.',
    runTab: 'Running cost',
    runLead: 'Monthly running cost',
    perKm: 'per km',
    compare: 'Compare with another model',
    noCompare: 'No comparison',
    diff: 'Running cost differs by {d} a month. Price, EMI and servicing are separate.',
    evNudge: 'See how an iQube compares',
    runNote: 'Fuel or charging only, at 26 riding days a month and the claimed mileage, or about 3 units per 100 km for electric. Real figures vary with traffic and load.',
    noMatch: 'No electric motorcycles in the TVS range yet. Try Scooter or Either.',
    allTab: 'All',
    deliveryPick: 'Pick your delivery day',
    close: 'Close',
    fact: {
      jupiter: 'That is about one Jupiter every {sec} seconds since it launched in 2013.',
      mileage: 'Ride {km} km a day and petrol costs about {cost} a month.',
      warranty: 'TVS states a 5-year standard warranty. Buy this month and it would run till {date}. Ask us what it covers for your model.',
      finance: 'A Jupiter 110 at about {price} on-road could start from about {down} down, subject to approval.'
    },
    factCta: ['See the Jupiter', 'Compare with electric', 'Service and repairs', 'Work out my EMI']
  },
  kn: {
    assume: 'ಲೆಕ್ಕದ ಅಂಕಿ ಬದಲಾಯಿಸಿ',
    savingLead: 'iQube ತಗೊಂಡರೆ ಸುಮಾರು ಉಳಿತಾಯ',
    emiLead: 'ನಿಮ್ಮ EMI ಸುಮಾರು',
    total: 'ಒಟ್ಟು ಖರ್ಚು (ಡೌನ್ ಪೇಮೆಂಟ್ + EMI)',
    estPrice: 'ಅಂದಾಜು ಆನ್-ರೋಡ್ ಬೆಲೆ, ₹',
    faqAll: 'ಎಲ್ಲಾ',
    cats: { visit: 'ಭೇಟಿ', buy: 'ಖರೀದಿ', money: 'ಬೆಲೆ ಮತ್ತು ದಾಖಲೆ', service: 'ಸರ್ವಿಸ್' },
    stillTitle: 'ಇನ್ನೂ ಪ್ರಶ್ನೆ ಇದೆಯೇ?',
    stillBody: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಮೆಸೇಜ್ ಮಾಡಿ.',
    copy: 'ವಿಳಾಸ ಕಾಪಿ ಮಾಡಿ',
    copied: 'ಕಾಪಿ ಆಯ್ತು',
    factHint: 'ನಿಮಗೆ ಇದರ ಅರ್ಥ ಏನು',
    heroNext: 'ಸ್ಪಾಟ್‌ಲೈಟ್:',
    budgetTitle: 'ತಿಂಗಳ ಬಜೆಟ್ ಪ್ಲಾನ್ ಮಾಡಿ',
    budgetIntro: 'ಒಂದು ಮಾಡೆಲ್ ಆರಿಸಿ, ಅದರ EMI ಮತ್ತು ತಿಂಗಳ ಓಡಾಟದ ಖರ್ಚು ನೋಡಿ.',
    runTab: 'ಓಡಾಟದ ಖರ್ಚು',
    runLead: 'ತಿಂಗಳ ಓಡಾಟದ ಖರ್ಚು',
    perKm: 'ಪ್ರತಿ km',
    compare: 'ಇನ್ನೊಂದು ಮಾಡೆಲ್ ಜೊತೆ ಹೋಲಿಸಿ',
    noCompare: 'ಹೋಲಿಕೆ ಬೇಡ',
    diff: 'ಓಡಾಟದ ಖರ್ಚಿನಲ್ಲಿ ತಿಂಗಳಿಗೆ {d} ವ್ಯತ್ಯಾಸ. ಬೆಲೆ, EMI, ಸರ್ವಿಸ್ ಬೇರೆ.',
    evNudge: 'iQube ಜೊತೆ ಹೋಲಿಸಿ ನೋಡಿ',
    runNote: 'ಪೆಟ್ರೋಲ್ ಅಥವಾ ಚಾರ್ಜಿಂಗ್ ಖರ್ಚು ಮಾತ್ರ: ತಿಂಗಳಿಗೆ 26 ದಿನ, ಕಂಪನಿ ಹೇಳುವ ಮೈಲೇಜ್, ಎಲೆಕ್ಟ್ರಿಕ್‌ಗೆ 100 km ಗೆ ಸುಮಾರು 3 ಯೂನಿಟ್. ಟ್ರಾಫಿಕ್, ಭಾರದ ಮೇಲೆ ಬದಲಾಗುತ್ತೆ.',
    noMatch: 'TVS ನಲ್ಲಿ ಇನ್ನೂ ಎಲೆಕ್ಟ್ರಿಕ್ ಬೈಕ್ ಇಲ್ಲ. ಸ್ಕೂಟರ್ ಅಥವಾ ಯಾವುದಾದರೂ ಆರಿಸಿ.',
    allTab: 'ಎಲ್ಲಾ',
    deliveryPick: 'ನಿಮ್ಮ ಡೆಲಿವರಿ ದಿನ ಆರಿಸಿ',
    close: 'ಮುಚ್ಚಿ',
    fact: {
      jupiter: '2013ರಲ್ಲಿ ಲಾಂಚ್ ಆದಾಗಿನಿಂದ ಸುಮಾರು ಪ್ರತಿ {sec} ಸೆಕೆಂಡಿಗೆ ಒಂದು Jupiter.',
      mileage: 'ದಿನಕ್ಕೆ {km} km ಓಡಿಸಿದರೆ ಪೆಟ್ರೋಲ್ ಖರ್ಚು ತಿಂಗಳಿಗೆ ಸುಮಾರು {cost}.',
      warranty: 'TVS 5 ವರ್ಷದ ಸ್ಟ್ಯಾಂಡರ್ಡ್ ವಾರಂಟಿ ಹೇಳುತ್ತೆ. ಈ ತಿಂಗಳು ತಗೊಂಡರೆ {date} ವರೆಗೆ. ನಿಮ್ಮ ಮಾಡೆಲ್‌ಗೆ ಏನು ಕವರ್ ಆಗುತ್ತೆ ಅಂತ ಕೇಳಿ.',
      finance: 'ಸುಮಾರು {price} ಆನ್-ರೋಡ್ Jupiter 110ಗೆ ಸುಮಾರು {down} ಡೌನ್ ಪೇಮೆಂಟ್‌ನಿಂದ ಶುರು ಮಾಡಬಹುದು, ಅಪ್ರೂವಲ್ ಸಿಕ್ಕಿದರೆ.'
    },
    factCta: ['Jupiter ನೋಡಿ', 'ಎಲೆಕ್ಟ್ರಿಕ್ ಜೊತೆ ಹೋಲಿಸಿ', 'ಸರ್ವಿಸ್', 'ನನ್ನ EMI ಲೆಕ್ಕ']
  },
  ta: {
    assume: 'கணக்கு எண்களை மாத்துங்க',
    savingLead: 'iQube வாங்கினால் சுமார் மிச்சம்',
    emiLead: 'உங்கள் EMI சுமார்',
    total: 'மொத்தச் செலவு (டவுன் பேமெண்ட் + EMI)',
    estPrice: 'தோராயமான ஆன்-ரோடு விலை, ₹',
    faqAll: 'எல்லாம்',
    cats: { visit: 'வருகை', buy: 'வாங்க', money: 'விலை, ஆவணங்கள்', service: 'சர்வீஸ்' },
    stillTitle: 'இன்னும் கேள்வி இருக்கா?',
    stillBody: 'வாட்ஸ்அப்பில் மெசேஜ் பண்ணுங்க.',
    copy: 'அட்ரஸ் காப்பி பண்ணுங்க',
    copied: 'காப்பி ஆச்சு',
    factHint: 'உங்களுக்கு இதன் அர்த்தம்',
    heroNext: 'ஸ்பாட்லைட்:',
    budgetTitle: 'மாச பட்ஜெட்டைத் திட்டமிடுங்க',
    budgetIntro: 'ஒரு மாடலைத் தேர்ந்தெடுங்க, அதோட EMI-யும் மாச ஓட்டும் செலவும் பாருங்க.',
    runTab: 'ஓட்டும் செலவு',
    runLead: 'மாச ஓட்டும் செலவு',
    perKm: 'ஒரு km-க்கு',
    compare: 'இன்னொரு மாடலோட ஒப்பிடுங்க',
    noCompare: 'ஒப்பீடு வேண்டாம்',
    diff: 'ஓட்டும் செலவுல மாசம் {d} வித்தியாசம். விலை, EMI, சர்வீஸ் தனி.',
    evNudge: 'iQube-ஓட ஒப்பிட்டுப் பாருங்க',
    runNote: 'பெட்ரோல் அல்லது சார்ஜிங் செலவு மட்டும்: மாசம் 26 நாள், கம்பெனி சொல்லும் மைலேஜ், எலக்ட்ரிக்குக்கு 100 km-க்கு சுமார் 3 யூனிட். டிராஃபிக், சுமையைப் பொறுத்து மாறும்.',
    noMatch: 'TVS-ல இன்னும் எலக்ட்ரிக் பைக் இல்லை. ஸ்கூட்டர் அல்லது எதுவானாலும் தேர்ந்தெடுங்க.',
    allTab: 'எல்லாம்',
    deliveryPick: 'உங்க டெலிவரி நாளைத் தேர்ந்தெடுங்க',
    close: 'மூடு',
    fact: {
      jupiter: '2013-ல லாஞ்ச் ஆனதுல இருந்து சுமார் ஒவ்வொரு {sec} செகண்டுக்கும் ஒரு Jupiter.',
      mileage: 'தினமும் {km} km ஓட்டினா பெட்ரோல் செலவு மாசம் சுமார் {cost}.',
      warranty: 'TVS 5 வருஷ ஸ்டாண்டர்ட் வாரண்டி சொல்லுது. இந்த மாசம் வாங்கினா {date} வரை. உங்க மாடலுக்கு என்ன கவர் ஆகும்னு கேளுங்க.',
      finance: 'சுமார் {price} ஆன்-ரோடு Jupiter 110-க்கு சுமார் {down} டவுன் பேமெண்ட்ல ஆரம்பிக்கலாம், அப்ரூவல் கிடைச்சா.'
    },
    factCta: ['Jupiter பாருங்க', 'எலக்ட்ரிக்கோட ஒப்பிடுங்க', 'சர்வீஸ்', 'என் EMI கணக்கு']
  }
};
