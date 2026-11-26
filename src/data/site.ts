export const site = {
  name: 'Sri Venkateshwara Motors',
  names: {
    en: 'Sri Venkateshwara Motors',
    kn: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್',
    ta: 'ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ்'
  },
  street: 'Anekal–Hosur Road, Weaver Colony',
  locality: 'Anekal',
  region: 'Karnataka',
  postcode: '562106',
  country: 'IN',
  phoneDisplay: '082173 06680',
  phoneE164: '+918217306680',
  whatsapp: '918217306680',
  geo: { lat: 12.70325, lng: 77.702091 },
  mapsUrl: 'https://maps.app.goo.gl/U51DyTgx9GFXbBPn7',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=12.70325%2C77.702091',
  roadside: '1800 258 7111',
  roadsideTel: '+9118002587111',
  hours: [
    { days: [1, 2, 3, 4, 5, 6], open: '09:00', close: '19:00' },
    { days: [0], open: '09:00', close: '17:00' }
  ],
  areas: ['Anekal', 'Chandapura', 'Attibele', 'Jigani', 'Bommasandra', 'Sarjapura', 'Hebbagodi', 'Thali', 'Hosur border villages']
};

export const telHref = `tel:${site.phoneE164}`;

export const waHref = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

type L = Record<'en' | 'kn' | 'ta', string>;

export interface Showroom {
  id: string;
  status: 'open' | 'coming-soon';
  area: L;
  street?: string;
  phoneDisplay?: string;
  tel?: string;
  directionsUrl?: string;
}

export const showrooms: Showroom[] = [
  { id: 'anekal', status: 'open', area: { en: 'Anekal', kn: 'ಆನೇಕಲ್', ta: 'ஆனேக்கல்' }, street: site.street, phoneDisplay: site.phoneDisplay, tel: telHref, directionsUrl: site.directionsUrl },
  { id: 'showroom-2', status: 'coming-soon', area: { en: 'Second showroom', kn: 'ಎರಡನೇ ಶೋರೂಂ', ta: 'இரண்டாவது ஷோரூம்' } },
  { id: 'showroom-3', status: 'coming-soon', area: { en: 'Third showroom', kn: 'ಮೂರನೇ ಶೋರೂಂ', ta: 'மூன்றாவது ஷோரூம்' } }
];

export const showroomCopy: Record<'en' | 'kn' | 'ta', { title: string; body: string; soon: string; ask: string; askText: string; main: string }> = {
  en: { title: 'Our showrooms', body: 'Three showrooms. Anekal is open for visits; two more are coming soon.', soon: 'Address coming soon', ask: 'Ask on WhatsApp', askText: "Hi, I'd like to know about your {area}.\n(web: showroom)", main: 'Main showroom' },
  kn: { title: 'ನಮ್ಮ ಶೋರೂಂಗಳು', body: 'ಮೂರು ಶೋರೂಂಗಳು. ಆನೇಕಲ್‌ಗೆ ಬರಬಹುದು; ಇನ್ನೆರಡು ಶೀಘ್ರದಲ್ಲೇ.', soon: 'ವಿಳಾಸ ಶೀಘ್ರದಲ್ಲೇ', ask: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ', askText: 'ನಮಸ್ಕಾರ, ನಿಮ್ಮ {area} ಬಗ್ಗೆ ತಿಳಿಯಬೇಕು.\n(web: showroom · ಕನ್ನಡ)', main: 'ಮುಖ್ಯ ಶೋರೂಂ' },
  ta: { title: 'எங்கள் ஷோரூம்கள்', body: 'மூன்று ஷோரூம்கள். ஆனேக்கல்லுக்கு வரலாம்; மற்ற இரண்டு விரைவில்.', soon: 'முகவரி விரைவில்', ask: 'வாட்ஸ்அப்பில் கேளுங்க', askText: 'வணக்கம், உங்கள் {area} பற்றி தெரிஞ்சுக்கணும்.\n(web: showroom · தமிழ்)', main: 'முதன்மை ஷோரூம்' }
};
