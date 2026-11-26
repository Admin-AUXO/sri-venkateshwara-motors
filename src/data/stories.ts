import type { Lang } from './i18n';
import type { Use } from './models';

export interface Story {
  id: string;
  use: Use;
  power?: 'electric';
  image: string;
  model: string;
  line: Record<Lang, string>;
  body: Record<Lang, string>;
}

export const storiesCopy: Record<Lang, { title: string; intro: string; cta: string }> = {
  en: { title: 'Made for the way Anekal rides', intro: 'Five ways people ride around Anekal.', cta: 'See my matches' },
  kn: { title: 'ಆನೇಕಲ್ ಜನ ಓಡಿಸುವ ರೀತಿಗೆ ತಕ್ಕಂತೆ', intro: 'ಆನೇಕಲ್ ಸುತ್ತ ಜನ ಓಡಿಸುವ ಐದು ರೀತಿ.', cta: 'ನನಗೆ ಹೊಂದುವವು' },
  ta: { title: 'ஆனேக்கல் மக்கள் ஓட்டுற விதத்துக்கு ஏத்தது', intro: 'ஆனேக்கல் சுத்தி மக்கள் ஓட்டுற அஞ்சு விதம்.', cta: 'எனக்குப் பொருத்தமானவை' }
};

export const stories: Story[] = [
  {
    id: 'commute',
    use: 'commute',
    image: 'sport',
    model: 'TVS Sport',
    line: { en: 'Shift at six. Home by seven.', kn: 'ಆರಕ್ಕೆ ಶಿಫ್ಟ್. ಏಳಕ್ಕೆ ಮನೆಗೆ.', ta: 'ஆறு மணிக்கு ஷிஃப்ட். ஏழுக்கு வீடு.' },
    body: {
      en: 'Up to 70 km/l from the TVS Sport, for the daily run to Bommasandra, Jigani and Attibele.',
      kn: 'ಬೊಮ್ಮಸಂದ್ರ, ಜಿಗಣಿ, ಅತ್ತಿಬೆಲೆಗೆ ದಿನದ ಓಡಾಟಕ್ಕೆ TVS Sport, 70 km/l ವರೆಗೆ ಮೈಲೇಜ್.',
      ta: 'பொம்மசந்திரா, ஜிகனி, அத்திப்பள்ளிக்கு தினசரி பயணத்துக்கு TVS Sport, 70 km/l வரை மைலேஜ்.'
    }
  },
  {
    id: 'load',
    use: 'load',
    image: 'xl100',
    model: 'TVS XL100',
    line: { en: 'Milk cans at dawn. Market by nine.', kn: 'ಬೆಳಿಗ್ಗೆ ಹಾಲಿನ ಕ್ಯಾನ್. ಒಂಬತ್ತಕ್ಕೆ ಮಾರುಕಟ್ಟೆ.', ta: 'காலையில் பால் கேன். ஒன்பது மணிக்கு சந்தை.' },
    body: {
      en: 'The XL100 carries the load and a passenger, and costs little to keep running.',
      kn: 'XL100 ಭಾರವನ್ನೂ ಒಬ್ಬರನ್ನೂ ಹೊರುತ್ತದೆ, ಓಡಿಸುವ ಖರ್ಚು ಕಡಿಮೆ.',
      ta: 'XL100 சுமையையும் ஒருவரையும் ஏற்றும், ஓட்டும் செலவு குறைவு.'
    }
  },
  {
    id: 'college',
    use: 'college',
    image: 'apache-life',
    model: 'TVS Apache RTR',
    line: { en: 'Class all week. Highway on Sunday.', kn: 'ವಾರವಿಡೀ ಕಾಲೇಜು. ಭಾನುವಾರ ಹೈವೇ.', ta: 'வாரம் முழுக்க கல்லூரி. ஞாயிறு ஹைவே.' },
    body: {
      en: 'The Apache RTR is a popular step up for young riders.',
      kn: 'ಯುವ ಸವಾರರಿಗೆ ಜನಪ್ರಿಯ ಅಪ್‌ಗ್ರೇಡ್, Apache RTR.',
      ta: 'இளைஞர்களுக்கு பாப்புலரான அடுத்த லெவல், Apache RTR.'
    }
  },
  {
    id: 'family',
    use: 'family',
    image: 'jupiter-110',
    model: 'TVS Jupiter',
    line: { en: 'One scooter. Everyone at home rides it.', kn: 'ಒಂದೇ ಸ್ಕೂಟರ್. ಮನೆಯವರೆಲ್ಲರೂ ಓಡಿಸುತ್ತಾರೆ.', ta: 'ஒரே ஸ்கூட்டர். வீட்டில் எல்லோரும் ஓட்டலாம்.' },
    body: {
      en: 'Light, easy, with room under the seat for the week’s shopping.',
      kn: 'ಹಗುರ, ಸುಲಭ, ವಾರದ ಸಾಮಾನಿಗೆ ಸೀಟಿನ ಕೆಳಗೆ ಜಾಗ.',
      ta: 'எடை குறைவு, எளிது, வாரச் சாமானுக்கு சீட்டுக்கு அடியில் இடம்.'
    }
  },
  {
    id: 'electric',
    use: 'commute',
    power: 'electric',
    image: 'iqube',
    model: 'TVS iQube',
    line: { en: 'Charge it overnight, like your phone.', kn: 'ಫೋನ್‌ನಂತೆ ರಾತ್ರಿ ಚಾರ್ಜ್ ಮಾಡಿ.', ta: 'போனைப் போல ராத்திரி சார்ஜ் போடுங்க.' },
    body: {
      en: 'The iQube charges from a home socket. No petrol queue, and at present no road tax on electric two-wheelers in Karnataka.',
      kn: 'iQube ಮನೆಯ ಸಾಕೆಟ್‌ನಲ್ಲೇ ಚಾರ್ಜ್ ಆಗುತ್ತದೆ. ಪೆಟ್ರೋಲ್ ಸಾಲು ಇಲ್ಲ, ಸದ್ಯಕ್ಕೆ ಕರ್ನಾಟಕದಲ್ಲಿ ಎಲೆಕ್ಟ್ರಿಕ್ ಟೂ-ವೀಲರ್‌ಗೆ ರೋಡ್ ಟ್ಯಾಕ್ಸ್ ಇಲ್ಲ.',
      ta: 'iQube வீட்டு சாக்கெட்டிலேயே சார்ஜ் ஆகும். பெட்ரோல் வரிசை இல்லை, தற்போது கர்நாடகாவில் எலக்ட்ரிக் டூ-வீலருக்கு ரோடு டேக்ஸ் இல்லை.'
    }
  }
];

export const goodDay: Record<Lang, { title: string; body: string; festivals: string[]; cta: string; wa: string; photo: string }> = {
  en: {
    title: 'Bring it home on your day',
    body: 'Today, this weekend or on a festival. Tell us the day and time that feels right to your family and we will confirm if we can. We will have your new TVS ready for the vehicle pooja, with your family there.',
    festivals: ['As soon as possible', 'This weekend', 'A festival day', 'Your family’s muhurta'],
    cta: 'Plan my delivery day',
    wa: 'Hello, I want to take delivery of my new TVS on a good day. Date: , Time: , Model: ',
    photo: 'The showroom entrance decorated with garlands for a festival'
  },
  kn: {
    title: 'ನಿಮ್ಮ ದಿನದಂದೇ ಮನೆಗೆ ತಗೊಂಡು ಹೋಗಿ',
    body: 'ಇವತ್ತು, ಈ ವೀಕೆಂಡ್ ಅಥವಾ ಹಬ್ಬದ ದಿನ. ಮನೆಯವರಿಗೆ ಯಾವ ದಿನ, ಯಾವ ಟೈಮ್ ಸರಿ ಅನಿಸುತ್ತದೋ ಅದನ್ನು ಹೇಳಿ, ಆಗುತ್ತದಾ ಅಂತ ಕನ್ಫರ್ಮ್ ಮಾಡುತ್ತೇವೆ. ವಾಹನ ಪೂಜೆಗೆ ನಿಮ್ಮ ಹೊಸ ಟಿವಿಎಸ್ ರೆಡಿ ಇರುತ್ತದೆ, ಮನೆಯವರೂ ಜೊತೆಗಿರಲಿ.',
    festivals: ['ಆದಷ್ಟು ಬೇಗ', 'ಈ ವೀಕೆಂಡ್', 'ಹಬ್ಬದ ದಿನ', 'ನಿಮ್ಮ ಮುಹೂರ್ತ'],
    cta: 'ಡೆಲಿವರಿ ದಿನ ಪ್ಲಾನ್ ಮಾಡಿ',
    wa: 'ನಮಸ್ಕಾರ, ನನ್ನ ಹೊಸ ಟಿವಿಎಸ್ ಅನ್ನು ಶುಭ ದಿನದಂದು ಡೆಲಿವರಿ ತಗೊಳ್ಳಬೇಕು. ದಿನಾಂಕ: , ಸಮಯ: , ಮಾಡೆಲ್: ',
    photo: 'ಹಬ್ಬಕ್ಕೆ ತೋರಣಗಳಿಂದ ಅಲಂಕರಿಸಿದ ಶೋರೂಂ ಪ್ರವೇಶದ್ವಾರ'
  },
  ta: {
    title: 'உங்க நாள்லயே வீட்டுக்குக் கொண்டு போங்க',
    body: 'இன்னைக்கு, இந்த வீக்எண்ட் இல்லன்னா பண்டிகை நாள். உங்க குடும்பத்துக்கு எந்த நாள், எந்த நேரம் சரின்னு தோணுதோ அதைச் சொல்லுங்க, முடியுமான்னு கன்ஃபர்ம் பண்றோம். வண்டி பூஜைக்கு உங்க புது டிவிஎஸ் ரெடியா இருக்கும், குடும்பத்தோட வாங்க.',
    festivals: ['சீக்கிரமா', 'இந்த வீக்எண்ட்', 'பண்டிகை நாள்', 'உங்க முகூர்த்தம்'],
    cta: 'டெலிவரி நாளை ப்ளான் பண்ணுங்க',
    wa: 'வணக்கம், என் புதிய டிவிஎஸ்-ஐ நல்ல நாளில் டெலிவரி எடுக்கணும். தேதி: , நேரம்: , மாடல்: ',
    photo: 'பண்டிகைக்குத் தோரணங்களால் அலங்கரிக்கப்பட்ட ஷோரூம் நுழைவாயில்'
  }
};
