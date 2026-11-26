import type { Lang } from './i18n';

export type FaqCat = 'visit' | 'buy' | 'money' | 'service';

export const extra: Record<Lang, {
  assume: string;
  emiLead: string;
  atRate: string;
  total: string;
  estPrice: string;
  faqAll: string;
  cats: Record<FaqCat, string>;
  stillTitle: string;
  stillBody: string;
  copy: string;
  copied: string;
  runTab: string;
  runLead: string;
  perKm: string;
  compare: string;
  noCompare: string;
  diff: string;
  evNudge: string;
  runNote: string;
  noMatch: string;
}> = {
  en: {
    assume: 'Change assumptions',
    emiLead: 'Your EMI would be about',
    atRate: 'at an example {rate}% a year',
    total: 'Total cost (down payment + EMIs)',
    estPrice: 'Estimated on-road price, ₹',
    faqAll: 'All',
    cats: { visit: 'Visiting', buy: 'Buying', money: 'Price and papers', service: 'Service' },
    stillTitle: 'Still have a question?',
    stillBody: 'Message us on WhatsApp.',
    copy: 'Copy address',
    copied: 'Copied',
    runTab: 'Running cost',
    runLead: 'Monthly running cost',
    perKm: 'per km',
    compare: 'Compare with another model',
    noCompare: 'No comparison',
    diff: 'Running cost differs by {d} a month. Price, EMI and servicing are separate.',
    evNudge: 'See how an iQube compares',
    runNote: 'Fuel or charging only, at 26 riding days a month and typical mileage, or about 3 units per 100 km for electric. Real figures vary with traffic and load.',
    noMatch: 'No electric motorcycles in the TVS range yet. Try Scooter or Either.'
  },
  kn: {
    assume: 'ಲೆಕ್ಕದ ಅಂಕಿ ಬದಲಾಯಿಸಿ',
    emiLead: 'ನಿಮ್ಮ EMI ಸುಮಾರು',
    atRate: 'ಉದಾಹರಣೆ ಬಡ್ಡಿ {rate}% ಪ್ರಕಾರ',
    total: 'ಒಟ್ಟು ಖರ್ಚು (ಡೌನ್ ಪೇಮೆಂಟ್ + EMI)',
    estPrice: 'ಅಂದಾಜು ಆನ್-ರೋಡ್ ಬೆಲೆ, ₹',
    faqAll: 'ಎಲ್ಲಾ',
    cats: { visit: 'ಭೇಟಿ', buy: 'ಖರೀದಿ', money: 'ಬೆಲೆ ಮತ್ತು ದಾಖಲೆ', service: 'ಸರ್ವಿಸ್' },
    stillTitle: 'ಇನ್ನೂ ಪ್ರಶ್ನೆ ಇದೆಯೇ?',
    stillBody: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಮೆಸೇಜ್ ಮಾಡಿ.',
    copy: 'ವಿಳಾಸ ಕಾಪಿ ಮಾಡಿ',
    copied: 'ಕಾಪಿ ಆಯ್ತು',
    runTab: 'ಓಡಾಟದ ಖರ್ಚು',
    runLead: 'ತಿಂಗಳ ಓಡಾಟದ ಖರ್ಚು',
    perKm: 'ಪ್ರತಿ km',
    compare: 'ಇನ್ನೊಂದು ಮಾಡೆಲ್ ಜೊತೆ ಹೋಲಿಸಿ',
    noCompare: 'ಹೋಲಿಕೆ ಬೇಡ',
    diff: 'ಓಡಾಟದ ಖರ್ಚಿನಲ್ಲಿ ತಿಂಗಳಿಗೆ {d} ವ್ಯತ್ಯಾಸ. ಬೆಲೆ, EMI, ಸರ್ವಿಸ್ ಬೇರೆ.',
    evNudge: 'iQube ಜೊತೆ ಹೋಲಿಸಿ ನೋಡಿ',
    runNote: 'ಪೆಟ್ರೋಲ್ ಅಥವಾ ಚಾರ್ಜಿಂಗ್ ಖರ್ಚು ಮಾತ್ರ: ತಿಂಗಳಿಗೆ 26 ದಿನ, ಸಾಮಾನ್ಯ ಮೈಲೇಜ್, ಎಲೆಕ್ಟ್ರಿಕ್‌ಗೆ 100 km ಗೆ ಸುಮಾರು 3 ಯೂನಿಟ್. ಟ್ರಾಫಿಕ್, ಭಾರದ ಮೇಲೆ ಬದಲಾಗುತ್ತೆ.',
    noMatch: 'TVS ನಲ್ಲಿ ಇನ್ನೂ ಎಲೆಕ್ಟ್ರಿಕ್ ಬೈಕ್ ಇಲ್ಲ. ಸ್ಕೂಟರ್ ಅಥವಾ ಯಾವುದಾದರೂ ಆರಿಸಿ.'
  },
  ta: {
    assume: 'கணக்கு எண்களை மாத்துங்க',
    emiLead: 'உங்கள் EMI சுமார்',
    atRate: 'உதாரண வட்டி {rate}%-ல',
    total: 'மொத்தச் செலவு (டவுன் பேமெண்ட் + EMI)',
    estPrice: 'தோராயமான ஆன்-ரோடு விலை, ₹',
    faqAll: 'எல்லாம்',
    cats: { visit: 'வருகை', buy: 'வாங்க', money: 'விலை, ஆவணங்கள்', service: 'சர்வீஸ்' },
    stillTitle: 'இன்னும் கேள்வி இருக்கா?',
    stillBody: 'வாட்ஸ்அப்பில் மெசேஜ் பண்ணுங்க.',
    copy: 'அட்ரஸ் காப்பி பண்ணுங்க',
    copied: 'காப்பி ஆச்சு',
    runTab: 'ஓட்டும் செலவு',
    runLead: 'மாச ஓட்டும் செலவு',
    perKm: 'ஒரு km-க்கு',
    compare: 'இன்னொரு மாடலோட ஒப்பிடுங்க',
    noCompare: 'ஒப்பீடு வேண்டாம்',
    diff: 'ஓட்டும் செலவுல மாசம் {d} வித்தியாசம். விலை, EMI, சர்வீஸ் தனி.',
    evNudge: 'iQube-ஓட ஒப்பிட்டுப் பாருங்க',
    runNote: 'பெட்ரோல் அல்லது சார்ஜிங் செலவு மட்டும்: மாசம் 26 நாள், சராசரி மைலேஜ், எலக்ட்ரிக்குக்கு 100 km-க்கு சுமார் 3 யூனிட். டிராஃபிக், சுமையைப் பொறுத்து மாறும்.',
    noMatch: 'TVS-ல இன்னும் எலக்ட்ரிக் பைக் இல்லை. ஸ்கூட்டர் அல்லது எதுவானாலும் தேர்ந்தெடுங்க.',
  }
};
