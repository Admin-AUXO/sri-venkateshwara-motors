export const heroCopy: Record<'en' | 'kn' | 'ta', {
  title: [string, string];
  showrooms: string;
  lineup: string;
  footnote: string;
  facts: { models: string; from: string; days: string; showrooms: string };
  factsLabel: string;
  you: { jupiter: string; mileage: string; warranty: string; finance: string };
}> = {
  en: {
    title: ['Your next ', ', from Anekal'],
    showrooms: '2 showrooms',
    lineup: 'Featured TVS models',
    footnote: '*Indicative starting ex-showroom price in Bengaluru, checked 27 Nov 2026. Ask us for the on-road price.',
    facts: { models: 'TVS models to compare here', from: 'starting ex-showroom*', days: 'days a week open', showrooms: 'showrooms in Anekal: new TVS and second-hand' },
    factsLabel: 'Key facts',
    you: {
      jupiter: 'Ask us for a Jupiter test ride.',
      mileage: 'A Sport at 70 km/l (owner-reported) and ₹{petrol} a litre: {km} km a day is about {cost} a month.',
      warranty: 'Ask us what it covers for your model.',
      finance: 'Finance of up to 95% is possible, subject to approval. Ask us for your down payment.'
    }
  },
  kn: {
    title: ['ನಿಮ್ಮ ಮುಂದಿನ ', ', ಆನೇಕಲ್‌ನಿಂದ'],
    showrooms: '2 ಶೋರೂಂಗಳು',
    lineup: 'ಆಯ್ದ TVS ಮಾಡೆಲ್‌ಗಳು',
    footnote: '*ಬೆಂಗಳೂರಿನ ಆರಂಭಿಕ ಎಕ್ಸ್-ಶೋರೂಂ ಬೆಲೆ, 27 ನವೆಂಬರ್ 2026ರಂದು ನೋಡಿದ್ದು. ಆನ್-ರೋಡ್ ಬೆಲೆಗೆ ನಮ್ಮನ್ನು ಕೇಳಿ.',
    facts: { models: 'ಇಲ್ಲಿ ಹೋಲಿಸಬಹುದಾದ TVS ಮಾಡೆಲ್‌ಗಳು', from: 'ಆರಂಭಿಕ ಎಕ್ಸ್-ಶೋರೂಂ ಬೆಲೆ*', days: 'ವಾರದ ಎಲ್ಲಾ ದಿನ ತೆರೆದಿರುತ್ತದೆ', showrooms: 'ಆನೇಕಲ್‌ನಲ್ಲಿ ಶೋರೂಂಗಳು: ಹೊಸ TVS, ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್' },
    factsLabel: 'ಮುಖ್ಯ ಅಂಕಿಅಂಶಗಳು',
    you: {
      jupiter: 'Jupiter ಟೆಸ್ಟ್ ರೈಡ್‌ಗೆ ನಮ್ಮನ್ನು ಕೇಳಿ.',
      mileage: 'Sport 70 km/l (ಓನರ್ಸ್ ಹೇಳುವುದು), ಲೀಟರ್ ₹{petrol}ರಂತೆ ದಿನಕ್ಕೆ {km} km: ತಿಂಗಳಿಗೆ ಸುಮಾರು {cost}.',
      warranty: 'ನಿಮ್ಮ ಮಾಡೆಲ್‌ಗೆ ಏನು ಕವರ್ ಆಗುತ್ತೆ ಅಂತ ಕೇಳಿ.',
      finance: '95% ವರೆಗೆ ಫೈನಾನ್ಸ್ ಸಾಧ್ಯ, ಅಪ್ರೂವಲ್ ಸಿಕ್ಕಿದರೆ. ನಿಮ್ಮ ಡೌನ್ ಪೇಮೆಂಟ್ ನಮ್ಮನ್ನು ಕೇಳಿ.'
    }
  },
  ta: {
    title: ['உங்க அடுத்த ', ', ஆனேக்கல்லில்'],
    showrooms: '2 ஷோரூம்கள்',
    lineup: 'தேர்ந்தெடுத்த TVS மாடல்கள்',
    footnote: '*பெங்களூரு தொடக்க எக்ஸ்-ஷோரூம் விலை, 27 நவம்பர் 2026 அன்று பார்த்தது. ஆன்-ரோடு விலைக்கு எங்களைக் கேளுங்க.',
    facts: { models: 'இங்கே ஒப்பிடக்கூடிய TVS மாடல்கள்', from: 'தொடக்க எக்ஸ்-ஷோரூம் விலை*', days: 'வாரம் முழுக்க திறந்திருக்கும்', showrooms: 'ஆனேக்கலில் ஷோரூம்கள்: புது TVS, செகண்ட் ஹேண்ட்' },
    factsLabel: 'முக்கிய கணக்குகள்',
    you: {
      jupiter: 'Jupiter டெஸ்ட் ரைடுக்கு எங்களிடம் கேளுங்க.',
      mileage: 'Sport 70 km/l (ஓனர்கள் சொல்வது), லிட்டர் ₹{petrol}-க்கு தினமும் {km} km: மாசம் சுமார் {cost}.',
      warranty: 'உங்க மாடலுக்கு என்ன கவர் ஆகும்னு கேளுங்க.',
      finance: '95% வரை ஃபைனான்ஸ் சாத்தியம், அப்ரூவல் கிடைச்சா. உங்க டவுன் பேமெண்ட்டை எங்களிடம் கேளுங்க.'
    }
  }
};
