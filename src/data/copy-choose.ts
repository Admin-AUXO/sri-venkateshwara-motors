import type { Lang } from './i18n';
import type { SpecKey } from './tvs';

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
  colours: string;
  colourCount: string;
  closeUp: string;
  variantsTitle: string;
  variantsNote: string;
  allSpecs: string;
  byVariant: string;
  otherSites: string;
  specNote: string;
  spec: Record<SpecKey, string>;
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
    shelfNote: 'Indicative Bengaluru starting ex-showroom prices, 27 Nov 2026; typical mileage.',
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
    runStatus: 'Running cost about {cost} a month',
    colours: 'Colours',
    colourCount: '{n} colours',
    closeUp: 'TVS shows this colour as a close-up only.',
    variantsTitle: 'Variants and prices',
    variantsNote: 'Indicative starting ex-showroom, Bengaluru, 27 Nov 2026.',
    allSpecs: 'All specifications',
    byVariant: 'By variant',
    otherSites: 'From other sites',
    specNote: 'Specs are from tvsmotor.com. A website name after a figure means TVS does not publish it and it comes from that site.',
    spec: { engine: 'Engine', battery: 'Battery', power: 'Power', torque: 'Torque', range: 'Range', speed: 'Top speed', charge: 'Charging', weight: 'Kerb weight', tank: 'Fuel tank', seat: 'Seat height', clearance: 'Ground clearance', brakes: 'Front brake' }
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
    shelfNote: 'ಬೆಂಗಳೂರು ಆರಂಭಿಕ ಎಕ್ಸ್-ಶೋರೂಂ ಬೆಲೆ (ಅಂದಾಜು), 27 ನವೆಂಬರ್ 2026; ಸಾಮಾನ್ಯ ಮೈಲೇಜ್.',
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
    runStatus: 'ಓಡಿಸುವ ಖರ್ಚು ತಿಂಗಳಿಗೆ ಸುಮಾರು {cost}',
    colours: 'ಬಣ್ಣಗಳು',
    colourCount: '{n} ಬಣ್ಣಗಳು',
    closeUp: 'ಈ ಬಣ್ಣವನ್ನು ಟಿವಿಎಸ್ ಹತ್ತಿರದ ಚಿತ್ರದಲ್ಲಿ ಮಾತ್ರ ತೋರಿಸುತ್ತದೆ.',
    variantsTitle: 'ವೇರಿಯಂಟ್‌ಗಳು ಮತ್ತು ಬೆಲೆ',
    variantsNote: 'ಅಂದಾಜು ಆರಂಭಿಕ ಎಕ್ಸ್-ಶೋರೂಮ್ ಬೆಲೆ, ಬೆಂಗಳೂರು, 27 ನವೆಂಬರ್ 2026.',
    allSpecs: 'ಎಲ್ಲಾ ವಿವರಗಳು',
    byVariant: 'ವೇರಿಯಂಟ್ ಪ್ರಕಾರ',
    otherSites: 'ಬೇರೆ ವೆಬ್‌ಸೈಟ್‌ಗಳಿಂದ',
    specNote: 'ವಿವರಗಳು tvsmotor.comನಿಂದ. ಅಂಕಿಯ ಪಕ್ಕ ಬೇರೆ ವೆಬ್‌ಸೈಟ್ ಹೆಸರಿದ್ದರೆ, ಟಿವಿಎಸ್ ಅದನ್ನು ಪ್ರಕಟಿಸಿಲ್ಲ; ಅದು ಆ ಸೈಟ್‌ನಿಂದ ಬಂದದ್ದು.',
    spec: { engine: 'ಎಂಜಿನ್', battery: 'ಬ್ಯಾಟರಿ', power: 'ಪವರ್', torque: 'ಟಾರ್ಕ್', range: 'ರೇಂಜ್', speed: 'ಗರಿಷ್ಠ ವೇಗ', charge: 'ಚಾರ್ಜಿಂಗ್', weight: 'ತೂಕ', tank: 'ಪೆಟ್ರೋಲ್ ಟ್ಯಾಂಕ್', seat: 'ಸೀಟ್ ಎತ್ತರ', clearance: 'ಗ್ರೌಂಡ್ ಕ್ಲಿಯರೆನ್ಸ್', brakes: 'ಮುಂದಿನ ಬ್ರೇಕ್' }
  },
  ta: {
    title: 'உங்க TVS-ஐ தேர்ந்தெடுங்க',
    lede: 'நீங்க எப்படி ஓட்டுவீங்கன்னு சொல்லுங்க. பொருந்துற வண்டிகள் முதல்ல வரும், ஒவ்வொரு மாடலோட விலை, EMI-யும் பார்க்கலாம்.',
    howQ: 'நீங்க எப்படி ஓட்டுவீங்க?',
    electricUse: 'தினசரி பயணம், எலக்ட்ரிக்கில்',
    shelfAll: 'எல்லா {n} மாடல்கள்',
    officialSpecs: 'tvsmotor.com-⁠ல முழு விவரம்',
    similar: 'இதே மாதிரி மாடல்கள்',
    onroadHint: 'பெட்ரோல் மாடல்களுக்கு ஆன்-ரோடு விலை = எக்ஸ்-ஷோரூம் + சுமார் 15% (தோராயம்). வட்டி விகிதம் உதாரணம் மட்டும்; லோன் தர்றவங்க முடிவு பண்ணுவாங்க.',
    priceNotes: 'இந்த விலை மற்றும் எண்கள் பற்றி',
    share: 'வீட்டுல பகிருங்க',
    shareText: 'TVS {model}, எக்ஸ்-ஷோரூம் {price} முதல் (தோராயம்). ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ்:',
    monthly: 'EMI + ஓட்டும் செலவு, மாசம்',
    shelfNote: 'பெங்களூரு ஆரம்ப எக்ஸ்-ஷோரூம் விலை (தோராயம்), 27 நவம்பர் 2026; சராசரி மைலேஜ்.',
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
    runStatus: 'ஓட்டும் செலவு மாதத்துக்கு சுமார் {cost}',
    colours: 'கலர்கள்',
    colourCount: '{n} கலர்கள்',
    closeUp: 'இந்த கலரை டிவிஎஸ் க்ளோஸ்-அப் படமா மட்டும் தான் காட்டுது.',
    variantsTitle: 'வேரியன்ட்களும் விலையும்',
    variantsNote: 'தோராயமான ஆரம்ப எக்ஸ்-ஷோரூம் விலை, பெங்களூரு, 27 நவம்பர் 2026.',
    allSpecs: 'எல்லா விவரங்களும்',
    byVariant: 'வேரியன்ட் வாரியா',
    otherSites: 'மத்த வெப்சைட்களிலிருந்து',
    specNote: 'விவரங்கள் tvsmotor.com-ல இருந்து. எண்ணுக்கு பக்கத்துல வேற வெப்சைட் பேர் இருந்தா, டிவிஎஸ் அதை வெளியிடல; அது அந்த சைட்ல இருந்து வந்தது.',
    spec: { engine: 'எஞ்சின்', battery: 'பேட்டரி', power: 'பவர்', torque: 'டார்க்', range: 'ரேஞ்ச்', speed: 'டாப் ஸ்பீடு', charge: 'சார்ஜிங்', weight: 'எடை', tank: 'பெட்ரோல் டேங்க்', seat: 'சீட் உயரம்', clearance: 'கிரவுண்ட் கிளியரன்ஸ்', brakes: 'முன் பிரேக்' }
  }
};
