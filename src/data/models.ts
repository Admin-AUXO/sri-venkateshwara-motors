export type Use = 'commute' | 'load' | 'college' | 'family' | 'delivery';
export type Body = 'scooter' | 'bike' | 'moped';
export type Power = 'petrol' | 'electric';
export type Segment = 'moped' | 'scooter' | 'commuter' | 'sport' | 'electric';

export interface Model {
  id: string;
  name: string;
  segment: Segment;
  body: Body;
  power: Power;
  engine: string;
  economy: string;
  kmpl?: number;
  kwhPer100?: number;
  from: number;
  uses: Use[];
  image?: string;
  pitch: { en: string; kn: string; ta: string };
}

export const priceNote = 'Nov 2026';

export const models: Model[] = [
  {
    id: 'xl100',
    name: 'XL100',
    segment: 'moped',
    body: 'moped',
    power: 'petrol',
    engine: '99.7 cc',
    economy: '55 km/l',
    kmpl: 55,
    from: 48000,
    uses: ['load', 'delivery', 'commute'],
    image: 'xl100',
    pitch: {
      en: 'Carries milk cans, sacks and a passenger. Low price, low running cost.',
      kn: 'ಹಾಲಿನ ಕ್ಯಾನ್, ಮೂಟೆ, ಜೊತೆಗೆ ಒಬ್ಬರನ್ನು ಹೊರುತ್ತದೆ. ಕಡಿಮೆ ಬೆಲೆ, ಕಡಿಮೆ ಖರ್ಚು.',
      ta: 'பால் கேன், மூட்டை, கூட ஒருத்தர்னு எல்லாம் ஏத்தலாம். விலையும் கம்மி, செலவும் கம்மி.'
    }
  },
  {
    id: 'jupiter-110',
    name: 'Jupiter 110',
    segment: 'scooter',
    body: 'scooter',
    power: 'petrol',
    engine: '113.3 cc',
    economy: '49 km/l',
    kmpl: 49,
    from: 74000,
    uses: ['family', 'commute'],
    image: 'jupiter-110',
    pitch: {
      en: 'The family scooter. Big under-seat space, easy for everyone at home to ride.',
      kn: 'ಕುಟುಂಬದ ಸ್ಕೂಟರ್. ಸೀಟಿನ ಕೆಳಗೆ ದೊಡ್ಡ ಜಾಗ, ಮನೆಯವರೆಲ್ಲರೂ ಸುಲಭವಾಗಿ ಓಡಿಸಬಹುದು.',
      ta: 'குடும்ப ஸ்கூட்டர். சீட்டுக்கு அடியில் பெரிய இடம், வீட்டில் எல்லோரும் எளிதாக ஓட்டலாம்.'
    }
  },
  {
    id: 'jupiter-125',
    name: 'Jupiter 125',
    segment: 'scooter',
    body: 'scooter',
    power: 'petrol',
    engine: '124.8 cc',
    economy: '48 km/l',
    kmpl: 48,
    from: 81000,
    uses: ['family', 'commute'],
    image: 'jupiter-125',
    pitch: {
      en: 'More pull for two up and the Hosur Road traffic, same comfort.',
      kn: 'ಇಬ್ಬರು ಕುಳಿತರೂ, ಹೊಸೂರು ರಸ್ತೆ ಟ್ರಾಫಿಕ್‌ನಲ್ಲೂ ಹೆಚ್ಚು ಶಕ್ತಿ. ಅದೇ ಆರಾಮ.',
      ta: 'ரெண்டு பேர் உட்கார்ந்தாலும், ஓசூர் ரோடு டிராஃபிக்கிலும் பவர் அதிகம். அதே கம்ஃபர்ட்.'
    }
  },
  {
    id: 'ntorq-125',
    name: 'Ntorq 125',
    segment: 'scooter',
    body: 'scooter',
    power: 'petrol',
    engine: '124.8 cc',
    economy: '43 km/l',
    kmpl: 43,
    from: 83000,
    uses: ['college', 'commute'],
    image: 'ntorq-125',
    pitch: {
      en: 'The sporty scooter. Quick off the signal, connected display, bold colours.',
      kn: 'ಸ್ಪೋರ್ಟಿ ಸ್ಕೂಟರ್. ಸಿಗ್ನಲ್‌ನಿಂದ ಚುರುಕಾಗಿ ಹೊರಡುತ್ತದೆ, ಕನೆಕ್ಟೆಡ್ ಡಿಸ್‌ಪ್ಲೇ, ಎದ್ದು ಕಾಣುವ ಬಣ್ಣಗಳು.',
      ta: 'ஸ்போர்ட்டி ஸ்கூட்டர். சிக்னலில் விறுவிறுப்பான தொடக்கம், கனெக்டட் டிஸ்ப்ளே, அசத்தல் கலர்கள்.'
    }
  },
  {
    id: 'zest-110',
    name: 'Zest 110',
    segment: 'scooter',
    body: 'scooter',
    power: 'petrol',
    engine: '109.7 cc',
    economy: '45 km/l',
    kmpl: 45,
    from: 71000,
    uses: ['family', 'college'],
    image: 'zest-110',
    pitch: {
      en: 'Light and low. A good first scooter for shorter riders.',
      kn: 'ಹಗುರ, ಕಡಿಮೆ ಸೀಟ್ ಎತ್ತರ. ಕಡಿಮೆ ಎತ್ತರದ ಸವಾರರಿಗೆ ಒಳ್ಳೆಯ ಮೊದಲ ಸ್ಕೂಟರ್.',
      ta: 'எடை குறைவு, சீட் உயரம் குறைவு. உயரம் குறைந்தவர்களுக்கு நல்ல முதல் ஸ்கூட்டர்.'
    }
  },
  {
    id: 'sport',
    name: 'Sport',
    segment: 'commuter',
    body: 'bike',
    power: 'petrol',
    engine: '109.7 cc',
    economy: '70 km/l',
    kmpl: 70,
    from: 66000,
    uses: ['commute', 'delivery'],
    image: 'sport',
    pitch: {
      en: 'The mileage bike. For long daily shifts on the lowest fuel bill.',
      kn: 'ಮೈಲೇಜ್ ಬೈಕ್. ದಿನಾ ದೂರ ಓಡಿಸುವ ಶಿಫ್ಟ್ ಕೆಲಸಕ್ಕೆ, ಪೆಟ್ರೋಲ್ ಖರ್ಚು ಅತಿ ಕಡಿಮೆ.',
      ta: 'மைலேஜ் பைக். தினமும் நீண்ட தூர ஷிஃப்ட் ட்ராவல், பெட்ரோல் செலவு ரொம்பக் கம்மி.'
    }
  },
  {
    id: 'radeon',
    name: 'Radeon',
    segment: 'commuter',
    body: 'bike',
    power: 'petrol',
    engine: '109.7 cc',
    economy: '63 km/l',
    kmpl: 63,
    from: 67000,
    uses: ['commute', 'load'],
    image: 'radeon',
    pitch: {
      en: 'Sturdy commuter with a long seat. New LED lamps for the 2026 model.',
      kn: 'ಉದ್ದ ಸೀಟಿನ ಗಟ್ಟಿ ಕಮ್ಯೂಟರ್. 2026 ಮಾಡೆಲ್‌ಗೆ ಹೊಸ LED ದೀಪಗಳು.',
      ta: 'நீளமான சீட், ஸ்ட்ராங்கான கம்யூட்டர். 2026 மாடலில் புதிய LED லைட்ஸ்.'
    }
  },
  {
    id: 'raider-125',
    name: 'Raider 125',
    segment: 'commuter',
    body: 'bike',
    power: 'petrol',
    engine: '124.8 cc',
    economy: '56 km/l',
    kmpl: 56,
    from: 83000,
    uses: ['college', 'commute', 'delivery'],
    image: 'raider-125',
    pitch: {
      en: 'Sharp looks with commuter mileage, for younger riders.',
      kn: 'ಸ್ಟೈಲಿಶ್ ಲುಕ್, ಕಮ್ಯೂಟರ್ ಮೈಲೇಜ್. ಯುವ ಸವಾರರಿಗೆ ಹೊಂದುತ್ತದೆ.',
      ta: 'ஸ்டைலான லுக், கம்யூட்டர் மைலேஜ். இளைஞர்களுக்கு ஏத்தது.'
    }
  },
  {
    id: 'apache-rtr-160',
    name: 'Apache RTR 160',
    segment: 'sport',
    body: 'bike',
    power: 'petrol',
    engine: '159.7 cc',
    economy: '45 km/l',
    kmpl: 45,
    from: 111000,
    uses: ['college'],
    image: 'apache-rtr-160',
    pitch: {
      en: 'Racing-bred street bike for riders who want more than a commuter.',
      kn: 'ರೇಸಿಂಗ್ ಹಿನ್ನೆಲೆಯ ಸ್ಟ್ರೀಟ್ ಬೈಕ್, ಕಮ್ಯೂಟರ್‌ಗಿಂತ ಹೆಚ್ಚು ಬೇಕಾದವರಿಗೆ.',
      ta: 'ரேசிங் வழி வந்த ஸ்ட்ரீட் பைக், கம்யூட்டரை விட கொஞ்சம் மேல வேணும்னு நினைக்கிறவங்களுக்கு.'
    }
  },
  {
    id: 'apache-rtr-160-4v',
    name: 'Apache RTR 160 4V',
    segment: 'sport',
    body: 'bike',
    power: 'petrol',
    engine: '159.7 cc',
    economy: '45 km/l',
    kmpl: 45,
    from: 116000,
    uses: ['college'],
    image: 'apache-rtr-160-4v',
    pitch: {
      en: 'Four-valve engine and riding modes for a livelier ride.',
      kn: 'ನಾಲ್ಕು ವಾಲ್ವ್ ಎಂಜಿನ್, ರೈಡಿಂಗ್ ಮೋಡ್‌ಗಳು. ಹೆಚ್ಚು ಉತ್ಸಾಹದ ಸವಾರಿ.',
      ta: 'நான்கு வால்வ் எஞ்சின், ரைடிங் மோடுகள். இன்னும் த்ரில்லான ரைடு.'
    }
  },
  {
    id: 'apache-rtr-200-4v',
    name: 'Apache RTR 200 4V',
    segment: 'sport',
    body: 'bike',
    power: 'petrol',
    engine: '197.75 cc',
    economy: '38 km/l',
    kmpl: 38,
    from: 138000,
    uses: ['college'],
    image: 'apache-rtr-200-4v',
    pitch: {
      en: 'More power for highway weekends.',
      kn: 'ಹೆಚ್ಚು ಶಕ್ತಿ. ವೀಕೆಂಡ್ ಹೈವೇ ರೈಡ್‌ಗೆ.',
      ta: 'அதிக பவர். வீக்எண்ட் ஹைவே ரைடுக்கு.'
    }
  },
  {
    id: 'ronin',
    name: 'Ronin',
    segment: 'sport',
    body: 'bike',
    power: 'petrol',
    engine: '225.9 cc',
    economy: '41 km/l',
    kmpl: 41,
    from: 131000,
    uses: ['college', 'commute'],
    image: 'ronin',
    pitch: {
      en: 'Relaxed modern-classic. Upright seat for town and long rides.',
      kn: 'ಆರಾಮದ ಮಾಡರ್ನ್ ಕ್ಲಾಸಿಕ್. ಸಿಟಿಯಲ್ಲೂ ಲಾಂಗ್ ರೈಡ್‌ಗೂ ನೇರವಾಗಿ ಕೂರುವ ಸೀಟ್.',
      ta: 'ரிலாக்ஸ்டான மாடர்ன் கிளாசிக். சிட்டியிலும் லாங் ரைடுலயும் நிமிர்ந்து உட்கார்ற சீட்.'
    }
  },
  {
    id: 'iqube',
    name: 'iQube',
    segment: 'electric',
    body: 'scooter',
    power: 'electric',
    engine: '2.2 to 5.3 kWh',
    economy: 'up to 212 km',
    kwhPer100: 3,
    from: 117000,
    uses: ['family', 'commute', 'delivery'],
    image: 'iqube',
    pitch: {
      en: 'Charge at home overnight. Pick the battery size that fits your daily distance.',
      kn: 'ರಾತ್ರಿ ಮನೆಯಲ್ಲೇ ಚಾರ್ಜ್ ಮಾಡಿ. ನಿಮ್ಮ ದಿನದ ದೂರಕ್ಕೆ ತಕ್ಕ ಬ್ಯಾಟರಿ ಆಯ್ಕೆ ಮಾಡಿ.',
      ta: 'ராத்திரி வீட்டுலயே சார்ஜ் போடுங்க. தினமும் ஓட்டுற தூரத்துக்கு ஏத்த பேட்டரியை செலக்ட் பண்ணுங்க.'
    }
  },
  {
    id: 'orbiter',
    name: 'Orbiter',
    segment: 'electric',
    body: 'scooter',
    power: 'electric',
    engine: '3.1 kWh',
    economy: 'up to 158 km',
    kwhPer100: 2.8,
    from: 95000,
    uses: ['family', 'commute'],
    image: 'orbiter',
    pitch: {
      en: 'TVS’s lower-priced electric scooter.',
      kn: 'ಟಿವಿಎಸ್‌ನ ಕಡಿಮೆ ಬೆಲೆಯ ಎಲೆಕ್ಟ್ರಿಕ್ ಸ್ಕೂಟರ್.',
      ta: 'டிவிஎஸ்-இன் கம்மி விலை எலக்ட்ரிக் ஸ்கூட்டர்.'
    }
  }
];

export const premium = ['Apache RTR 310', 'Apache RR 310', 'Apache RTX 300', 'Ntorq 150', 'TVS X'];
