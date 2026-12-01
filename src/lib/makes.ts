const urls = import.meta.glob<string>('../assets/makes/**/*.svg', { query: '?url', import: 'default', eager: true });
const raws = import.meta.glob<string>('../assets/makes/**/*.svg', { query: '?raw', import: 'default', eager: true });

const emblems = new Set(['yamaha', 'suzuki']);

export interface MakeLogo {
  src: string;
  ratio: number;
  emblem: boolean;
}

export const makeSlug = (make: string) => make.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const load = (key: string) => {
  const src = urls[key];
  if (!src) return undefined;
  const box = raws[key].match(/viewBox="([^"]+)"/)?.[1].split(/[\s,]+/).map(Number) ?? [0, 0, 1, 1];
  return { src, ratio: box[2] / box[3] };
};

export const logoOf = (make: string): MakeLogo | undefined => {
  const slug = makeSlug(make);
  const logo = load(`../assets/makes/${slug}.svg`);
  return logo && { ...logo, emblem: emblems.has(slug) };
};

export const markOf = (make: string) => load(`../assets/makes/emblem/${makeSlug(make)}.svg`);
