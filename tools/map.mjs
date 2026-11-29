import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';

const Z = 15;
const W = 1200;
const H = 900;
const places = { trust: [12.7211908, 77.7027254], tvs: [12.70325, 77.702091] };
const centre = [(places.trust[0] + places.tvs[0]) / 2 + 0.0004, places.trust[1]];

const world = ([lat, lng]) => {
  const s = Math.sin((lat * Math.PI) / 180);
  const n = 2 ** Z * 256;
  return [((lng + 180) / 360) * n, (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n];
};

const [cx, cy] = world(centre);
const left = Math.round(cx - W / 2);
const top = Math.round(cy - H / 2);
const tiles = [];
for (let ty = Math.floor(top / 256); ty <= Math.floor((top + H) / 256); ty++) {
  for (let tx = Math.floor(left / 256); tx <= Math.floor((left + W) / 256); tx++) tiles.push([tx, ty]);
}

const layers = [];
for (const [tx, ty] of tiles) {
  const res = await fetch(`https://tile.openstreetmap.org/${Z}/${tx}/${ty}.png`, { headers: { 'User-Agent': 'tsv-motors-site-build/1.0 (static map, one-off)' } });
  if (!res.ok) throw new Error(`tile ${tx},${ty}: ${res.status}`);
  layers.push({ input: Buffer.from(await res.arrayBuffer()), left: tx * 256 - left, top: ty * 256 - top });
}

const base = await sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } }).composite(layers).png().toBuffer();
mkdirSync('src/assets/map', { recursive: true });
await sharp(base).greyscale().linear(0.8, 52).webp({ quality: 72 }).toFile('src/assets/map/anekal.webp');

const at = (p) => {
  const [x, y] = world(p);
  return { x: +(((x - left) / W) * 100).toFixed(2), y: +(((y - top) / H) * 100).toFixed(2) };
};
const metresPerPx = (156543.03392 * Math.cos((centre[0] * Math.PI) / 180)) / 2 ** Z;
writeFileSync('src/data/map.json', JSON.stringify({ width: W, height: H, trust: at(places.trust), tvs: at(places.tvs), kmPx: +(1000 / metresPerPx).toFixed(1) }, null, 2) + '\n');
console.log('map written', tiles.length, 'tiles');
