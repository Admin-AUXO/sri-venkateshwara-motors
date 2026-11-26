export const visitCopy: Record<'en' | 'kn' | 'ta', {
  details: string;
  mapOpen: string;
  branchTitle: string;
  branchDesc: string;
  branchLead: string;
  moreTitle: string;
  all: string;
  langLabel: string;
  askBranch: string;
}> = {
  en: {
    details: 'Showroom page',
    mapOpen: 'Open in Google Maps',
    branchTitle: 'Sri Venkateshwara Motors, {area} | TVS two-wheelers',
    branchDesc: 'Sri Venkateshwara Motors in {area}, Karnataka: TVS two-wheelers and service. Address, hours, directions, call and WhatsApp.',
    branchLead: 'TVS showroom, {area}',
    moreTitle: 'Before you visit',
    all: 'All showrooms',
    langLabel: 'Language',
    askBranch: 'Hi, I plan to visit your {area} showroom.\n(web: showroom page)'
  },
  kn: {
    details: 'ಶೋರೂಂ ಪುಟ',
    mapOpen: 'Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ',
    branchTitle: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್, {area} | TVS ಟೂ-ವೀಲರ್',
    branchDesc: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್, {area}, ಕರ್ನಾಟಕದಲ್ಲಿ TVS ಶೋರೂಂ. ವಿಳಾಸ, ಸಮಯ, ದಾರಿ, ಕರೆ ಮತ್ತು ವಾಟ್ಸಾಪ್.',
    branchLead: 'TVS ಶೋರೂಂ, {area}',
    moreTitle: 'ಬರುವ ಮುನ್ನ',
    all: 'ಎಲ್ಲಾ ಶೋರೂಂಗಳು',
    langLabel: 'ಭಾಷೆ',
    askBranch: 'ನಮಸ್ಕಾರ, ನಿಮ್ಮ {area} ಶೋರೂಂಗೆ ಬರಬೇಕು.\n(web: showroom page · ಕನ್ನಡ)'
  },
  ta: {
    details: 'ஷோரூம் பக்கம்',
    mapOpen: 'Google Maps-ல் திற',
    branchTitle: 'ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ், {area} | TVS டூ-வீலர்',
    branchDesc: 'ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ், {area}, கர்நாடகாவில் TVS ஷோரூம். முகவரி, நேரம், வழி, அழைப்பு, வாட்ஸ்அப்.',
    branchLead: 'TVS ஷோரூம், {area}',
    moreTitle: 'வருவதற்கு முன்',
    all: 'எல்லா ஷோரூம்களும்',
    langLabel: 'மொழி',
    askBranch: 'வணக்கம், உங்கள் {area} ஷோரூமுக்கு வரணும்.\n(web: showroom page · தமிழ்)'
  }
};

export const branchPath = (lang: 'en' | 'kn' | 'ta', id: string) => (lang === 'en' ? `/showrooms/${id}/` : `/${lang}/showrooms/${id}/`);
