import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { models } from '../data/models';
import { stories } from '../data/stories';
import { photo } from './photos';
import { coloursOf, colourImage } from '../data/tvs';

const xlForecourt = photo('load-moped');

const shots = import.meta.glob<{ default: ImageMetadata }>('../assets/tvs/*.png', { eager: true });
export const shot = (id?: string) => (id ? shots[`../assets/tvs/${id}.png`]?.default : undefined);

export type Swatch = { name: string; thumb: string; big: string; detail: boolean };

let picsPromise: Promise<{ card: Record<string, string>; big: Record<string, string>; colours: Record<string, Swatch[]> }> | undefined;
export const buildPics = () => {
  picsPromise ??= (async () => {
    const card: Record<string, string> = {};
    const big: Record<string, string> = {};
    const colours: Record<string, Swatch[]> = {};
    for (const m of models) {
      const list = coloursOf(m.id);
      colours[m.id] = await Promise.all(
        list.map(async (c) => {
          const src = colourImage(m.id, c.image)!;
          return { name: c.name, detail: c.kind === 'detail', thumb: (await getImage({ src, width: 120, format: 'webp' })).src, big: (await getImage({ src, width: 900, format: 'webp' })).src };
        })
      );
      const firstBike = list.find((c) => c.kind === 'bike');
      const img = shot(m.image) ?? (firstBike ? colourImage(m.id, firstBike.image) : undefined);
      if (!img) continue;
      card[m.id] = (await getImage({ src: img, width: 380, format: 'webp' })).src;
      big[m.id] = (await getImage({ src: img, width: 900, format: 'webp' })).src;
    }
    return { card, big, colours };
  })();
  return picsPromise;
};

export const storyImages: Record<string, ImageMetadata | undefined> = Object.fromEntries(stories.map((s) => [s.image, s.image === 'xl100' ? (xlForecourt ?? shot('xl100')) : shot(s.image)]));
