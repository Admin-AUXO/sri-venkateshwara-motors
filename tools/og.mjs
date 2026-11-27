import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const logo = await sharp(await readFile('public/brand/logo-en-on-dark.svg'), { density: 220 }).resize({ width: 820 }).png().toBuffer();
const base = sharp({ create: { width: 1200, height: 630, channels: 3, background: '#0b0c10' } });
const bar = await sharp({ create: { width: 1200, height: 12, channels: 3, background: '#d3151b' } }).png().toBuffer();
const meta = await sharp(logo).metadata();
const out = await base.composite([
  { input: logo, left: Math.round((1200 - meta.width) / 2), top: Math.round((630 - meta.height) / 2) },
  { input: bar, left: 0, top: 0 }
]).png().toBuffer();
await writeFile('public/brand/og.png', out);
