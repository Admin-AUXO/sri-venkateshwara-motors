import { writeFileSync, mkdirSync } from 'node:fs';
import { marks, light, dark, markSvg, badgeSvg, lockupSvg } from './marks.mjs';

const id = process.argv[2] ?? 'ktag';
if (!marks[id]) throw new Error(`Unknown mark "${id}". Use one of: ${Object.keys(marks).join(', ')}`);

const out = 'public/brand';
mkdirSync(out, { recursive: true });

writeFileSync(`${out}/mark-on-dark.svg`, markSvg(id, dark));
writeFileSync(`${out}/mark.svg`, markSvg(id, light));
writeFileSync('public/favicon.svg', badgeSvg(id));
writeFileSync(`${out}/badge.svg`, badgeSvg(id));
for (const lang of ['en', 'kn', 'ta']) {
  for (const [pre, trust] of [['logo', false], ['logo-trust', true]]) {
    writeFileSync(`${out}/${pre}-${lang}.svg`, lockupSvg(id, light, lang, { trust }));
    writeFileSync(`${out}/${pre}-${lang}-on-dark.svg`, lockupSvg(id, dark, lang, { trust }));
  }
}
console.log(`logo files written for ${marks[id].name}`);
