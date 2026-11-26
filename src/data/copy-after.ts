type L = 'en' | 'kn' | 'ta';

export interface AfterCopy {
  timingL: string;
  bringL: string;
  nothing: string;
  timing: string[];
  docsTitle: string;
  docsHint: string;
  ready: string;
  clear: string;
  tabDocs: string;
  tabDay: string;
  docs: { id: string; step: number; t: string; note: string }[];
  choiceLegend: string;
  sends: string;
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
    docsHint: 'Tick what you have ready. Saved on this phone only.',
    ready: '{n} of {total} ready',
    clear: 'Clear ticks',
    tabDocs: 'Documents',
    tabDay: 'Delivery day',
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
    sends: 'Your message will say'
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
    docsHint: 'ರೆಡಿ ಇರುವುದಕ್ಕೆ ಟಿಕ್ ಮಾಡಿ. ಈ ಫೋನ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.',
    ready: 'ರೆಡಿ {n}/{total}',
    clear: 'ಟಿಕ್ ಅಳಿಸಿ',
    tabDocs: 'ದಾಖಲೆಗಳು',
    tabDay: 'ಡೆಲಿವರಿ ದಿನ',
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
    sends: 'ನಿಮ್ಮ ಮೆಸೇಜ್‌ನಲ್ಲಿ ಹೀಗಿರುತ್ತದೆ'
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
    docsHint: 'ரெடியா இருக்கறதை டிக் பண்ணுங்க. இந்த போன்ல மட்டும் சேமிக்கப்படும்.',
    ready: 'ரெடி {n}/{total}',
    clear: 'டிக் அழிக்க',
    tabDocs: 'ஆவணங்கள்',
    tabDay: 'டெலிவரி நாள்',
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
    sends: 'உங்க மெசேஜில் இப்படி இருக்கும்'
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
