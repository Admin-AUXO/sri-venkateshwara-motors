import sharp from 'sharp';

const ids = ['jupiter-110', 'raider-125', 'apache-rtr-160', 'iqube', 'xl100'];
const W = 1000;
const H = 800;
const FIT_W = 900;
const FIT_H = 440;

for (const id of ids) {
  const trimmed = await sharp(`src/assets/tvs/${id}.png`).trim({ threshold: 8 }).toBuffer();
  const body = await sharp(trimmed).resize({ width: FIT_W, height: FIT_H, fit: 'inside' }).toBuffer();
  const m = await sharp(body).metadata();
  await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: body, left: Math.round((W - m.width) / 2), top: Math.round((H - m.height) / 2) }])
    .png()
    .toFile(`src/assets/hero/${id}.png`);
}
