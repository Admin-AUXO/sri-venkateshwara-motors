import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [src, out] of [['logo-en-on-dark.svg', 'og.png'], ['logo-trust-en-on-dark.svg', 'og-trust.png']]) {
  const logo = (await readFile(`public/brand/${src}`, 'utf8')).replace('<svg ', '<svg width="820" ');
  await page.setContent(`<body style="margin:0;width:1200px;height:630px;display:grid;place-items:center;background:#0b0c10;border-top:12px solid #d3151b;box-sizing:border-box">${logo}</body>`);
  await page.waitForTimeout(300);
  await page.screenshot({ path: `public/brand/${out}` });
  console.log(`public/brand/${out} written`);
}
await browser.close();
