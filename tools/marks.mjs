import { readFileSync } from 'node:fs';

export const ink = '#0e1014';
export const night = '#0b0c10';
export const red = '#d3151b';
export const white = '#ffffff';

const font = (pkg, file) => readFileSync(`node_modules/@fontsource-variable/${pkg}/files/${file}`).toString('base64');
export const faces = {
  en: `@font-face{font-family:A;src:url(data:font/woff2;base64,${font('archivo', 'archivo-latin-standard-normal.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}`,
  kn: `@font-face{font-family:K;src:url(data:font/woff2;base64,${font('anek-kannada', 'anek-kannada-kannada-wght-normal.woff2')}) format('woff2');font-weight:100 800}`,
  ta: `@font-face{font-family:T;src:url(data:font/woff2;base64,${font('anek-tamil', 'anek-tamil-tamil-wght-normal.woff2')}) format('woff2');font-weight:100 900}`
};

export const light = { fg: ink, bg: white, a: red };
export const dark = { fg: white, bg: night, a: red };

const seal = ({ fg, bg, a }) => `
  <circle cx="32" cy="32" r="29" fill="${bg}" stroke="${fg}" stroke-width="3.2"/>
  <circle cx="32" cy="32" r="22.5" fill="none" stroke="${a}" stroke-width="1.6"/>
  <path d="M20.5 32.5 28.5 41 44 22.5" fill="none" stroke="${fg}" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>`;

const keytag = ({ fg, bg, a }) => `
  <g transform="rotate(18 32 34)">
    <circle cx="22.5" cy="13" r="10.5" fill="none" stroke="${fg}" stroke-width="3"/>
    <path d="M24.5 15h15l9 10.5V53a6 6 0 0 1-6 6h-21a6 6 0 0 1-6-6V25.5Z" fill="${fg}"/>
    <circle cx="32" cy="22.5" r="3.4" fill="${bg}"/>
    <rect x="15.5" y="36" width="33" height="9.5" fill="${a}"/>
  </g>`;

const road = ({ fg, a }) => `
  <path d="M6 10h52v15H39.5v33h-15V25H6Z" fill="${fg}"/>
  <g fill="${a}"><rect x="9.5" y="16.3" width="7" height="2.4"/><rect x="20" y="16.3" width="7" height="2.4"/><rect x="37" y="16.3" width="7" height="2.4"/><rect x="47.5" y="16.3" width="7" height="2.4"/><rect x="30.8" y="29" width="2.4" height="7"/><rect x="30.8" y="40" width="2.4" height="7"/><rect x="30.8" y="51" width="2.4" height="5"/></g>`;

const gauge = ({ fg, a }) => `
  <path d="M10 8h44v12H38v26H26V20H10Z" fill="${fg}"/>
  <rect x="8" y="52" width="48" height="3" fill="${fg}"/>
  <g fill="${fg}"><rect x="8" y="46" width="2.4" height="6"/><rect x="17.4" y="48" width="2.4" height="4"/><rect x="26.8" y="46" width="2.4" height="6"/><rect x="36.2" y="48" width="2.4" height="4"/><rect x="45.6" y="46" width="2.4" height="6"/></g>
  <rect x="53.6" y="42" width="2.4" height="10" fill="${a}"/>`;

const TA = 'M26.4 71.5Q20.6 71.5 15.8 69.8Q10.9 68.1 7.4 64.8Q3.9 61.5 1.9 56.6Q0 51.8 0 45.6Q0 37.7 3.2 31.8Q5.9 26.6 10.9 23.3Q10 22.5 9.4 21.5Q7 17.9 7 14.4Q7 10.6 9.3 7.4Q11.5 4.2 16.7 2.1Q21.9 0.1 30.7 0L32.1 14.8Q28.7 15 27.4 15.8Q26.1 16.7 26.1 17.7Q26.1 18.6 26.6 19.2Q31.5 19.3 35.4 20.9Q39.5 22.7 41.9 26.2Q44.3 29.7 44.3 35Q44.3 39.2 42.3 42.8Q40.3 46.4 36 48.5Q31.7 50.7 24.7 50.7Q21.6 50.7 18.7 49.8Q18.7 50 18.8 50.2Q19.5 52.1 20.9 53.2Q22.3 54.4 24.4 55Q26.4 55.6 29 55.6Q34.6 55.6 37.1 53Q39.6 50.5 40.4 46.5H57.2Q58 50.2 59.8 52.8Q61.7 55.3 66.6 55.3Q69.4 55.3 71.1 53.9Q72.8 52.5 72.8 49.7Q72.8 47.7 71.7 46.1Q70.5 44.6 68.5 43.5Q67.6 43.1 66.6 42.8H57.5V28.9H62.9Q65.4 28.9 66.9 28.7Q68.4 28.5 69.4 27.9Q70.3 27.4 70.8 26.4Q71.2 25.5 71.2 24.2Q71.2 22.2 69.7 20.6Q68.2 19.1 63.5 17.8L68.9 2.2Q80.3 5 85.4 10.7Q90.4 16.5 90.4 24Q90.4 29.5 87 34Q85.8 35.5 84.3 36.8Q84.5 37 84.8 37.2Q88.3 40.1 90.1 43.9Q91.8 47.7 91.8 52.1Q91.8 61 86.2 66.2Q80.6 71.5 69.1 71.5Q64.2 71.5 60 70.4Q55.7 69.3 51.9 66.5Q50.2 65.3 48.5 63.7Q47.1 65.1 45.7 66.1Q42 69 37.5 70.2Q32.9 71.5 26.4 71.5ZM18.7 38.2Q20.4 38.6 22.5 38.6Q25.6 38.6 26.9 37.4Q28.2 36.2 28.2 34.8Q28.2 33.2 27.4 32.5Q26.5 31.8 25 31.8Q24 31.8 22.4 32.8Q20.7 33.8 19.4 36.4Q19 37.2 18.7 38.2Z';

const kTag = ({ fg, bg, a }, tilt = 12) => `
  <g transform="rotate(${tilt} 32 36)">
    <clipPath id="tsv-hole"><circle cx="32" cy="26" r="4.2"/></clipPath>
    <circle cx="26.5" cy="17" r="9.4" fill="none" stroke="${fg}" stroke-width="3"/>
    <path d="M23 19h18l9 9v23a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6V28Z" fill="${fg}"/>
    <circle cx="32" cy="26" r="4.2" fill="${bg}"/>
    <circle cx="26.5" cy="17" r="9.4" fill="none" stroke="${fg}" stroke-width="3" clip-path="url(#tsv-hole)"/>
    <path d="${TA}" transform="translate(21.4 31.6) scale(.231)" fill="${bg}"/>
    <path d="M14 51h36a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6Z" fill="${a}"/>
  </g>`;

const nambike = ({ fg, bg, a }) => `
  <rect x="2" y="12" width="60" height="40" rx="6" fill="${fg}"/>
  <text x="32" y="38.5" text-anchor="middle" textLength="50" lengthAdjust="spacingAndGlyphs" fill="${bg}" font-family="K" font-weight="800" font-size="21">ನಂಬಿಕೆ</text>
  <rect x="2" y="46" width="60" height="6" fill="${a}"/>`;

export const marks = {
  seal: { name: 'A. Checked seal', draw: seal, idea: 'The stamp that goes on the inspection sheet and the handover papers. A tick that doubles as a V, inside a ring.' },
  keytag: { name: 'B. Key tag', draw: keytag, idea: 'The moment the keys change hands. Works as a WhatsApp avatar, a signboard mark and a real keychain given at delivery. The red band carries over from the MOTORS bar.' },
  road: { name: 'C. Road T', draw: road, idea: 'The T of Trust drawn as a road junction, for the showroom on Anekal–Hosur Road. Reads as a place, not a promise.' },
  ktag: { name: 'E. ಟ key tag', draw: kTag, lockup: { tilt: 10, box: '10.63 4.91 44.03 54.9' }, idea: 'A hotel-style key fob carrying ಟ, the first letter of ಟ್ರಸ್ಟ್, drawn from Noto Sans Kannada Black as a fixed outline. Tilted 12° as the app and WhatsApp icon; upright in the lockup, as tall as the three text lines.' },
  nambike: { name: 'F. ನಂಬಿಕೆ plate (Kannada)', draw: nambike, kn: true, idea: 'ನಂಬಿಕೆ, the everyday Kannada word for trust, set heavy on a dark plate with the red band. Means the name, in the customers’ own word.' },
  gauge: { name: 'D. Gauge T', draw: gauge, idea: 'The T of Trust standing on an inspection gauge; the last red tick is the check that passed. Most typographic, closest to a wordmark.' }
};

const kFace = (id) => (marks[id].kn ? `<style>${faces.kn}</style>` : '');

export const markSvg = (id, s) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${kFace(id)}${marks[id].draw(s)}</svg>`;

export const badgeSvg = (id) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${kFace(id)}<rect width="64" height="64" rx="14" fill="${night}"/><g transform="translate(7 7) scale(.78)">${marks[id].draw(dark)}</g></svg>`;

const local = {
  kn: ['K', 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್', 'ಟ್ರಸ್ಟ್ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್'],
  ta: ['T', 'ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ்', 'டிரஸ்ட் ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ்']
};

export const lockupSvg = (id, s, lang, { trust = true, fonts: withFonts = true } = {}) => {
  const l = local[lang];
  const W = 400;
  const top = trust ? 0 : 23.4;
  const H = 92 - top;
  const T = 10 - top;
  const m = marks[id];
  const box = m.lockup?.box.split(' ').map(Number);
  const mw = box ? (H * box[2]) / box[3] : H;
  const x0 = mw + 22;
  const h = H + 20 + (l ? 40 : 0);
  const fonts = withFonts ? `<style>${faces.en}${l ? faces[lang] : ''}</style>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${x0 + W + 4} ${h}">${fonts}
  <svg x="0" y="10" width="${mw}" height="${H}" viewBox="${m.lockup?.box ?? '0 0 64 64'}">${m.lockup ? m.draw(s, m.lockup.tilt) : m.draw(s)}</svg>
  ${trust ? `<text x="${x0}" y="${T + 12.4}" textLength="86" lengthAdjust="spacing" fill="${s.fg}" font-family="A" font-weight="800" font-stretch="125%" font-size="17">TRUST</text>
  <rect x="${x0 + 100}" y="${T + 5}" width="${W - 100}" height="2.6" fill="${s.fg}"/>` : ''}
  <text x="${x0 - 1}" y="${T + 53.6}" textLength="${W + 1}" lengthAdjust="spacing" fill="${s.fg}" font-family="A" font-weight="800" font-stretch="112.5%" font-size="44" letter-spacing="-0.4">Sri Venkateshwara</text>
  <rect x="${x0}" y="${T + 64}" width="${W}" height="28" fill="${s.a}"/>
  <text x="${x0 + W / 2 + 4}" y="${T + 84.4}" text-anchor="middle" fill="${white}" font-family="A" font-weight="900" font-stretch="125%" font-size="18.5" letter-spacing="8">MOTORS</text>
  ${l ? `<text x="${x0}" y="${H + 46}" fill="${s.fg}" font-family="${l[0]}" font-weight="700" font-size="22">${trust ? l[2] : l[1]}</text>` : ''}
</svg>`;
};
