import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const out = 'public/brand';
mkdirSync(out, { recursive: true });

const ink = '#0e1014';
const red = '#d3151b';
const paper = '#ffffff';

const font = (pkg, file) => readFileSync(`node_modules/@fontsource-variable/${pkg}/files/${file}`).toString('base64');
const faces = {
  en: `@font-face{font-family:A;src:url(data:font/woff2;base64,${font('archivo', 'archivo-latin-standard-normal.woff2')}) format('woff2');font-weight:100 900;font-stretch:62% 125%}`,
  kn: `@font-face{font-family:K;src:url(data:font/woff2;base64,${font('noto-sans-kannada', 'noto-sans-kannada-kannada-wght-normal.woff2')}) format('woff2');font-weight:100 900}`,
  ta: `@font-face{font-family:T;src:url(data:font/woff2;base64,${font('noto-sans-tamil', 'noto-sans-tamil-tamil-wght-normal.woff2')}) format('woff2');font-weight:100 900}`
};

const markPaths = (fg, accent) => `
  <path d="M10.5 8 H21.5 L32 43.5 L42.5 8 H53.5 L37.6 52.6 C35.8 57.8 28.2 57.8 26.4 52.6 Z" fill="${fg}"/>
  <rect x="29.5" y="8" width="5" height="8" rx="0.8" fill="${accent}"/>
  <rect x="29.8" y="19.5" width="4.4" height="6.5" rx="0.8" fill="${accent}"/>
  <rect x="30.1" y="29" width="3.8" height="5" rx="0.8" fill="${accent}"/>
  <rect x="30.4" y="36.8" width="3.2" height="3.6" rx="0.8" fill="${accent}"/>`;

const mark = (fg, accent) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${markPaths(fg, accent)}</svg>`;

const badge = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${ink}"/><g transform="translate(6.4 7.2) scale(0.8)">${markPaths(paper, red)}</g></svg>`;

const lockup = (fg, accent, lang) => {
  const local = { kn: ['K', 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಮೋಟಾರ್ಸ್'], ta: ['T', 'ஸ்ரீ வெங்கடேஸ்வரா மோட்டார்ஸ்'] }[lang];
  const h = local ? 128 : 96;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 ${h}">
  <style>${faces.en}${local ? faces[lang] : ''}</style>
  <g transform="translate(0 8) scale(1.25)">${markPaths(fg, accent)}</g>
  <text x="96" y="46" fill="${fg}" font-family="A" font-weight="700" font-stretch="125%" font-size="34" letter-spacing="-0.6">Sri Venkateshwara</text>
  <text x="97" y="78" fill="${fg}" font-family="A" font-weight="600" font-stretch="125%" font-size="17" letter-spacing="7.5">MOTORS</text>
  <rect x="248" y="70" width="30" height="3" fill="${accent}"/>
  <text x="292" y="78" fill="${fg}" fill-opacity="0.6" font-family="A" font-weight="500" font-stretch="110%" font-size="15" letter-spacing="3">ANEKAL</text>
  ${local ? `<text x="97" y="114" fill="${fg}" font-family="${local[0]}" font-weight="600" font-size="20">${local[1]}</text>` : ''}
</svg>`;
};

writeFileSync(`${out}/mark.svg`, mark(ink, red));
writeFileSync(`${out}/mark-on-dark.svg`, mark(paper, red));
writeFileSync('public/favicon.svg', badge);
writeFileSync(`${out}/badge.svg`, badge);
for (const lang of ['en', 'kn', 'ta']) {
  writeFileSync(`${out}/logo-${lang}.svg`, lockup(ink, red, lang));
  writeFileSync(`${out}/logo-${lang}-on-dark.svg`, lockup(paper, red, lang));
}

writeFileSync('tools/logo-sheet.html', `<!doctype html><meta charset="utf-8"><style>body{margin:0;font-family:system-ui;background:#f3f3f0}section{display:grid;grid-template-columns:repeat(2,1fr);gap:24px;padding:48px}div{padding:40px;border-radius:6px;display:grid;place-items:center;min-height:180px}.d{background:${ink}}.l{background:#fff}img{max-width:100%}</style>
<section>
<div class="l"><img src="../public/brand/logo-en.svg" width="520"></div><div class="d"><img src="../public/brand/logo-en-on-dark.svg" width="520"></div>
<div class="l"><img src="../public/brand/logo-kn.svg" width="520"></div><div class="d"><img src="../public/brand/logo-ta-on-dark.svg" width="520"></div>
<div class="l"><img src="../public/brand/mark.svg" width="160"></div><div class="d" style="grid-auto-flow:column;gap:32px"><img src="../public/brand/badge.svg" width="140"><img src="../public/brand/badge.svg" width="64"><img src="../public/brand/badge.svg" width="32"><img src="../public/brand/badge.svg" width="16"></div>
</section>`);
console.log('logo files written');
