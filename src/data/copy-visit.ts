export const visitCopy: Record<'en' | 'kn' | 'ta', {
  details: string;
  mapOpen: string;
  branchTitle: string;
  branchDesc: string;
  branchLead: string;
  moreTitle: string;
  modelsTitle: string;
  serviceLine: string;
  all: string;
  langLabel: string;
  askBranch: string;
  askMore: string;
}> = {
  en: {
    details: 'Showroom page',
    mapOpen: 'Open in Google Maps',
    branchTitle: 'Sri Venkateshwara Motors, {area} | TVS Showroom & Service',
    branchDesc: 'Sri Venkateshwara Motors in {area}, Karnataka: TVS two-wheelers and service. Address, hours, directions, call and WhatsApp.',
    branchLead: 'TVS showroom, {area}',
    moreTitle: 'Before you visit',
    modelsTitle: 'Popular TVS models at {area}',
    serviceLine: 'Service and repairs for your TVS. Book on WhatsApp and we confirm a time.',
    all: 'All showrooms',
    langLabel: 'Language',
    askBranch: 'Hi, I plan to visit your {area} showroom.\n(web: showroom page)',
    askMore: "Hi, I'd like to know about your other showrooms.\n(web: showroom)"
  },
  kn: {
    details: 'ಶೋರೂಂ ಪುಟ',
    mapOpen: 'Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ',
    branchTitle: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್, {area} | TVS ಶೋರೂಂ ಮತ್ತು ಸರ್ವಿಸ್',
    branchDesc: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್, {area}, ಕರ್ನಾಟಕದಲ್ಲಿ TVS ಶೋರೂಂ. ವಿಳಾಸ, ಸಮಯ, ದಾರಿ, ಕರೆ ಮತ್ತು ವಾಟ್ಸಾಪ್.',
    branchLead: 'TVS ಶೋರೂಂ, {area}',
    moreTitle: 'ಬರುವ ಮುನ್ನ',
    modelsTitle: '{area}ನಲ್ಲಿ ಜನಪ್ರಿಯ TVS ಮಾಡೆಲ್‌ಗಳು',
    serviceLine: 'ನಿಮ್ಮ TVS ಸರ್ವಿಸ್ ಮತ್ತು ರಿಪೇರಿ. ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ, ಸಮಯ ಕನ್ಫರ್ಮ್ ಮಾಡುತ್ತೇವೆ.',
    all: 'ಎಲ್ಲಾ ಶೋರೂಂಗಳು',
    langLabel: 'ಭಾಷೆ',
    askBranch: 'ನಮಸ್ಕಾರ, ನಿಮ್ಮ {area} ಶೋರೂಂಗೆ ಬರಬೇಕು.\n(web: showroom page · ಕನ್ನಡ)',
    askMore: 'ನಮಸ್ಕಾರ, ನಿಮ್ಮ ಬೇರೆ ಶೋರೂಂಗಳ ಬಗ್ಗೆ ತಿಳಿಯಬೇಕು.\n(web: showroom · ಕನ್ನಡ)'
  },
  ta: {
    details: 'ஷோரூம் பக்கம்',
    mapOpen: 'Google Maps-ல் திற',
    branchTitle: 'ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ், {area} | TVS ஷோரூம் & சர்வீஸ்',
    branchDesc: 'ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ், {area}, கர்நாடகாவில் TVS ஷோரூம். முகவரி, நேரம், வழி, அழைப்பு, வாட்ஸ்அப்.',
    branchLead: 'TVS ஷோரூம், {area}',
    moreTitle: 'வருவதற்கு முன்',
    modelsTitle: '{area}-ல பிரபலமான TVS மாடல்கள்',
    serviceLine: 'உங்க TVS-க்கு சர்வீஸ், ரிப்பேர். வாட்ஸ்அப்பில் புக் பண்ணுங்க, நேரம் கன்ஃபர்ம் பண்ணுவோம்.',
    all: 'எல்லா ஷோரூம்களும்',
    langLabel: 'மொழி',
    askBranch: 'வணக்கம், உங்கள் {area} ஷோரூமுக்கு வரணும்.\n(web: showroom page · தமிழ்)',
    askMore: 'வணக்கம், உங்கள் மற்ற ஷோரூம்கள் பற்றி தெரிஞ்சுக்கணும்.\n(web: showroom · தமிழ்)'
  }
};

export const branchPath = (lang: 'en' | 'kn' | 'ta', id: string) => (lang === 'en' ? `/showrooms/${id}/` : `/${lang}/showrooms/${id}/`);

export type TvsSeg = 'showrooms' | 'after-you-choose' | 'service';

export const tvsPath = (lang: 'en' | 'kn' | 'ta', seg: TvsSeg) => `${lang === 'en' ? '' : `/${lang}`}/${seg}/`;

export const hubCopy: Record<'en' | 'kn' | 'ta', { title: string; tvsKind: string; shops: string; after: string; service: string }> = {
  en: { title: 'Visit, buy, service', tvsKind: 'New TVS and service', shops: 'Showroom details and map', after: 'Every step, with papers', service: 'Service and first year' },
  kn: { title: 'ಭೇಟಿ, ಖರೀದಿ, ಸರ್ವಿಸ್', tvsKind: 'ಹೊಸ TVS, ಸರ್ವಿಸ್', shops: 'ಶೋರೂಂ ವಿವರ, ನಕ್ಷೆ', after: 'ಎಲ್ಲಾ ಹಂತಗಳು, ಪೇಪರ್ಸ್ ಸಹಿತ', service: 'ಸರ್ವಿಸ್, ಮೊದಲ ವರ್ಷ' },
  ta: { title: 'வருகை, வாங்குதல், சர்வீஸ்', tvsKind: 'புது TVS, சர்வீஸ்', shops: 'ஷோரூம் விவரம், வரைபடம்', after: 'எல்லா படிகளும், பேப்பரோடு', service: 'சர்வீஸ், முதல் வருடம்' }
};

export const routeCopy: Record<'en' | 'kn' | 'ta', { road: string; north: string; south: string; east: string; trust: string; tvs: string; km: string; gap: string; open: string }> = {
  en: { road: 'Chandapura–Anekal Road', north: 'Chandapura', south: 'Anekal town', east: 'Hosur', trust: 'Trust · second-hand', tvs: 'TVS showroom', km: '1 km', gap: '2 km', open: 'Open in Google Maps' },
  kn: { road: 'ಚಂದಾಪುರ ರಸ್ತೆ', north: 'ಚಂದಾಪುರ', south: 'ಆನೇಕಲ್ ಪಟ್ಟಣ', east: 'ಹೊಸೂರು', trust: 'ಟ್ರಸ್ಟ್', tvs: 'TVS ಶೋರೂಂ', km: '1 ಕಿಮೀ', gap: '2 ಕಿಮೀ', open: 'Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ' },
  ta: { road: 'சந்தாபுரா ரோடு', north: 'சந்தாபுரா', south: 'ஆனேக்கல் நகரம்', east: 'ஓசூர்', trust: 'டிரஸ்ட்', tvs: 'TVS ஷோரூம்', km: '1 கிமீ', gap: '2 கிமீ', open: 'Google Maps-ல் திறக்க' }
};

export const pageMeta: Record<'en' | 'kn' | 'ta', Record<TvsSeg, string>> = {
  en: {
    showrooms: 'Both showrooms in Anekal: the TVS showroom on Anekal–Hosur Road and Trust Sri Venkateshwara Motors for second-hand bikes. Hours, map and directions.',
    'after-you-choose': 'Every step after you choose a TVS in Anekal: test ride, price and finance, booking, papers, delivery day and number plate, with what to bring.',
    service: 'TVS service and repairs in Anekal: book on WhatsApp, the roadside helpline, and what your first year of service looks like.'
  },
  kn: {
    showrooms: 'ಆನೇಕಲ್‌ನ ಎರಡು ಶೋರೂಂಗಳು: ಆನೇಕಲ್–ಹೊಸೂರು ರಸ್ತೆಯ TVS ಶೋರೂಂ ಮತ್ತು ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್‌ಗೆ ಟ್ರಸ್ಟ್ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್. ಸಮಯ, ನಕ್ಷೆ, ದಾರಿ.',
    'after-you-choose': 'ಆನೇಕಲ್‌ನಲ್ಲಿ TVS ಆರಿಸಿದ ನಂತರದ ಎಲ್ಲಾ ಹಂತ: ಟೆಸ್ಟ್ ರೈಡ್, ಬೆಲೆ, ಫೈನಾನ್ಸ್, ಬುಕಿಂಗ್, ದಾಖಲೆ, ಡೆಲಿವರಿ, ನಂಬರ್ ಪ್ಲೇಟ್.',
    service: 'ಆನೇಕಲ್‌ನಲ್ಲಿ TVS ಸರ್ವಿಸ್, ರಿಪೇರಿ: ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ, ರೋಡ್‌ಸೈಡ್ ಸಹಾಯವಾಣಿ, ಮೊದಲ ವರ್ಷದ ಸರ್ವಿಸ್.'
  },
  ta: {
    showrooms: 'ஆனேக்கலில் இரண்டு ஷோரூம்கள்: ஆனேக்கல்–ஓசூர் ரோடு TVS ஷோரூம், செகண்ட் ஹேண்டுக்கு டிரஸ்ட் ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ். நேரம், வரைபடம், வழி.',
    'after-you-choose': 'ஆனேக்கலில் TVS தேர்ந்தெடுத்த பின் எல்லா படிகளும்: டெஸ்ட் ரைடு, விலை, ஃபைனான்ஸ், புக்கிங், ஆவணம், டெலிவரி, நம்பர் பிளேட்.',
    service: 'ஆனேக்கலில் TVS சர்வீஸ், ரிப்பேர்: வாட்ஸ்அப்பில் புக் பண்ணுங்க, ரோடுசைடு ஹெல்ப்லைன், முதல் வருட சர்வீஸ்.'
  }
};
