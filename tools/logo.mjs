import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const out = 'public/brand';
mkdirSync(out, { recursive: true });

const ink = '#0e1014';
const night = '#0b0c10';
const red = '#d3151b';
const deep = '#a50f14';
const white = '#ffffff';

const font = (pkg, file) => readFileSync(`node_modules/@fontsource-variable/${pkg}/files/${file}`).toString('base64');
const faces = {
  en: `@font-face{font-family:A;src:url(data:font/woff2;base64,${font('archivo', 'archivo-latin-standard-normal.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}`,
  kn: `@font-face{font-family:K;src:url(data:font/woff2;base64,${font('anek-kannada', 'anek-kannada-kannada-wght-normal.woff2')}) format('woff2');font-weight:100 800}`,
  ta: `@font-face{font-family:T;src:url(data:font/woff2;base64,${font('anek-tamil', 'anek-tamil-tamil-wght-normal.woff2')}) format('woff2');font-weight:100 900}`
};

const NAM = 'M18 7.5 L25.6 5 C25.6 22 27.8 33.5 32 40.5 C36.2 33.5 38.4 22 38.4 5 L46 7.5 C46 26 40.8 40.4 32 47.6 C23.2 40.4 18 26 18 7.5 Z';
const n = (v) => +v.toFixed(2);
const flame = (t, b, w, a, a2) => {
  const h = b - t;
  const x = (v) => n(32 + (v - 32) * w);
  const y = (k) => n(t + h * k);
  return `<path d="M32 ${t} C${x(35.3)} ${y(0.22)} ${x(35.9)} ${y(0.52)} ${x(35.2)} ${y(0.78)} Q${x(34.3)} ${n(b - 0.4)} 32 ${b} Q${x(29.7)} ${n(b - 0.4)} ${x(28.8)} ${y(0.78)} C${x(28.1)} ${y(0.52)} ${x(28.7)} ${y(0.22)} 32 ${t} Z" fill="${a}"/><path d="M32 ${t} C${x(35.3)} ${y(0.22)} ${x(35.9)} ${y(0.52)} ${x(35.2)} ${y(0.78)} Q${x(34.3)} ${n(b - 0.4)} 32 ${b} Z" fill="${a2}"/>`;
};

const box = [2.2, 11, 59.6, 43.8];
const plate = ({ fg, a, a2, bg }) => `
  <rect x="5.2" y="14.2" width="56" height="40" rx="8" fill="${a2}"/>
  <rect x="2.8" y="11.6" width="56" height="40" rx="8" fill="${fg}"/>
  <rect x="6.4" y="15.2" width="48.8" height="32.8" rx="4.8" fill="none" stroke="${bg}" stroke-width="1.2"/>
  <circle cx="11" cy="31.6" r="1.7" fill="${bg}"/>
  <circle cx="50.6" cy="31.6" r="1.7" fill="${bg}"/>
  <g transform="translate(30.8 17.6) scale(.7) translate(-32 -5)"><path d="${NAM}" fill="${bg}" stroke="${fg}" stroke-width="3.4" paint-order="stroke"/>${flame(9.5, 35, 0.62, a, a2)}</g>`;

const light = { fg: ink, a: red, a2: deep, bg: white };
const dark = { fg: white, a: red, a2: deep, bg: night };
const mark = (s) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(' ')}">${plate(s)}</svg>`;

const badge = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${night}"/><g transform="translate(5.4 13.4) scale(0.9) translate(-2.2 -11)">${plate(dark)}</g></svg>`;

const lockup = (s, lang) => {
  const local = { kn: ['K', 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್'], ta: ['T', 'ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ்'] }[lang];
  const W = 400;
  const x0 = 118;
  const h = local ? 150 : 112;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${x0 + W + 8} ${h}">
  <style>${faces.en}${local ? faces[lang] : ''}</style>
  <svg x="0" y="14" width="100" height="73.5" viewBox="${box.join(' ')}">${plate(s)}</svg>
  <text x="${x0}" y="44" textLength="${W}" lengthAdjust="spacing" fill="${s.fg}" font-family="A" font-weight="800" font-stretch="112.5%" font-size="40" letter-spacing="-0.6">Sri Venkateshwara</text>
  <rect x="${x0}" y="56" width="${W}" height="30" fill="${s.a}"/>
  <text x="${x0 + 12}" y="78.5" textLength="${W - 24}" lengthAdjust="spacing" fill="${white}" font-family="A" font-weight="900" font-stretch="125%" font-size="21">MOTORS</text>
  ${local ? `<text x="${x0}" y="124" fill="${s.fg}" font-family="${local[0]}" font-weight="700" font-size="24">${local[1]}</text>` : ''}
</svg>`;
};

writeFileSync(`${out}/mark.svg`, mark(light));
writeFileSync(`${out}/mark-on-dark.svg`, mark(dark));
writeFileSync('public/favicon.svg', badge);
writeFileSync(`${out}/badge.svg`, badge);
for (const lang of ['en', 'kn', 'ta']) {
  writeFileSync(`${out}/logo-${lang}.svg`, lockup(light, lang));
  writeFileSync(`${out}/logo-${lang}-on-dark.svg`, lockup(dark, lang));
}

writeFileSync('tools/logo-sheet.html', `<!doctype html><meta charset="utf-8"><style>body{margin:0;font-family:system-ui;background:#f3f3f0}section{display:grid;grid-template-columns:repeat(2,1fr);gap:24px;padding:48px}div{padding:40px;border-radius:6px;display:grid;place-items:center;min-height:180px}.d{background:${night}}.l{background:#fff}img{max-width:100%}</style>
<section>
<div class="l"><img src="../public/brand/logo-en.svg" width="520"></div><div class="d"><img src="../public/brand/logo-en-on-dark.svg" width="520"></div>
<div class="l"><img src="../public/brand/logo-kn.svg" width="520"></div><div class="d"><img src="../public/brand/logo-ta-on-dark.svg" width="520"></div>
<div class="l"><img src="../public/brand/mark.svg" width="160"></div><div class="d" style="grid-auto-flow:column;gap:32px"><img src="../public/brand/badge.svg" width="140"><img src="../public/brand/badge.svg" width="64"><img src="../public/brand/badge.svg" width="32"><img src="../public/brand/badge.svg" width="16"></div>
</section>`);
console.log('logo files written');
