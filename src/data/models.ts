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
  economyL?: { kn: string; ta: string };
  engineL?: { kn: string; ta: string };
  kmpl?: number;
  kwhPer100?: number;
  from: number;
  uses: Use[];
  image?: string;
  official: string;
  pitch: { en: string; kn: string; ta: string };
}

export const economyOf = (m: Model, lang: 'en' | 'kn' | 'ta') => (lang === 'en' ? m.economy : (m.economyL?.[lang] ?? m.economy));
export const engineOf = (m: Model, lang: 'en' | 'kn' | 'ta') => (lang === 'en' ? m.engine : (m.engineL?.[lang] ?? m.engine));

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
    from: 47750,
    uses: ['load', 'delivery', 'commute'],
    image: 'xl100',
    official: 'https://www.tvsmotor.com/commuter/tvs-xl100',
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
    from: 78440,
    uses: ['family', 'commute'],
    image: 'jupiter-110',
    official: 'https://www.tvsmotor.com/tvs-jupiter',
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
    from: 88940,
    uses: ['family', 'commute'],
    image: 'jupiter-125',
    official: 'https://www.tvsmotor.com/tvs-jupiter-125/disc',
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
    from: 90850,
    uses: ['college', 'commute'],
    image: 'ntorq-125',
    official: 'https://www.tvsmotor.com/commuter/tvs-ntorq/ntorq-125',
    pitch: {
      en: 'The sporty scooter. Quick off the signal, connected display, bold colours.',
      kn: 'ಸ್ಪೋರ್ಟಿ ಸ್ಕೂಟರ್. ಸಿಗ್ನಲ್‌ನಿಂದ ಚುರುಕಾಗಿ ಹೊರಡುತ್ತದೆ, ಕನೆಕ್ಟೆಡ್ ಡಿಸ್‌ಪ್ಲೇ, ಎದ್ದು ಕಾಣುವ ಬಣ್ಣಗಳು.',
      ta: 'ஸ்போர்ட்டி ஸ்கூட்டர். சிக்னலில் விறுவிறுப்பான தொடக்கம், கனெக்டட் டிஸ்ப்ளே, அசத்தல் கலர்கள்.'
    }
  },
  {
    id: 'ntorq-150',
    name: 'Ntorq 150',
    segment: 'scooter',
    body: 'scooter',
    power: 'petrol',
    engine: '149.7 cc',
    economy: '41 km/l',
    kmpl: 41,
    from: 113400,
    uses: ['college', 'commute'],
    official: 'https://www.tvsmotor.com/commuter/tvs-ntorq/ntorq-150',
    pitch: {
      en: 'The quickest Ntorq: 150 cc, with a boost mode for overtakes.',
      kn: 'ಅತ್ಯಂತ ವೇಗದ ಎನ್‌ಟಾರ್ಕ್: 150 cc, ಓವರ್‌ಟೇಕ್‌ಗೆ ಬೂಸ್ಟ್ ಮೋಡ್.',
      ta: 'ரொம்ப வேகமான என்டார்க்: 150 cc, ஓவர்டேக்குக்கு பூஸ்ட் மோட்.'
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
    from: 65450,
    uses: ['family', 'college'],
    image: 'zest-110',
    official: 'https://www.tvsmotor.com/tvs-zest',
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
    from: 69100,
    uses: ['commute', 'delivery'],
    image: 'sport',
    official: 'https://www.tvsmotor.com/commuter/tvs-sport',
    pitch: {
      en: 'The mileage bike. For long daily shifts.',
      kn: 'ಮೈಲೇಜ್ ಬೈಕ್. ದಿನಾ ದೂರ ಓಡಿಸುವ ಶಿಫ್ಟ್ ಕೆಲಸಕ್ಕೆ.',
      ta: 'மைலேஜ் பைக். தினமும் நீண்ட தூர ஷிஃப்ட் ட்ராவலுக்கு.'
    }
  },
  {
    id: 'radeon',
    name: 'Radeon',
    segment: 'commuter',
    body: 'bike',
    power: 'petrol',
    engine: '109.7 cc',
    economy: '69 km/l',
    kmpl: 69,
    from: 72950,
    uses: ['commute', 'load'],
    image: 'radeon',
    official: 'https://www.tvsmotor.com/tvs_radeon',
    pitch: {
      en: 'Sturdy commuter with a long seat.',
      kn: 'ಉದ್ದ ಸೀಟಿನ ಗಟ್ಟಿ ಕಮ್ಯೂಟರ್.',
      ta: 'நீளமான சீட், ஸ்ட்ராங்கான கம்யூட்டர்.'
    }
  },
  {
    id: 'new-radeon',
    name: 'New Radeon',
    segment: 'commuter',
    body: 'bike',
    power: 'petrol',
    engine: '109.7 cc',
    economy: '63 km/l',
    kmpl: 63,
    from: 79950,
    uses: ['commute', 'load'],
    official: 'https://www.tvsmotor.com/commuter/tvs-radeon/digi',
    pitch: {
      en: 'The Radeon with a digital meter and fresh colours.',
      kn: 'ಡಿಜಿಟಲ್ ಮೀಟರ್, ಹೊಸ ಬಣ್ಣಗಳ ರೇಡಿಯನ್.',
      ta: 'டிஜிட்டல் மீட்டர், புது கலர்களோட ரேடியான்.'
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
    from: 88550,
    uses: ['college', 'commute', 'delivery'],
    image: 'raider-125',
    official: 'https://www.tvsmotor.com/tvs-raider',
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
    from: 102840,
    uses: ['college'],
    image: 'apache-rtr-160',
    official: 'https://www.tvsmotor.com/tvs-apache/apache-rtr-160-2v',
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
    from: 114690,
    uses: ['college'],
    image: 'apache-rtr-160-4v',
    official: 'https://www.tvsmotor.com/tvs-apache/apache-rtr-160-4v',
    pitch: {
      en: 'Four-valve engine and riding modes for a livelier ride.',
      kn: 'ನಾಲ್ಕು ವಾಲ್ವ್ ಎಂಜಿನ್, ರೈಡಿಂಗ್ ಮೋಡ್‌ಗಳು. ಹೆಚ್ಚು ಉತ್ಸಾಹದ ಸವಾರಿ.',
      ta: 'நான்கு வால்வ் எஞ்சின், ரைடிங் மோடுகள். இன்னும் த்ரில்லான ரைடு.'
    }
  },
  {
    id: 'apache-rtr-180',
    name: 'Apache RTR 180',
    segment: 'sport',
    body: 'bike',
    power: 'petrol',
    engine: '177.4 cc',
    economy: '42 km/l',
    kmpl: 42,
    from: 127940,
    uses: ['college', 'commute'],
    official: 'https://www.tvsmotor.com/tvs-apache/apache-rtr-180',
    pitch: {
      en: 'More pull than the 160 for highway runs, with ABS.',
      kn: 'ಹೈವೇ ಓಟಕ್ಕೆ 160ಗಿಂತ ಹೆಚ್ಚು ಪವರ್, ABS ಜೊತೆ.',
      ta: 'ஹைவே ஓட்டத்துக்கு 160-ஐ விட அதிக பவர், ABS-ஓட.'
    }
  },
  {
    id: 'apache-rtr-200-4v',
    name: 'Apache RTR 200 4V',
    segment: 'sport',
    body: 'bike',
    power: 'petrol',
    engine: '197.75 cc',
    economy: '42 km/l',
    kmpl: 42,
    from: 149990,
    uses: ['college'],
    image: 'apache-rtr-200-4v',
    official: 'https://www.tvsmotor.com/tvs-apache/apache-rtr-200-4v',
    pitch: {
      en: 'More power for highway weekends.',
      kn: 'ಹೆಚ್ಚು ಶಕ್ತಿ. ವೀಕೆಂಡ್ ಹೈವೇ ರೈಡ್‌ಗೆ.',
      ta: 'அதிக பவர். வீக்எண்ட் ஹைவே ரைடுக்கு.'
    }
  },
  {
    id: 'apache-rtr-310',
    name: 'Apache RTR 310',
    segment: 'sport',
    body: 'bike',
    power: 'petrol',
    engine: '312.2 cc',
    economy: '32 km/l',
    kmpl: 32,
    from: 229990,
    uses: ['college'],
    official: 'https://www.tvsmotor.com/tvs-apache/apache-rtr-310',
    pitch: {
      en: 'TVS’s 312 cc naked street bike, with ride modes.',
      kn: 'ರೈಡ್ ಮೋಡ್‌ಗಳಿರುವ ಟಿವಿಎಸ್‌ನ 312 cc ಸ್ಟ್ರೀಟ್ ಬೈಕ್.',
      ta: 'ரைடு மோட்கள் உள்ள டிவிஎஸ்-இன் 312 cc ஸ்ட்ரீட் பைக்.'
    }
  },
  {
    id: 'apache-rr-310',
    name: 'Apache RR 310',
    segment: 'sport',
    body: 'bike',
    power: 'petrol',
    engine: '312.2 cc',
    economy: '32 km/l',
    kmpl: 32,
    from: 267190,
    uses: ['college'],
    official: 'https://www.tvsmotor.com/tvs-apache/rr-310',
    pitch: {
      en: 'Fully faired 312 cc sports bike, developed with TVS Racing.',
      kn: 'ಟಿವಿಎಸ್ ರೇಸಿಂಗ್ ಜೊತೆ ರೂಪಿಸಿದ 312 cc ಸ್ಪೋರ್ಟ್ಸ್ ಬೈಕ್.',
      ta: 'டிவிஎஸ் ரேசிங் கூட சேர்ந்து உருவாக்கின 312 cc ஸ்போர்ட்ஸ் பைக்.'
    }
  },
  {
    id: 'apache-rtx',
    name: 'Apache RTX',
    segment: 'sport',
    body: 'bike',
    power: 'petrol',
    engine: '299.1 cc',
    economy: '32 km/l',
    kmpl: 32,
    from: 199500,
    uses: ['college'],
    official: 'https://www.tvsmotor.com/premium/tvs-apache/apache-rtx',
    pitch: {
      en: '299 cc adventure tourer for long trips and rough roads.',
      kn: 'ದೂರದ ಪ್ರಯಾಣ, ಕಚ್ಚಾ ರಸ್ತೆಗೆ 299 cc ಅಡ್ವೆಂಚರ್ ಬೈಕ್.',
      ta: 'நீண்ட பயணத்துக்கும் கரடுமுரடான ரோட்டுக்கும் 299 cc அட்வென்சர் பைக்.'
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
    from: 131540,
    uses: ['college', 'commute'],
    image: 'ronin',
    official: 'https://www.tvsmotor.com/tvs-ronin',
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
    engine: '2.3 to 5.3 kWh',
    engineL: { kn: '2.3 ರಿಂದ 5.3 kWh', ta: '2.3 முதல் 5.3 kWh' },
    economy: 'up to 212 km',
    economyL: { kn: '212 km ವರೆಗೆ', ta: '212 km வரை' },
    kwhPer100: 3,
    from: 118060,
    uses: ['family', 'commute', 'delivery'],
    image: 'iqube',
    official: 'https://www.tvsmotor.com/electric-scooters/tvs-iqube',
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
    engine: '1.8 to 3.1 kWh',
    economy: 'up to 158 km',
    economyL: { kn: '158 km ವರೆಗೆ', ta: '158 km வரை' },
    kwhPer100: 2.8,
    from: 105150,
    uses: ['family', 'commute'],
    image: 'orbiter',
    official: 'https://www.tvsmotor.com/electric-scooters/tvs-orbiter',
    pitch: {
      en: 'TVS’s lower-priced electric scooter.',
      kn: 'ಟಿವಿಎಸ್‌ನ ಕಡಿಮೆ ಬೆಲೆಯ ಎಲೆಕ್ಟ್ರಿಕ್ ಸ್ಕೂಟರ್.',
      ta: 'டிவிஎஸ்-இன் கம்மி விலை எலக்ட்ரிக் ஸ்கூட்டர்.'
    }
  },
  {
    id: 'x',
    name: 'X',
    segment: 'electric',
    body: 'scooter',
    power: 'electric',
    engine: '4.43 kWh',
    economy: 'up to 159 km',
    economyL: { kn: '159 km ವರೆಗೆ', ta: '159 km வரை' },
    kwhPer100: 3.8,
    from: 266141,
    uses: ['commute'],
    official: 'https://www.tvsmotor.com/electric-scooters/tvs-x',
    pitch: {
      en: 'TVS’s premium electric scooter, with Android Auto on its infotainment screen.',
      kn: 'ಆಂಡ್ರಾಯ್ಡ್ ಆಟೋ ಇರುವ ಸ್ಕ್ರೀನ್‌ ಜೊತೆ ಟಿವಿಎಸ್‌ನ ಪ್ರೀಮಿಯಂ ಎಲೆಕ್ಟ್ರಿಕ್ ಸ್ಕೂಟರ್.',
      ta: 'ஆண்ட்ராய்டு ஆட்டோ ஸ்கிரீனோட டிவிஎஸ்-இன் பிரீமியம் எலக்ட்ரிக் ஸ்கூட்டர்.'
    }
  }
];

export const premium = ['Apache RTR 310', 'Apache RR 310', 'Apache RTX', 'Ntorq 150', 'TVS X'];
