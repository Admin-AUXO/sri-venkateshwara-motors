import type { Lang } from './i18n';

export const faqCopy: Record<Lang, {
  jump: Record<'costs' | 'after' | 'service', string>;
  brandKn: string;
  stillLead: string;
}> = {
  en: {
    jump: { costs: 'Open the calculators', after: 'See every step', service: 'Book a service' },
    brandKn: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್',
    stillLead: 'Still have a question?'
  },
  kn: {
    jump: { costs: 'ಕ್ಯಾಲ್ಕುಲೇಟರ್ ತೆರೆಯಿರಿ', after: 'ಎಲ್ಲಾ ಹಂತ ನೋಡಿ', service: 'ಸರ್ವಿಸ್ ಬುಕ್ ಮಾಡಿ' },
    brandKn: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್',
    stillLead: 'ಇನ್ನೂ ಪ್ರಶ್ನೆ ಇದೆಯೇ?'
  },
  ta: {
    jump: { costs: 'கால்குலேட்டர் திறங்க', after: 'எல்லா படியும் பாருங்க', service: 'சர்வீஸ் புக் பண்ணுங்க' },
    brandKn: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್',
    stillLead: 'இன்னும் கேள்வி இருக்கா?'
  }
};

export const faqJumps: Record<number, 'costs' | 'after' | 'service'> = { 0: 'costs', 3: 'costs', 4: 'after', 5: 'service', 7: 'after' };
