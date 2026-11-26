import type { Lang } from './i18n';

export interface ChooseCopy {
  title: string;
  lede: string;
  howQ: string;
  electricUse: string;
  shelfAll: string;
  shelfNote: string;
  officialSpecs: string;
  similar: string;
  onroadHint: string;
  priceNotes: string;
  share: string;
  shareText: string;
  monthly: string;
  shelfFor: string;
  bestFit: string;
  selected: string;
  emiTeaser: string;
  adjust: string;
  changeModel: string;
  detail: string;
  calcTitle: string;
  previous: string;
  next: string;
  minus: string;
  plus: string;
  picAlt: string;
  emiStatus: string;
  runStatus: string;
}

export const chooseCopy: Record<Lang, ChooseCopy> = {
  en: {
    title: 'Choose your TVS',
    lede: 'Tell us how you ride. The best fits come first, and every model shows its price and EMI.',
    howQ: 'How will you ride?',
    electricUse: 'Daily, on electric',
    shelfAll: 'All {n} models',
    officialSpecs: 'Full specs on tvsmotor.com',
    similar: 'Similar models',
    onroadHint: 'On-road price estimated at ex-showroom + about 15% for petrol models. The rate is an example; your lender sets it.',
    priceNotes: 'About these prices and figures',
    share: 'Share with family',
    shareText: 'TVS {model}, from {price} ex-showroom (indicative). Sri Venkateshwara Motors:',
    monthly: 'EMI + running cost a month',
    shelfNote: 'Indicative TVS Karnataka starting ex-showroom prices, 27 Nov 2026; typical mileage.',
    shelfFor: 'Best fits for you: {use}',
    bestFit: 'Best fit',
    selected: 'Selected',
    emiTeaser: 'Example EMI about {emi} a month',
    adjust: 'Adjust',
    changeModel: 'Change model',
    detail: 'Selected model',
    calcTitle: 'What it costs each month',
    previous: 'Previous',
    next: 'Next',
    minus: 'Decrease',
    plus: 'Increase',
    picAlt: 'TVS {model}, side view',
    emiStatus: 'Example EMI {emi} a month',
    runStatus: 'Running cost about {cost} a month'
  },
  kn: {
    title: 'ನಿಮ್ಮ TVS ಆರಿಸಿ',
    lede: 'ನೀವು ಹೇಗೆ ಓಡಿಸುತ್ತೀರಿ ಅಂತ ಹೇಳಿ. ಹೊಂದುವ ಗಾಡಿಗಳು ಮೊದಲು ಬರುತ್ತವೆ, ಪ್ರತಿ ಮಾಡೆಲ್‌ನ ಬೆಲೆ, EMI ಕೂಡ ನೋಡಬಹುದು.',
    howQ: 'ನೀವು ಹೇಗೆ ಓಡಿಸುತ್ತೀರಿ?',
    electricUse: 'ದಿನದ ಓಡಾಟ, ಎಲೆಕ್ಟ್ರಿಕ್‌ನಲ್ಲಿ',
    shelfAll: 'ಎಲ್ಲಾ {n} ಮಾಡೆಲ್‌ಗಳು',
    officialSpecs: 'tvsmotor.comನಲ್ಲಿ ಪೂರ್ತಿ ವಿವರ',
    similar: 'ಇದೇ ತರಹದ ಮಾಡೆಲ್‌ಗಳು',
    onroadHint: 'ಪೆಟ್ರೋಲ್ ಮಾಡೆಲ್‌ಗಳಿಗೆ ಆನ್-ರೋಡ್ ಬೆಲೆ = ಎಕ್ಸ್-ಶೋರೂಂ + ಸುಮಾರು 15% ಅಂದಾಜು. ಬಡ್ಡಿ ದರ ಉದಾಹರಣೆ ಮಾತ್ರ; ಸಾಲ ಕೊಡುವವರು ನಿರ್ಧರಿಸುತ್ತಾರೆ.',
    priceNotes: 'ಈ ಬೆಲೆ ಮತ್ತು ಅಂಕಿಗಳ ಬಗ್ಗೆ',
    share: 'ಮನೆಯವರ ಜೊತೆ ಹಂಚಿ',
    shareText: 'TVS {model}, ಎಕ್ಸ್-ಶೋರೂಂ {price} ರಿಂದ (ಅಂದಾಜು). ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್:',
    monthly: 'EMI + ಓಡಿಸುವ ಖರ್ಚು, ತಿಂಗಳಿಗೆ',
    shelfNote: 'TVS ಕರ್ನಾಟಕ ಆರಂಭಿಕ ಎಕ್ಸ್-ಶೋರೂಂ ಬೆಲೆ (ಅಂದಾಜು), 27 ನವೆಂಬರ್ 2026; ಸಾಮಾನ್ಯ ಮೈಲೇಜ್.',
    shelfFor: 'ನಿಮಗೆ ಹೊಂದುವವು ಮೊದಲು: {use}',
    bestFit: 'ಹೆಚ್ಚು ಹೊಂದುತ್ತದೆ',
    selected: 'ಆಯ್ಕೆ',
    emiTeaser: 'ಉದಾಹರಣೆ EMI ಸುಮಾರು {emi} ತಿಂಗಳಿಗೆ',
    adjust: 'ಬದಲಾಯಿಸಿ',
    changeModel: 'ಮಾಡೆಲ್ ಬದಲಿಸಿ',
    detail: 'ಆಯ್ಕೆ ಮಾಡಿದ ಮಾಡೆಲ್',
    calcTitle: 'ತಿಂಗಳ ಖರ್ಚು ಎಷ್ಟು',
    previous: 'ಹಿಂದಿನದು',
    next: 'ಮುಂದಿನದು',
    minus: 'ಕಡಿಮೆ',
    plus: 'ಹೆಚ್ಚು',
    picAlt: 'TVS {model}, ಪಕ್ಕದಿಂದ ನೋಟ',
    emiStatus: 'ಮಾದರಿ EMI ತಿಂಗಳಿಗೆ {emi}',
    runStatus: 'ಓಡಿಸುವ ಖರ್ಚು ತಿಂಗಳಿಗೆ ಸುಮಾರು {cost}'
  },
  ta: {
    title: 'உங்க TVS-ஐ தேர்ந்தெடுங்க',
    lede: 'நீங்க எப்படி ஓட்டுவீங்கன்னு சொல்லுங்க. பொருந்துற வண்டிகள் முதல்ல வரும், ஒவ்வொரு மாடலோட விலை, EMI-யும் பார்க்கலாம்.',
    howQ: 'நீங்க எப்படி ஓட்டுவீங்க?',
    electricUse: 'தினசரி பயணம், எலக்ட்ரிக்கில்',
    shelfAll: 'எல்லா {n} மாடல்கள்',
    officialSpecs: 'tvsmotor.com-ல முழு விவரம்',
    similar: 'இதே மாதிரி மாடல்கள்',
    onroadHint: 'பெட்ரோல் மாடல்களுக்கு ஆன்-ரோடு விலை = எக்ஸ்-ஷோரூம் + சுமார் 15% (தோராயம்). வட்டி விகிதம் உதாரணம் மட்டும்; லோன் தர்றவங்க முடிவு பண்ணுவாங்க.',
    priceNotes: 'இந்த விலை மற்றும் எண்கள் பற்றி',
    share: 'வீட்டுல பகிருங்க',
    shareText: 'TVS {model}, எக்ஸ்-ஷோரூம் {price} முதல் (தோராயம்). ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ்:',
    monthly: 'EMI + ஓட்டும் செலவு, மாசம்',
    shelfNote: 'TVS கர்நாடகா ஆரம்ப எக்ஸ்-ஷோரூம் விலை (தோராயம்), 27 நவம்பர் 2026; சராசரி மைலேஜ்.',
    shelfFor: 'உங்களுக்குப் பொருந்துறவை முதல்ல: {use}',
    bestFit: 'அதிகம் பொருந்தும்',
    selected: 'தேர்வு',
    emiTeaser: 'உதாரண EMI சுமார் {emi} மாதத்துக்கு',
    adjust: 'மாத்துங்க',
    changeModel: 'மாடலை மாத்துங்க',
    detail: 'தேர்ந்தெடுத்த மாடல்',
    calcTitle: 'மாசச் செலவு எவ்வளவு',
    previous: 'முந்தையது',
    next: 'அடுத்தது',
    minus: 'குறை',
    plus: 'கூட்டு',
    picAlt: 'TVS {model}, பக்கவாட்டுப் பார்வை',
    emiStatus: 'மாதிரி EMI மாதத்துக்கு {emi}',
    runStatus: 'ஓட்டும் செலவு மாதத்துக்கு சுமார் {cost}'
  }
};
