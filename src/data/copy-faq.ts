import type { Lang } from './i18n';

export const faqCopy: Record<Lang, {
  jump: Record<'costs' | 'after' | 'service' | 'papers' | 'exchange' | 'firstyear', string>;
  showAll: string;
  brandKn: string;
  brandTag: string;
}> = {
  en: {
    jump: { costs: 'Open the calculators', after: 'See every step', service: 'Book a service', papers: 'Papers for your situation', exchange: 'Exchange your old vehicle', firstyear: 'Your first year' },
    showAll: 'Show all questions',
    brandKn: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್',
    brandTag: 'TVS SHOWROOM · ANEKAL'
  },
  kn: {
    jump: { costs: 'ಕ್ಯಾಲ್ಕುಲೇಟರ್ ತೆರೆಯಿರಿ', after: 'ಎಲ್ಲಾ ಹಂತ ನೋಡಿ', service: 'ಸರ್ವಿಸ್ ಬುಕ್ ಮಾಡಿ', papers: 'ನಿಮ್ಮ ದಾಖಲೆಗಳ ಪಟ್ಟಿ', exchange: 'ಹಳೆಯ ಗಾಡಿ ಎಕ್ಸ್‌ಚೇಂಜ್', firstyear: 'ನಿಮ್ಮ ಮೊದಲ ವರ್ಷ' },
    showAll: 'ಎಲ್ಲಾ ಪ್ರಶ್ನೆಗಳನ್ನು ನೋಡಿ',
    brandKn: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್',
    brandTag: 'ಟಿವಿಎಸ್ ಶೋರೂಂ · ಆನೇಕಲ್'
  },
  ta: {
    jump: { costs: 'கால்குலேட்டர் திறங்க', after: 'எல்லா படியும் பாருங்க', service: 'சர்வீஸ் புக் பண்ணுங்க', papers: 'உங்க ஆவணங்கள் பட்டியல்', exchange: 'பழைய வண்டி எக்ஸ்சேஞ்ச்', firstyear: 'உங்க முதல் வருடம்' },
    showAll: 'எல்லா கேள்விகளையும் பாருங்க',
    brandKn: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್',
    brandTag: 'டிவிஎஸ் ஷோரூம் · ஆனேக்கல்'
  }
};

export const faqJumps: Record<number, 'costs' | 'after' | 'service' | 'papers' | 'exchange' | 'firstyear'> = { 0: 'costs', 1: 'papers', 2: 'exchange', 3: 'costs', 4: 'firstyear', 5: 'firstyear', 6: 'papers', 7: 'after' };
