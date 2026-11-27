type L = 'en' | 'kn' | 'ta';

export interface YearCopy {
  title: string;
  lede: string;
  cards: { t: string; d: string }[];
  evTitle: string;
  evTax: string;
  ev: string[];
}

export const yearCopy: Record<L, YearCopy> = {
  en: {
    title: 'Your first year',
    lede: 'What usually happens after you ride out, and what to ask us.',
    cards: [
      { t: 'Insurance', d: 'New two-wheelers usually come with five years of third-party cover. Comprehensive cover is optional. Ask us what is in your quote.' },
      { t: 'Number plate and RC', d: 'You usually ride out on a temporary registration, about 30 days. The high-security plate and RC follow. Ask us for the dates.' },
      { t: 'Free services', d: 'The first is often at about 500 to 1,000 km or within 30 to 60 days, and it varies by model. Your service book decides. Ask us for your dates.' }
    ],
    evTitle: 'Electric at home',
    evTax: 'Karnataka currently exempts electric two-wheelers from road tax. Ask us to confirm before you book.',
    ev: [
      'Check your manual for the socket and charger type.',
      'Plug the charger straight into an earthed socket, not through an extension cord.',
      'Charge indoors or under cover, away from rain.',
      'Renting? Ask your landlord before you install anything.'
    ]
  },
  kn: {
    title: 'ನಿಮ್ಮ ಮೊದಲ ವರ್ಷ',
    lede: 'ಗಾಡಿ ತಗೊಂಡ ಮೇಲೆ ಸಾಮಾನ್ಯವಾಗಿ ಏನೇನು ಆಗುತ್ತದೆ, ನಮ್ಮನ್ನು ಏನು ಕೇಳಬೇಕು.',
    cards: [
      { t: 'ಇನ್ಶೂರೆನ್ಸ್', d: 'ಹೊಸ ಟೂ-ವೀಲರ್‌ಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಐದು ವರ್ಷದ ಥರ್ಡ್ ಪಾರ್ಟಿ ಕವರ್ ಇರುತ್ತದೆ. ಕಾಂಪ್ರಿಹೆನ್ಸಿವ್ ಬೇಕಾದರೆ ಮಾತ್ರ. ನಿಮ್ಮ ಕೋಟ್‌ನಲ್ಲಿ ಏನಿದೆ ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ.' },
      { t: 'ನಂಬರ್ ಪ್ಲೇಟ್, RC', d: 'ಮೊದಲು ಸಾಮಾನ್ಯವಾಗಿ ಸುಮಾರು 30 ದಿನದ ತಾತ್ಕಾಲಿಕ ರಿಜಿಸ್ಟ್ರೇಶನ್‌ನಲ್ಲಿ ಓಡಿಸುತ್ತೀರಿ. ಹೈ-ಸೆಕ್ಯುರಿಟಿ ಪ್ಲೇಟ್, RC ಆಮೇಲೆ ಬರುತ್ತದೆ. ದಿನಾಂಕ ನಮ್ಮನ್ನು ಕೇಳಿ.' },
      { t: 'ಫ್ರೀ ಸರ್ವಿಸ್', d: 'ಮೊದಲನೆಯದು ಸಾಮಾನ್ಯವಾಗಿ ಸುಮಾರು 500 ರಿಂದ 1,000 km ಅಥವಾ 30 ರಿಂದ 60 ದಿನದಲ್ಲಿ. ಮಾಡೆಲ್ ಪ್ರಕಾರ ಬದಲಾಗುತ್ತದೆ. ಸರ್ವಿಸ್ ಬುಕ್‌ನಲ್ಲಿ ಇರುವುದೇ ಅಂತಿಮ. ನಿಮ್ಮ ದಿನಾಂಕ ಕೇಳಿ.' }
    ],
    evTitle: 'ಮನೆಯಲ್ಲಿ ಎಲೆಕ್ಟ್ರಿಕ್',
    evTax: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಸದ್ಯ ಎಲೆಕ್ಟ್ರಿಕ್ ಟೂ-ವೀಲರ್‌ಗೆ ರೋಡ್ ಟ್ಯಾಕ್ಸ್ ವಿನಾಯಿತಿ ಇದೆ. ಬುಕ್ ಮಾಡುವ ಮುಂಚೆ ನಮ್ಮನ್ನು ಕೇಳಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    ev: [
      'ಸಾಕೆಟ್, ಚಾರ್ಜರ್ ಯಾವ ಥರ ಅಂತ ಮ್ಯಾನುಯಲ್‌ನಲ್ಲಿ ನೋಡಿ.',
      'ಚಾರ್ಜರ್ ಅನ್ನು ಅರ್ಥಿಂಗ್ ಇರುವ ಸಾಕೆಟ್‌ಗೆ ನೇರವಾಗಿ ಹಾಕಿ. ಎಕ್ಸ್‌ಟೆನ್ಷನ್ ಕಾರ್ಡ್ ಬೇಡ.',
      'ಮನೆ ಒಳಗೆ ಅಥವಾ ಛಾವಣಿ ಕೆಳಗೆ ಚಾರ್ಜ್ ಮಾಡಿ, ಮಳೆ ತಾಗದ ಹಾಗೆ.',
      'ಬಾಡಿಗೆ ಮನೆಯೇ? ಏನಾದರೂ ಹಾಕುವ ಮುಂಚೆ ಮಾಲೀಕರನ್ನು ಕೇಳಿ.'
    ]
  },
  ta: {
    title: 'உங்க முதல் வருடம்',
    lede: 'வண்டி வாங்கின பிறகு பொதுவா என்ன நடக்கும், எங்ககிட்ட என்ன கேட்கணும்.',
    cards: [
      { t: 'இன்சூரன்ஸ்', d: 'புது டூ-வீலருக்கு பொதுவா ஐந்து வருட தர்ட் பார்ட்டி கவர் இருக்கும். காம்ப்ரிஹென்சிவ் வேணும்னா மட்டும். உங்க கோட்ல என்ன இருக்குன்னு எங்ககிட்ட கேளுங்க.' },
      { t: 'நம்பர் பிளேட், RC', d: 'முதல்ல பொதுவா சுமார் 30 நாள் தற்காலிக ரெஜிஸ்ட்ரேஷன்ல ஓட்டுவீங்க. ஹை-செக்யூரிட்டி பிளேட், RC அப்புறம் வரும். தேதியை எங்ககிட்ட கேளுங்க.' },
      { t: 'ஃப்ரீ சர்வீஸ்', d: 'முதல் சர்வீஸ் பொதுவா சுமார் 500 முதல் 1,000 km அல்லது 30 முதல் 60 நாளுக்குள்ள. மாடலுக்கு மாடல் மாறும். சர்வீஸ் புக்ல இருக்கறதுதான் இறுதி. உங்க தேதியை கேளுங்க.' }
    ],
    evTitle: 'வீட்டில் எலக்ட்ரிக்',
    evTax: 'கர்நாடகாவில் தற்போது எலக்ட்ரிக் டூ-வீலருக்கு ரோடு டாக்ஸ் விலக்கு இருக்கு. புக் பண்றதுக்கு முன்னாடி எங்ககிட்ட கேட்டு உறுதி பண்ணிக்கோங்க.',
    ev: [
      'சாக்கெட், சார்ஜர் எந்த வகைன்னு மேனுவல்ல பாருங்க.',
      'சார்ஜரை எர்த் இருக்கற சாக்கெட்டுல நேரா போடுங்க. எக்ஸ்டென்ஷன் கார்டு வேண்டாம்.',
      'வீட்டுக்குள்ள அல்லது கூரைக்கு கீழ சார்ஜ் பண்ணுங்க, மழை படாம.',
      'வாடகை வீடா? எதுவும் பொருத்தறதுக்கு முன்னாடி ஓனர்கிட்ட கேளுங்க.'
    ]
  }
};
