import type { Lang } from './i18n';

export type WaKey = 'hello' | 'testRide' | 'testRideAny' | 'price' | 'cardPrice' | 'emiPlan' | 'ev' | 'service' | 'delivery' | 'exchange' | 'papers';

export const waText: Record<Lang, Record<WaKey, string>> = {
  en: {
    hello: "Hi, I'm looking for a two-wheeler in Anekal. Can you help me choose?\nBudget:\nDaily use:\n(web: hello)",
    testRide: "Hi, I'd like to book a test ride for the TVS {model}.\nPreferred day:\nPreferred time:\nComing with:\n(web: test-ride)",
    testRideAny: "Hi, I'd like to book a test ride.\nModel I like:\nPreferred day:\nPreferred time:\n(web: test-ride)",
    price: 'Hi, please share the on-road price for the TVS {model} in Anekal.\nPayment: Cash / Finance\n(web: price)',
    cardPrice: 'Hi, please share on-road prices for TVS two-wheelers in Anekal. Which models do you have in stock?\n(web: price)',
    emiPlan: 'Hi, I worked out an EMI on your website for the TVS {model}.\nOn-road price: {price}\nDown payment: {down}\nMonths: {months}\nPlease share the actual EMI options.\n(web: emi)',
    ev: "Hi, I ride about {km} km a day and I'm looking at the TVS {model}.\nPreferred day for a test ride:\n(web: running-cost)",
    service: "Hi, I'd like to book a service for my TVS.\nModel and registration number:\nPreferred day:\nIssue (if any):\n(web: service)",
    delivery: "Hi, I'd like to plan delivery of my new TVS.\nModel:\nPreferred day and time:\nPlease share the documents and payment steps.\n(web: delivery)",
    exchange: "Hi, I'd like to exchange my old two-wheeler for a new TVS.\nModel: {model}\nYear: {year}\nKm: {km}\nLoan on it: {loan}\n(web: exchange)",
    papers: "Hi, I'm buying a TVS and I'm {who}. Please tell me which papers to bring.\n(web: papers)"
  },
  kn: {
    hello: 'ನಮಸ್ಕಾರ, ಆನೇಕಲ್‌ನಲ್ಲಿ ಟೂ-ವೀಲರ್ ನೋಡುತ್ತಿದ್ದೇನೆ. ಯಾವುದು ತಗೊಳ್ಳಬೇಕು ಅಂತ ಸಲಹೆ ಕೊಡುತ್ತೀರಾ?\nಬಜೆಟ್:\nದಿನದ ಬಳಕೆ:\n(web: hello · ಕನ್ನಡ)',
    testRide: 'ನಮಸ್ಕಾರ, TVS {model} ಟೆಸ್ಟ್ ರೈಡ್ ಬುಕ್ ಮಾಡಬೇಕು.\nಬೇಕಾದ ದಿನ:\nಬೇಕಾದ ಸಮಯ:\nಜೊತೆಗೆ ಬರುವವರು:\n(web: test-ride · ಕನ್ನಡ)',
    testRideAny: 'ನಮಸ್ಕಾರ, ಟೆಸ್ಟ್ ರೈಡ್ ಬುಕ್ ಮಾಡಬೇಕು.\nಇಷ್ಟವಾದ ಮಾಡೆಲ್:\nಬೇಕಾದ ದಿನ:\nಬೇಕಾದ ಸಮಯ:\n(web: test-ride · ಕನ್ನಡ)',
    price: 'ನಮಸ್ಕಾರ, ಆನೇಕಲ್‌ನಲ್ಲಿ TVS {model} ಆನ್-ರೋಡ್ ಬೆಲೆ ಹೇಳಿ.\nಪೇಮೆಂಟ್: ಕ್ಯಾಶ್ / ಫೈನಾನ್ಸ್\n(web: price · ಕನ್ನಡ)',
    cardPrice: 'ನಮಸ್ಕಾರ, ಆನೇಕಲ್‌ನಲ್ಲಿ TVS ಟೂ-ವೀಲರ್‌ಗಳ ಆನ್-ರೋಡ್ ಬೆಲೆ ಹೇಳಿ. ಯಾವ ಮಾಡೆಲ್‌ಗಳು ಸ್ಟಾಕ್‌ನಲ್ಲಿ ಇವೆ?\n(web: price · ಕನ್ನಡ)',
    emiPlan: 'ನಮಸ್ಕಾರ, ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ TVS {model}ಗೆ EMI ಲೆಕ್ಕ ಹಾಕಿದ್ದೆ.\nಆನ್-ರೋಡ್ ಬೆಲೆ: {price}\nಡೌನ್ ಪೇಮೆಂಟ್: {down}\nತಿಂಗಳುಗಳು: {months}\nಸರಿಯಾದ EMI ಆಯ್ಕೆಗಳನ್ನು ಹೇಳಿ.\n(web: emi · ಕನ್ನಡ)',
    ev: 'ನಮಸ್ಕಾರ, ನಾನು ದಿನಕ್ಕೆ ಸುಮಾರು {km} km ಓಡಿಸ್ತೀನಿ, TVS {model} ನೋಡ್ತಿದ್ದೀನಿ.\nಟೆಸ್ಟ್ ರೈಡ್‌ಗೆ ಬೇಕಾದ ದಿನ:\n(web: running-cost · ಕನ್ನಡ)',
    service: 'ನಮಸ್ಕಾರ, ನನ್ನ ಟಿವಿಎಸ್ ಸರ್ವಿಸ್ ಬುಕ್ ಮಾಡಬೇಕು.\nಮಾಡೆಲ್ ಮತ್ತು ಗಾಡಿ ನಂಬರ್:\nಬೇಕಾದ ದಿನ:\nಸಮಸ್ಯೆ (ಇದ್ದರೆ):\n(web: service · ಕನ್ನಡ)',
    delivery: 'ನಮಸ್ಕಾರ, ನನ್ನ ಹೊಸ ಟಿವಿಎಸ್ ಡೆಲಿವರಿ ಪ್ಲಾನ್ ಮಾಡಬೇಕು.\nಮಾಡೆಲ್:\nಬೇಕಾದ ದಿನ ಮತ್ತು ಸಮಯ:\nಡಾಕ್ಯುಮೆಂಟ್ಸ್, ಪೇಮೆಂಟ್ ಹೇಗೆ ಅಂತ ಹೇಳಿ.\n(web: delivery · ಕನ್ನಡ)',
    exchange: 'ನಮಸ್ಕಾರ, ಹಳೆಯ ಟೂ-ವೀಲರ್ ಕೊಟ್ಟು ಹೊಸ TVS ತಗೊಳ್ಳಬೇಕು.\nಮಾಡೆಲ್: {model}\nವರ್ಷ: {year}\nಕಿಮೀ: {km}\nಲೋನ್ ಇದೆಯಾ: {loan}\n(web: exchange · ಕನ್ನಡ)',
    papers: 'ನಮಸ್ಕಾರ, TVS ತಗೊಳ್ಳಬೇಕು, ನಾನು {who}. ಯಾವ ದಾಖಲೆ ತರಬೇಕು ಅಂತ ಹೇಳಿ.\n(web: papers · ಕನ್ನಡ)'
  },
  ta: {
    hello: 'வணக்கம், ஆனேக்கல்ல டூ-வீலர் பார்க்கிறேன். எது வாங்கலாம்னு சொல்றீங்களா?\nபட்ஜெட்:\nதினசரி பயன்பாடு:\n(web: hello · தமிழ்)',
    testRide: 'வணக்கம், TVS {model} டெஸ்ட் ரைடு புக் பண்ணணும்.\nவிரும்பும் நாள்:\nவிரும்பும் நேரம்:\nகூட வருபவர்கள்:\n(web: test-ride · தமிழ்)',
    testRideAny: 'வணக்கம், டெஸ்ட் ரைடு புக் பண்ணணும்.\nபிடித்த மாடல்:\nவிரும்பும் நாள்:\nவிரும்பும் நேரம்:\n(web: test-ride · தமிழ்)',
    price: 'வணக்கம், ஆனேக்கலில் TVS {model} ஆன்-ரோடு விலையைச் சொல்லுங்க.\nபேமெண்ட்: கேஷ் / ஃபைனான்ஸ்\n(web: price · தமிழ்)',
    cardPrice: 'வணக்கம், ஆனேக்கலில் TVS டூ-வீலர்களின் ஆன்-ரோடு விலையைச் சொல்லுங்க. எந்த மாடல்கள் ஸ்டாக்ல இருக்கு?\n(web: price · தமிழ்)',
    emiPlan: 'வணக்கம், உங்கள் வெப்சைட்டில் TVS {model}-க்கு EMI கணக்கு போட்டேன்.\nஆன்-ரோடு விலை: {price}\nடவுன் பேமெண்ட்: {down}\nமாதங்கள்: {months}\nசரியான EMI ஆப்ஷன்ஸ் சொல்லுங்க.\n(web: emi · தமிழ்)',
    ev: 'வணக்கம், நான் தினமும் சுமார் {km} km ஓட்டுறேன், TVS {model} பார்க்கிறேன்.\nடெஸ்ட் ரைடுக்கு விரும்பும் நாள்:\n(web: running-cost · தமிழ்)',
    service: 'வணக்கம், என் டிவிஎஸ்-க்கு சர்வீஸ் புக் பண்ணணும்.\nமாடல் மற்றும் வண்டி நம்பர்:\nவிரும்பும் நாள்:\nபிரச்சனை (இருந்தால்):\n(web: service · தமிழ்)',
    delivery: 'வணக்கம், என் புது டிவிஎஸ் டெலிவரியை ப்ளான் பண்ணணும்.\nமாடல்:\nவிரும்பும் நாள் மற்றும் நேரம்:\nடாக்குமெண்ட்ஸ், பேமெண்ட் எப்படின்னு சொல்லுங்க.\n(web: delivery · தமிழ்)',
    exchange: 'வணக்கம், பழைய டூ-வீலரைக் கொடுத்து புது TVS வாங்கணும்.\nமாடல்: {model}\nவருடம்: {year}\nகிமீ: {km}\nலோன் இருக்கா: {loan}\n(web: exchange · தமிழ்)',
    papers: 'வணக்கம், TVS வாங்கணும், நான் {who}. என்ன ஆவணங்கள் கொண்டு வரணும்னு சொல்லுங்க.\n(web: papers · தமிழ்)'
  }
};

export const ctaText: Record<Lang, { getPrice: string; myTestRide: string; sendPlan: string; askEv: string }> = {
  en: { getPrice: 'Get my on-⁠road price', myTestRide: 'Book my test ride', sendPlan: 'Send this plan on WhatsApp', askEv: 'Book a test ride for this model' },
  kn: { getPrice: 'ನನ್ನ ಆನ್-⁠ರೋಡ್ ಬೆಲೆ ಕೇಳಿ', myTestRide: 'ನನ್ನ ಟೆಸ್ಟ್ ರೈಡ್ ಬುಕ್ ಮಾಡಿ', sendPlan: 'ಈ ಪ್ಲಾನ್ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳಿಸಿ', askEv: 'ಈ ಮಾಡೆಲ್‌ಗೆ ಟೆಸ್ಟ್ ರೈಡ್ ಬುಕ್ ಮಾಡಿ' },
  ta: { getPrice: 'என் ஆன்-⁠ரோடு விலை கேளுங்க', myTestRide: 'என் டெஸ்ட் ரைடு புக் பண்ணுங்க', sendPlan: 'இந்த பிளானை வாட்ஸ்அப்பில் அனுப்புங்க', askEv: 'இந்த மாடலுக்கு டெஸ்ட் ரைடு புக் பண்ணுங்க' }
};
