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
