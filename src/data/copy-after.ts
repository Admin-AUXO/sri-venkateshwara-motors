type L = 'en' | 'kn' | 'ta';

export interface AfterCopy {
  timingL: string;
  bringL: string;
  nothing: string;
  timing: string[];
  docsTitle: string;
  docs: { id: string; step: number; t: string; note: string }[];
  choiceLegend: string;
  sends: string;
  papers: {
    title: string;
    legend: string;
    send: string;
    types: { id: string; label: string; who: string; items: string[] }[];
  };
  exchange: {
    title: string;
    lede: string;
    checkTitle: string;
    check: string[];
    fieldsTitle: string;
    model: string;
    modelPh: string;
    year: string;
    km: string;
    loan: string;
    yes: string;
    no: string;
    sends: string;
    cta: string;
  };
}

export const afterCopy: Record<L, AfterCopy> = {
  en: {
    timingL: 'Timing',
    bringL: 'Bring',
    nothing: 'Nothing to bring for this step.',
    timing: [
      'Pick a time with us.',
      'Ask us for the full breakup.',
      'Ask us for the date.',
      'Pick your day in the planner.',
      'We tell you when each is ready.',
      'Ask us when each is due.'
    ],
    docsTitle: 'Your documents checklist',
    docs: [
      { id: 'dl', step: 0, t: 'Driving licence', note: 'For the test ride' },
      { id: 'exchange', step: 1, t: 'Old vehicle and its RC', note: 'Only if exchanging' },
      { id: 'aadhaar', step: 2, t: 'Aadhaar', note: 'For booking' },
      { id: 'pan', step: 2, t: 'PAN', note: 'For booking' },
      { id: 'photos', step: 2, t: 'Two photos', note: 'For booking' },
      { id: 'loan', step: 2, t: 'Bank details and address proof', note: 'Only for a loan' },
      { id: 'book', step: 5, t: 'Service book', note: 'For each free service' }
    ],
    choiceLegend: 'When would you like it?',
    sends: 'Your message will say',
    papers: {
      title: 'Papers for your situation',
      legend: 'Who is buying?',
      send: 'Ask us about my papers',
      types: [
        { id: 'salaried', label: 'Salaried', who: 'salaried', items: ['Aadhaar, PAN and two photos.', 'Address proof, if it differs from your Aadhaar.', 'For a loan, the lender usually asks for recent salary slips and a bank statement.'] },
        { id: 'farmer', label: 'Farmer or self-employed', who: 'a farmer or self-employed', items: ['Aadhaar, PAN and two photos.', 'Your bank passbook or statement.', 'For a loan, self-employed buyers usually show income proof. For farmers, ask us what your lender accepts.'] },
        { id: 'student', label: 'Student', who: 'a student', items: ['Aadhaar, two photos and a driving licence.', 'A loan is usually in a parent’s or guardian’s name. Ask us whether they need to come along.', 'Bring their ID and bank details too.'] },
        { id: 'hosur', label: 'Near Hosur', who: 'from the Tamil Nadu side near Hosur', items: ['Karnataka registration usually needs a Karnataka address proof. Ask us before you travel.', 'Aadhaar, PAN and two photos, as usual.', 'Message us first so we can check your case.'] },
        { id: 'cash', label: 'Paying cash', who: 'paying cash', items: ['Aadhaar, PAN and two photos.', 'Address proof, if it differs from your Aadhaar.', 'Ask us for the full on-road breakup and how payment is taken.'] },
        { id: 'loan', label: 'Taking a loan', who: 'taking a loan', items: ['Aadhaar, PAN, two photos, address proof and bank details.', 'The lender decides what else it needs, such as income proof.', 'Ask us what your lender is likely to ask before you come.'] }
      ]
    },
    exchange: {
      title: 'Exchange your old two-wheeler',
      lede: 'Tell us about your old vehicle on WhatsApp. We do not name a value by message. Ask us whether we can take it in exchange.',
      checkTitle: 'Bring with the vehicle',
      check: ['Original RC.', 'Insurance papers and PUC.', 'A loan clearance letter (NOC), if it is still under a loan.', 'Ownership transfer is usually done with Forms 29 and 30. Ask us who files them, and get it in writing.'],
      fieldsTitle: 'Your old vehicle',
      model: 'Make and model',
      modelPh: 'For example Splendor',
      year: 'Year',
      km: 'Km ridden',
      loan: 'Loan on it?',
      yes: 'Yes',
      no: 'No',
      sends: 'Your message will say',
      cta: 'Send on WhatsApp'
    }
  },
  kn: {
    timingL: 'ಸಮಯ',
    bringL: 'ತರಬೇಕಾದದ್ದು',
    nothing: 'ಈ ಹಂತಕ್ಕೆ ಏನೂ ತರುವುದು ಬೇಡ.',
    timing: [
      'ಟೈಮ್ ನಮ್ಮ ಜೊತೆ ಫಿಕ್ಸ್ ಮಾಡಿ.',
      'ಪೂರ್ತಿ ಲೆಕ್ಕ ನಮ್ಮನ್ನು ಕೇಳಿ.',
      'ದಿನ ಯಾವುದು ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ.',
      'ಪ್ಲಾನರ್‌ನಲ್ಲಿ ನಿಮ್ಮ ದಿನ ಆರಿಸಿ.',
      'ಯಾವಾಗ ರೆಡಿ ಅಂತ ನಾವು ಹೇಳುತ್ತೇವೆ.',
      'ಯಾವಾಗ ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ.'
    ],
    docsTitle: 'ನಿಮ್ಮ ದಾಖಲೆಗಳ ಪಟ್ಟಿ',
    docs: [
      { id: 'dl', step: 0, t: 'ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್', note: 'ಟೆಸ್ಟ್ ರೈಡ್‌ಗೆ' },
      { id: 'exchange', step: 1, t: 'ಹಳೆಯ ಗಾಡಿ ಮತ್ತು RC', note: 'ಎಕ್ಸ್‌ಚೇಂಜ್ ಇದ್ದರೆ ಮಾತ್ರ' },
      { id: 'aadhaar', step: 2, t: 'ಆಧಾರ್', note: 'ಬುಕಿಂಗ್‌ಗೆ' },
      { id: 'pan', step: 2, t: 'PAN', note: 'ಬುಕಿಂಗ್‌ಗೆ' },
      { id: 'photos', step: 2, t: 'ಎರಡು ಫೋಟೋ', note: 'ಬುಕಿಂಗ್‌ಗೆ' },
      { id: 'loan', step: 2, t: 'ಬ್ಯಾಂಕ್ ವಿವರ, ವಿಳಾಸ ಪುರಾವೆ', note: 'ಲೋನ್ ಇದ್ದರೆ ಮಾತ್ರ' },
      { id: 'book', step: 5, t: 'ಸರ್ವಿಸ್ ಬುಕ್', note: 'ಪ್ರತಿ ಫ್ರೀ ಸರ್ವಿಸ್‌ಗೆ' }
    ],
    choiceLegend: 'ಯಾವಾಗ ಬೇಕು?',
    sends: 'ನಿಮ್ಮ ಮೆಸೇಜ್‌ನಲ್ಲಿ ಹೀಗಿರುತ್ತದೆ',
    papers: {
      title: 'ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ದಾಖಲೆಗಳು',
      legend: 'ಯಾರು ತಗೊಳ್ತಿದ್ದೀರಿ?',
      send: 'ನನ್ನ ದಾಖಲೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ',
      types: [
        { id: 'salaried', label: 'ಸಂಬಳದ ಕೆಲಸ', who: 'ಸಂಬಳದ ಕೆಲಸದಲ್ಲಿ ಇದ್ದೇನೆ', items: ['ಆಧಾರ್, PAN ಮತ್ತು ಎರಡು ಫೋಟೋ.', 'ಆಧಾರ್ ವಿಳಾಸ ಬೇರೆ ಇದ್ದರೆ ವಿಳಾಸ ಪುರಾವೆ.', 'ಲೋನ್‌ಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಇತ್ತೀಚಿನ ಸ್ಯಾಲರಿ ಸ್ಲಿಪ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್ ಕೇಳುತ್ತಾರೆ.'] },
        { id: 'farmer', label: 'ರೈತ ಅಥವಾ ಸ್ವಂತ ಉದ್ಯೋಗ', who: 'ರೈತ ಅಥವಾ ಸ್ವಂತ ಉದ್ಯೋಗ ಮಾಡುತ್ತೇನೆ', items: ['ಆಧಾರ್, PAN ಮತ್ತು ಎರಡು ಫೋಟೋ.', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಅಥವಾ ಸ್ಟೇಟ್‌ಮೆಂಟ್.', 'ಲೋನ್‌ಗೆ ಸ್ವಂತ ಉದ್ಯೋಗದವರು ಸಾಮಾನ್ಯವಾಗಿ ಆದಾಯದ ಪುರಾವೆ ತೋರಿಸುತ್ತಾರೆ. ರೈತರಿಗೆ ಯಾವುದು ನಡೆಯುತ್ತದೆ ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ.'] },
        { id: 'student', label: 'ವಿದ್ಯಾರ್ಥಿ', who: 'ವಿದ್ಯಾರ್ಥಿ', items: ['ಆಧಾರ್, ಎರಡು ಫೋಟೋ ಮತ್ತು ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್.', 'ಲೋನ್ ಸಾಮಾನ್ಯವಾಗಿ ತಂದೆ-ತಾಯಿ ಅಥವಾ ಪಾಲಕರ ಹೆಸರಿನಲ್ಲಿ ಇರುತ್ತದೆ. ಅವರು ಜೊತೆಗೆ ಬರಬೇಕಾ ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ.', 'ಅವರ ಐಡಿ, ಬ್ಯಾಂಕ್ ವಿವರವೂ ತನ್ನಿ.'] },
        { id: 'hosur', label: 'ಹೊಸೂರು ಕಡೆ', who: 'ಹೊಸೂರು ಕಡೆಯ ತಮಿಳುನಾಡಿನವನು', items: ['ಕರ್ನಾಟಕದಲ್ಲಿ ರಿಜಿಸ್ಟ್ರೇಶನ್‌ಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಕರ್ನಾಟಕದ ವಿಳಾಸ ಪುರಾವೆ ಬೇಕು. ಬರುವ ಮುಂಚೆ ನಮ್ಮನ್ನು ಕೇಳಿ.', 'ಎಂದಿನಂತೆ ಆಧಾರ್, PAN ಮತ್ತು ಎರಡು ಫೋಟೋ.', 'ಮೊದಲು ಮೆಸೇಜ್ ಮಾಡಿ, ನಿಮ್ಮ ಕೇಸ್ ನಾವು ನೋಡುತ್ತೇವೆ.'] },
        { id: 'cash', label: 'ಕ್ಯಾಶ್', who: 'ಕ್ಯಾಶ್ ಕೊಟ್ಟು ತಗೊಳ್ತೇನೆ', items: ['ಆಧಾರ್, PAN ಮತ್ತು ಎರಡು ಫೋಟೋ.', 'ಆಧಾರ್ ವಿಳಾಸ ಬೇರೆ ಇದ್ದರೆ ವಿಳಾಸ ಪುರಾವೆ.', 'ಪೂರ್ತಿ ಆನ್-ರೋಡ್ ಲೆಕ್ಕ, ಪೇಮೆಂಟ್ ಹೇಗೆ ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ.'] },
        { id: 'loan', label: 'ಲೋನ್', who: 'ಲೋನ್‌ನಲ್ಲಿ ತಗೊಳ್ತೇನೆ', items: ['ಆಧಾರ್, PAN, ಎರಡು ಫೋಟೋ, ವಿಳಾಸ ಪುರಾವೆ, ಬ್ಯಾಂಕ್ ವಿವರ.', 'ಆದಾಯದ ಪುರಾವೆ ಥರದ ಬೇರೆ ಏನು ಬೇಕು ಅಂತ ಲೋನ್ ಕೊಡುವವರು ತೀರ್ಮಾನಿಸುತ್ತಾರೆ.', 'ಬರುವ ಮುಂಚೆ ಅವರು ಏನು ಕೇಳಬಹುದು ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ.'] }
      ]
    },
    exchange: {
      title: 'ಹಳೆಯ ಟೂ-ವೀಲರ್ ಎಕ್ಸ್‌ಚೇಂಜ್',
      lede: 'ಹಳೆಯ ಗಾಡಿಯ ವಿವರ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಹೇಳಿ. ಮೆಸೇಜ್‌ನಲ್ಲಿ ಬೆಲೆ ಹೇಳುವುದಿಲ್ಲ. ಎಕ್ಸ್‌ಚೇಂಜ್‌ಗೆ ತಗೊಳ್ತೀರಾ ಅಂತ ನಮ್ಮನ್ನು ಕೇಳಿ.',
      checkTitle: 'ಗಾಡಿಯ ಜೊತೆ ತರಬೇಕಾದದ್ದು',
      check: ['ಒರಿಜಿನಲ್ RC.', 'ಇನ್ಶೂರೆನ್ಸ್ ಪೇಪರ್, PUC.', 'ಇನ್ನೂ ಲೋನ್‌ನಲ್ಲಿ ಇದ್ದರೆ ಲೋನ್ ಕ್ಲಿಯರೆನ್ಸ್ ಪತ್ರ (NOC).', 'ಮಾಲೀಕತ್ವ ವರ್ಗಾವಣೆ ಸಾಮಾನ್ಯವಾಗಿ ಫಾರ್ಮ್ 29, 30 ಮೂಲಕ ಆಗುತ್ತದೆ. ಯಾರು ಫೈಲ್ ಮಾಡುತ್ತಾರೆ ಅಂತ ಕೇಳಿ, ಬರವಣಿಗೆಯಲ್ಲಿ ತಗೊಳ್ಳಿ.'],
      fieldsTitle: 'ನಿಮ್ಮ ಹಳೆಯ ಗಾಡಿ',
      model: 'ಕಂಪನಿ ಮತ್ತು ಮಾಡೆಲ್',
      modelPh: 'ಉದಾಹರಣೆಗೆ ಸ್ಪ್ಲೆಂಡರ್',
      year: 'ವರ್ಷ',
      km: 'ಓಡಿದ ಕಿಮೀ',
      loan: 'ಲೋನ್ ಇದೆಯಾ?',
      yes: 'ಹೌದು',
      no: 'ಇಲ್ಲ',
      sends: 'ನಿಮ್ಮ ಮೆಸೇಜ್‌ನಲ್ಲಿ ಹೀಗಿರುತ್ತದೆ',
      cta: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳಿಸಿ'
    }
  },
  ta: {
    timingL: 'நேரம்',
    bringL: 'கொண்டு வர வேண்டியவை',
    nothing: 'இந்தப் படிக்கு எதுவும் கொண்டு வர வேண்டாம்.',
    timing: [
      'டைமை எங்ககூட முடிவு பண்ணுங்க.',
      'முழு கணக்கை எங்ககிட்ட கேளுங்க.',
      'எந்த நாள்னு எங்ககிட்ட கேளுங்க.',
      'ப்ளானர்ல உங்க நாளைத் தேர்ந்தெடுங்க.',
      'எப்போ ரெடின்னு நாங்க சொல்றோம்.',
      'எப்போன்னு எங்ககிட்ட கேளுங்க.'
    ],
    docsTitle: 'உங்க ஆவணங்கள் பட்டியல்',
    docs: [
      { id: 'dl', step: 0, t: 'டிரைவிங் லைசென்ஸ்', note: 'டெஸ்ட் ரைடுக்கு' },
      { id: 'exchange', step: 1, t: 'பழைய வண்டி மற்றும் RC', note: 'எக்ஸ்சேஞ்ச் என்றால் மட்டும்' },
      { id: 'aadhaar', step: 2, t: 'ஆதார்', note: 'புக்கிங்குக்கு' },
      { id: 'pan', step: 2, t: 'PAN', note: 'புக்கிங்குக்கு' },
      { id: 'photos', step: 2, t: 'இரண்டு போட்டோ', note: 'புக்கிங்குக்கு' },
      { id: 'loan', step: 2, t: 'பேங்க் விவரம், முகவரி சான்று', note: 'லோன் என்றால் மட்டும்' },
      { id: 'book', step: 5, t: 'சர்வீஸ் புக்', note: 'ஒவ்வொரு ஃப்ரீ சர்வீஸுக்கும்' }
    ],
    choiceLegend: 'எப்போ வேணும்?',
    sends: 'உங்க மெசேஜில் இப்படி இருக்கும்',
    papers: {
      title: 'உங்க சூழ்நிலைக்கான ஆவணங்கள்',
      legend: 'யார் வாங்குறீங்க?',
      send: 'என் ஆவணங்கள் பத்தி கேளுங்க',
      types: [
        { id: 'salaried', label: 'சம்பளம் வாங்குபவர்', who: 'சம்பளத்துக்கு வேலை பார்க்கிறேன்', items: ['ஆதார், PAN, இரண்டு போட்டோ.', 'ஆதார் முகவரி வேறயா இருந்தா முகவரி சான்று.', 'லோனுக்கு பொதுவா சமீபத்திய சம்பள சீட்டும் பேங்க் ஸ்டேட்மெண்டும் கேட்பாங்க.'] },
        { id: 'farmer', label: 'விவசாயி அல்லது சுயதொழில்', who: 'விவசாயி அல்லது சுயதொழில் செய்றேன்', items: ['ஆதார், PAN, இரண்டு போட்டோ.', 'பேங்க் பாஸ்புக் அல்லது ஸ்டேட்மெண்ட்.', 'லோனுக்கு சுயதொழில் செய்றவங்க பொதுவா வருமான சான்று காட்டுவாங்க. விவசாயிகளுக்கு எது ஏத்துப்பாங்கன்னு எங்ககிட்ட கேளுங்க.'] },
        { id: 'student', label: 'மாணவர்', who: 'மாணவன்', items: ['ஆதார், இரண்டு போட்டோ, டிரைவிங் லைசென்ஸ்.', 'லோன் பொதுவா அப்பா, அம்மா அல்லது பாதுகாவலர் பெயரில் இருக்கும். அவங்களும் வரணுமான்னு எங்ககிட்ட கேளுங்க.', 'அவங்க ஐடி, பேங்க் விவரமும் கொண்டு வாங்க.'] },
        { id: 'hosur', label: 'ஓசூர் பக்கம்', who: 'ஓசூர் பக்கம் தமிழ்நாட்டுல இருந்து வர்றேன்', items: ['கர்நாடகாவில் ரெஜிஸ்ட்ரேஷனுக்கு பொதுவா கர்நாடக முகவரி சான்று வேணும். வர்றதுக்கு முன்னாடி எங்ககிட்ட கேளுங்க.', 'வழக்கம்போல ஆதார், PAN, இரண்டு போட்டோ.', 'முதல்ல மெசேஜ் பண்ணுங்க, உங்க கேஸை நாங்க பார்க்கிறோம்.'] },
        { id: 'cash', label: 'கேஷ்', who: 'கேஷ் கொடுத்து வாங்குறேன்', items: ['ஆதார், PAN, இரண்டு போட்டோ.', 'ஆதார் முகவரி வேறயா இருந்தா முகவரி சான்று.', 'முழு ஆன்-ரோடு கணக்கு, பேமெண்ட் எப்படின்னு எங்ககிட்ட கேளுங்க.'] },
        { id: 'loan', label: 'லோன்', who: 'லோன்ல வாங்குறேன்', items: ['ஆதார், PAN, இரண்டு போட்டோ, முகவரி சான்று, பேங்க் விவரம்.', 'வருமான சான்று மாதிரி வேற என்ன வேணும்னு லோன் தர்றவங்க முடிவு பண்ணுவாங்க.', 'வர்றதுக்கு முன்னாடி அவங்க என்ன கேட்பாங்கன்னு எங்ககிட்ட கேளுங்க.'] }
      ]
    },
    exchange: {
      title: 'பழைய டூ-வீலர் எக்ஸ்சேஞ்ச்',
      lede: 'பழைய வண்டி விவரத்தை வாட்ஸ்அப்பில் சொல்லுங்க. மெசேஜில் விலை சொல்ல மாட்டோம். எக்ஸ்சேஞ்சுக்கு எடுத்துக்குவோமான்னு எங்ககிட்ட கேளுங்க.',
      checkTitle: 'வண்டியோட கொண்டு வர வேண்டியவை',
      check: ['ஒரிஜினல் RC.', 'இன்சூரன்ஸ் பேப்பர், PUC.', 'இன்னும் லோன்ல இருந்தா லோன் கிளியரன்ஸ் கடிதம் (NOC).', 'உரிமை மாற்றம் பொதுவா படிவம் 29, 30 மூலம் நடக்கும். யார் பைல் பண்ணுவாங்கன்னு கேட்டு, எழுத்துல வாங்கிக்கோங்க.'],
      fieldsTitle: 'உங்க பழைய வண்டி',
      model: 'கம்பெனி, மாடல்',
      modelPh: 'உதாரணம் ஸ்ப்ளெண்டர்',
      year: 'வருடம்',
      km: 'ஓடிய கிமீ',
      loan: 'லோன் இருக்கா?',
      yes: 'ஆமாம்',
      no: 'இல்லை',
      sends: 'உங்க மெசேஜில் இப்படி இருக்கும்',
      cta: 'வாட்ஸ்அப்பில் அனுப்புங்க'
    }
  }
};

export const serviceCopy: Record<L, {
  sendTitle: string;
  sendItems: { t: string; d: string }[];
  helpline: string;
  helplineNote: string;
  photo: string;
}> = {
  en: {
    sendTitle: 'Send us three things',
    sendItems: [
      { t: 'Your model', d: 'For example Jupiter or Raider' },
      { t: 'Registration number', d: 'As on your number plate' },
      { t: 'A preferred day', d: 'Ask us to confirm the time' }
    ],
    helpline: 'TVS roadside helpline',
    helplineNote: 'Run by TVS, for when the vehicle stops on the road.',
    photo: 'Customer lounge and display floor inside the showroom'
  },
  kn: {
    sendTitle: 'ಈ ಮೂರು ವಿಷಯ ಕಳಿಸಿ',
    sendItems: [
      { t: 'ನಿಮ್ಮ ಮಾಡೆಲ್', d: 'ಉದಾಹರಣೆಗೆ ಜುಪಿಟರ್ ಅಥವಾ ರೈಡರ್' },
      { t: 'ಗಾಡಿ ನಂಬರ್', d: 'ನಂಬರ್ ಪ್ಲೇಟ್‌ನಲ್ಲಿ ಇರುವಂತೆ' },
      { t: 'ಬೇಕಾದ ದಿನ', d: 'ಟೈಮ್ ಕನ್ಫರ್ಮ್ ಮಾಡಲು ಕೇಳಿ' }
    ],
    helpline: 'ಟಿವಿಎಸ್ ರೋಡ್‌ಸೈಡ್ ಹೆಲ್ಪ್‌ಲೈನ್',
    helplineNote: 'ಟಿವಿಎಸ್ ನಡೆಸುವುದು. ದಾರಿಯಲ್ಲಿ ಗಾಡಿ ನಿಂತಾಗ ಕರೆ ಮಾಡಿ.',
    photo: 'ಶೋರೂಂ ಒಳಗಿನ ಗ್ರಾಹಕರ ಲಾಂಜ್ ಮತ್ತು ಡಿಸ್ಪ್ಲೇ ಫ್ಲೋರ್'
  },
  ta: {
    sendTitle: 'இந்த மூன்றை அனுப்புங்க',
    sendItems: [
      { t: 'உங்க மாடல்', d: 'உதாரணம் ஜூபிடர் அல்லது ரைடர்' },
      { t: 'வண்டி நம்பர்', d: 'நம்பர் பிளேட்டில் இருக்கிற மாதிரி' },
      { t: 'விரும்பும் நாள்', d: 'நேரத்தை கன்ஃபர்ம் பண்ணச் சொல்லுங்க' }
    ],
    helpline: 'டிவிஎஸ் ரோடுசைடு ஹெல்ப்லைன்',
    helplineNote: 'டிவிஎஸ் நடத்துது. ரோட்டுல வண்டி நின்னா அழைங்க.',
    photo: 'ஷோரூம் உள்ளே வாடிக்கையாளர் லவுஞ்சும் டிஸ்ப்ளே ஃப்ளோரும்'
  }
};
