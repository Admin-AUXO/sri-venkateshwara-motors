import { waUrl } from '../lib/wa';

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

export const waHref = (text: string) => waUrl(site.whatsapp, text);

type L = Record<'en' | 'kn' | 'ta', string>;

export interface Showroom {
  id: string;
  status: 'open' | 'coming-soon';
  brand: 'tvs' | 'trust';
  name: string;
  area: L;
  landmark?: L;
  geo?: { lat: number; lng: number };
  mapsUrl?: string;
  street?: string;
  phoneDisplay?: string;
  tel?: string;
  directionsUrl?: string;
}

export const showrooms: Showroom[] = [
  { id: 'anekal', status: 'open', brand: 'tvs', name: site.name, area: { en: 'Anekal', kn: 'ಆನೇಕಲ್', ta: 'ஆனேக்கல்' }, street: site.street, geo: site.geo, mapsUrl: site.mapsUrl, phoneDisplay: site.phoneDisplay, tel: telHref, directionsUrl: site.directionsUrl },
  {
    id: 'trust-anekal',
    status: 'open',
    brand: 'trust',
    name: 'Trust Sri Venkateshwara Motors',
    area: { en: 'Chandapura Road, Anekal', kn: 'ಚಂದಾಪುರ ರಸ್ತೆ, ಆನೇಕಲ್', ta: 'சந்தாபுரா ரோடு, ஆனேக்கல்' },
    landmark: { en: 'Ground floor, below the Trama Club sign', kn: 'ನೆಲ ಮಹಡಿ, ಟ್ರಾಮಾ ಕ್ಲಬ್ ಬೋರ್ಡ್ ಕೆಳಗೆ', ta: 'தரைத்தளம், டிராமா கிளப் போர்டுக்குக் கீழே' },
    street: '502/1, Chandapura–Anekal Road, Kavalahosahalli',
    geo: { lat: 12.7211908, lng: 77.7027254 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=12.7211908%2C77.7027254',
    phoneDisplay: site.phoneDisplay,
    tel: telHref,
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=12.7211908%2C77.7027254'
  },
];

export const showroomCopy: Record<'en' | 'kn' | 'ta', { title: string; body: string; soon: string; ask: string; askText: string; main: string }> = {
  en: { title: 'Two showrooms, 2 km apart', body: 'New TVS two-wheelers and service on Anekal–Hosur Road; second-hand bikes of every make at Trust Sri Venkateshwara Motors on Chandapura Road.', soon: 'Address coming soon', ask: 'Ask on WhatsApp', askText: "Hi, I'd like to know about your {area}.\n(web: showroom)", main: 'Main showroom' },
  kn: { title: 'ಎರಡು ಶೋರೂಂಗಳು, 2 ಕಿಮೀ ಅಂತರ', body: 'ಆನೇಕಲ್–ಹೊಸೂರು ರಸ್ತೆಯಲ್ಲಿ ಹೊಸ TVS ಟೂ-ವೀಲರ್, ಸರ್ವಿಸ್; ಚಂದಾಪುರ ರಸ್ತೆಯ ಟ್ರಸ್ಟ್ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್‌ನಲ್ಲಿ ಎಲ್ಲಾ ಕಂಪನಿಗಳ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಬೈಕ್.', soon: 'ವಿಳಾಸ ಶೀಘ್ರದಲ್ಲೇ', ask: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ', askText: 'ನಮಸ್ಕಾರ, ನಿಮ್ಮ {area} ಬಗ್ಗೆ ತಿಳಿಯಬೇಕು.\n(web: showroom · ಕನ್ನಡ)', main: 'ಮುಖ್ಯ ಶೋರೂಂ' },
  ta: { title: 'இரண்டு ஷோரூம்கள், 2 கிமீ இடைவெளி', body: 'ஆனேக்கல்–ஓசூர் ரோட்டில் புது TVS டூ-வீலர், சர்வீஸ்; சந்தாபுரா ரோட்டில் டிரஸ்ட் ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸில் எல்லா கம்பெனி செகண்ட் ஹேண்ட் பைக்.', soon: 'முகவரி விரைவில்', ask: 'வாட்ஸ்அப்பில் கேளுங்க', askText: 'வணக்கம், உங்கள் {area} பற்றி தெரிஞ்சுக்கணும்.\n(web: showroom · தமிழ்)', main: 'முதன்மை ஷோரூம்' }
};
