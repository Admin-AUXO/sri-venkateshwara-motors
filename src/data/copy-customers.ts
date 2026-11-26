type L = 'en' | 'kn' | 'ta';

export const customersCopy: Record<
  L,
  { title: string; lede: string; sample: string; photoLabel: string; more: string; less: string; reviews: string; send: string; photoAlt: string; railLabel: string; wa: string }
> = {
  en: {
    title: 'New riders, new stories',
    lede: 'Real handovers from our showrooms, shared with each rider’s permission.',
    sample: 'Sample',
    photoLabel: 'Customer photo',
    more: 'See more',
    less: 'Show fewer',
    reviews: 'Read reviews on Google',
    send: 'Bought from us? Send your delivery photo',
    photoAlt: '{name} with a new TVS {model}',
    railLabel: 'Customer photos, scroll sideways',
    wa: "Hi, I bought my TVS from Sri Venkateshwara Motors and I'd like to share my delivery photo.\nModel:\nMonth:\nOK to show my first name and town on the website? Yes / No\n(web: customers)"
  },
  kn: {
    title: 'ಹೊಸ ಸವಾರರು, ಹೊಸ ಕಥೆಗಳು',
    lede: 'ನಮ್ಮ ಶೋರೂಂಗಳಲ್ಲಿ ನಡೆದ ನಿಜವಾದ ಡೆಲಿವರಿಗಳು. ಪ್ರತಿ ಗ್ರಾಹಕರ ಒಪ್ಪಿಗೆಯೊಂದಿಗೆ ಹಂಚಿಕೊಂಡಿದ್ದೇವೆ.',
    sample: 'ಮಾದರಿ',
    photoLabel: 'ಗ್ರಾಹಕರ ಫೋಟೋ',
    more: 'ಇನ್ನಷ್ಟು ನೋಡಿ',
    less: 'ಕಡಿಮೆ ತೋರಿಸಿ',
    reviews: 'Google ನಲ್ಲಿ ವಿಮರ್ಶೆಗಳನ್ನು ಓದಿ',
    send: 'ನಮ್ಮಲ್ಲಿ ತಗೊಂಡಿದ್ದೀರಾ? ಡೆಲಿವರಿ ಫೋಟೋ ಕಳಿಸಿ',
    photoAlt: '{name}, ಹೊಸ TVS {model} ಜೊತೆ',
    railLabel: 'ಗ್ರಾಹಕರ ಫೋಟೋಗಳು, ಪಕ್ಕಕ್ಕೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ',
    wa: 'ನಮಸ್ಕಾರ, ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್‌ನಲ್ಲಿ ಟಿವಿಎಸ್ ತಗೊಂಡಿದ್ದೇನೆ. ಡೆಲಿವರಿ ಫೋಟೋ ಕಳಿಸಬೇಕು.\nಮಾಡೆಲ್:\nತಿಂಗಳು:\nವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನನ್ನ ಮೊದಲ ಹೆಸರು, ಊರು ತೋರಿಸಬಹುದಾ? ಹೌದು / ಇಲ್ಲ\n(web: customers · ಕನ್ನಡ)'
  },
  ta: {
    title: 'புது ரைடர்கள், புது கதைகள்',
    lede: 'எங்கள் ஷோரூம்களில் நடந்த உண்மையான டெலிவரிகள். ஒவ்வொருவரின் அனுமதியோட பகிர்ந்திருக்கோம்.',
    sample: 'மாதிரி',
    photoLabel: 'வாடிக்கையாளர் புகைப்படம்',
    more: 'மேலும் பாருங்க',
    less: 'குறைவாக காட்டு',
    reviews: 'Google-ல் விமர்சனங்களை படியுங்க',
    send: 'எங்ககிட்ட வாங்கினீங்களா? டெலிவரி போட்டோ அனுப்புங்க',
    photoAlt: '{name}, புது TVS {model} உடன்',
    railLabel: 'வாடிக்கையாளர் புகைப்படங்கள், பக்கவாட்டில் நகர்த்துங்க',
    wa: 'வணக்கம், ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ்ல டிவிஎஸ் வாங்கினேன். டெலிவரி போட்டோ அனுப்பணும்.\nமாடல்:\nமாதம்:\nவெப்சைட்டில் என் முதல் பெயர், ஊர் காட்டலாமா? ஆமாம் / இல்லை\n(web: customers · தமிழ்)'
  }
};
