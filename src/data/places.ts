import type { Lang } from './i18n';

export const places: { name: Record<Lang, string>; lat: number; lng: number }[] = [
  { name: { en: 'Chandapura', kn: 'ಚಂದಾಪುರ', ta: 'சந்தாபுரா' }, lat: 12.8, lng: 77.709 },
  { name: { en: 'Attibele', kn: 'ಅತ್ತಿಬೆಲೆ', ta: 'அத்திப்பள்ளி' }, lat: 12.779, lng: 77.772 },
  { name: { en: 'Jigani', kn: 'ಜಿಗಣಿ', ta: 'ஜிகனி' }, lat: 12.786, lng: 77.636 },
  { name: { en: 'Bommasandra', kn: 'ಬೊಮ್ಮಸಂದ್ರ', ta: 'பொம்மசந்திரா' }, lat: 12.817, lng: 77.695 },
  { name: { en: 'Sarjapura', kn: 'ಸರ್ಜಾಪುರ', ta: 'சர்ஜாபுரா' }, lat: 12.861, lng: 77.786 },
  { name: { en: 'Hebbagodi', kn: 'ಹೆಬ್ಬಗೋಡಿ', ta: 'ஹெப்பகோடி' }, lat: 12.836, lng: 77.664 },
  { name: { en: 'Hosur', kn: 'ಹೊಸೂರು', ta: 'ஓசூர்' }, lat: 12.7409, lng: 77.8253 }
];

export const mapCopy: Record<Lang, { title: string; body: string; from: string; note: string; here: string }> = {
  en: { title: 'Easy to reach from Anekal, Chandapura, Attibele and Hosur', body: 'On the Anekal–Hosur Road, between Anekal town and the Hosur border.', from: 'Directions from your town', note: 'Distances are straight-line and approximate. Google Maps shows the road route.', here: 'Directions from where I am' },
  kn: { title: 'ಆನೇಕಲ್, ಚಂದಾಪುರ, ಅತ್ತಿಬೆಲೆ, ಹೊಸೂರಿನಿಂದ ಸುಲಭವಾಗಿ ಬನ್ನಿ', body: 'ಆನೇಕಲ್ ಪಟ್ಟಣ ಮತ್ತು ಹೊಸೂರು ಗಡಿಯ ನಡುವೆ, ಆನೇಕಲ್–ಹೊಸೂರು ರಸ್ತೆಯಲ್ಲಿ.', from: 'ನಿಮ್ಮ ಊರಿನಿಂದ ದಾರಿ', note: 'ನೇರ ಗೆರೆಯ ಅಂದಾಜು ದೂರ. ರಸ್ತೆ ದಾರಿಯನ್ನು Google Maps ತೋರಿಸುತ್ತದೆ.', here: 'ನಾನಿರುವ ಕಡೆಯಿಂದ ದಾರಿ' },
  ta: { title: 'ஆனேக்கல், சந்தாபுரா, அத்திப்பள்ளி, ஓசூர்ல இருந்து எளிதா வரலாம்', body: 'ஆனேக்கல் நகருக்கும் ஓசூர் எல்லைக்கும் இடையே, ஆனேக்கல்–ஓசூர் சாலையில்.', from: 'உங்கள் ஊரிலிருந்து வழி', note: 'நேர்கோட்டுத் தோராய தூரம். சாலை வழியை Google Maps காட்டும்.', here: 'நான் இருக்கும் இடத்திலிருந்து வழி' }
};
