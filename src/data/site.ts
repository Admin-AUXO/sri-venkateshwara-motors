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
  areas: ['Anekal', 'Chandapura', 'Attibele', 'Jigani', 'Bommasandra', 'Sarjapura', 'Hebbagodi', 'Thali', 'Hosur border villages'],
  areasLocal: {
    kn: ['ಆನೇಕಲ್', 'ಚಂದಾಪುರ', 'ಅತ್ತಿಬೆಲೆ', 'ಜಿಗಣಿ', 'ಬೊಮ್ಮಸಂದ್ರ', 'ಸರ್ಜಾಪುರ', 'ಹೆಬ್ಬಗೋಡಿ', 'ತಳಿ', 'ಹೊಸೂರು ಗಡಿ ಹಳ್ಳಿಗಳು'],
    ta: ['ஆனேக்கல்', 'சந்தாபுரா', 'அத்திப்பள்ளி', 'ஜிகனி', 'பொம்மசந்திரா', 'சர்ஜாபுரா', 'ஹெப்பகோடி', 'தளி', 'ஓசூர் எல்லைக் கிராமங்கள்']
  }
};

export const telHref = `tel:${site.phoneE164}`;

export const waHref = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
