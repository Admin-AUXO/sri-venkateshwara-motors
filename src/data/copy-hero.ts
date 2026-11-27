export const heroCopy: Record<'en' | 'kn' | 'ta', {
  title: [string, string];
  showrooms: string;
  lineup: string;
  footnote: string;
  factsLabel: string;
  you: { jupiter: string; mileage: string; warranty: string; finance: string };
}> = {
  en: {
    title: ['Your next ', ', from Anekal'],
    showrooms: '3 showrooms',
    lineup: 'Featured TVS models',
    footnote: '*TVS Motor Company figures as reported by Autocar Professional (FY2026); warranty per tvsmotor.com.',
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
    showrooms: '3 ಶೋರೂಂಗಳು',
    lineup: 'ಆಯ್ದ TVS ಮಾಡೆಲ್‌ಗಳು',
    footnote: '*TVS Motor Company ಅಂಕಿಅಂಶಗಳು, Autocar Professional ವರದಿ ಪ್ರಕಾರ (FY2026); ವಾರಂಟಿ tvsmotor.com ಪ್ರಕಾರ.',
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
    showrooms: '3 ஷோரூம்கள்',
    lineup: 'தேர்ந்தெடுத்த TVS மாடல்கள்',
    footnote: '*TVS Motor Company கணக்குகள், Autocar Professional அறிக்கைப்படி (FY2026); வாரண்டி tvsmotor.com படி.',
    factsLabel: 'முக்கிய கணக்குகள்',
    you: {
      jupiter: 'Jupiter டெஸ்ட் ரைடுக்கு எங்களிடம் கேளுங்க.',
      mileage: 'Sport 70 km/l (ஓனர்கள் சொல்வது), லிட்டர் ₹{petrol}-க்கு தினமும் {km} km: மாசம் சுமார் {cost}.',
      warranty: 'உங்க மாடலுக்கு என்ன கவர் ஆகும்னு கேளுங்க.',
      finance: '95% வரை ஃபைனான்ஸ் சாத்தியம், அப்ரூவல் கிடைச்சா. உங்க டவுன் பேமெண்ட்டை எங்களிடம் கேளுங்க.'
    }
  }
};
