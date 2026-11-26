import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { langs, type Lang } from '../data/i18n';
import { models } from '../data/models';
import { stories } from '../data/stories';
import { photo } from './photos';
const xlForecourt = photo('load-moped');

const shots = import.meta.glob<{ default: ImageMetadata }>('../assets/tvs/*.png', { eager: true });
export const shot = (id?: string) => (id ? shots[`../assets/tvs/${id}.png`]?.default : undefined);

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');

export const defaultModel = 'jupiter-110';
export const storyModel: Record<string, string> = { commute: 'sport', load: 'xl100', college: 'apache-rtr-160', family: 'jupiter-110', electric: 'iqube' };

let picsPromise: Promise<{ card: Record<string, string>; big: Record<string, string> }> | undefined;
export const buildPics = () => {
  picsPromise ??= (async () => {
    const card: Record<string, string> = {};
    const big: Record<string, string> = {};
    for (const m of models) {
      const img = shot(m.image);
      if (!img) continue;
      card[m.id] = (await getImage({ src: img, width: 380, format: 'webp' })).src;
      big[m.id] = (await getImage({ src: img, width: 900, format: 'webp' })).src;
    }
    return { card, big };
  })();
  return picsPromise;
};

export const countAttrs = (v: string) => {
  const m = v.match(/^(₹?)([0-9]+)(.*)$/);
  return m && Number(m[2]) >= 10 ? { 'data-count': m[2], 'data-pre': m[1], 'data-post': m[3] } : {};
};

export const weekDays = (lang: Lang) => {
  const hreflang = langs.find((l) => l.code === lang)!.hreflang;
  const weekFmt = new Intl.DateTimeFormat(hreflang, { weekday: 'short', timeZone: 'UTC' });
  return [1, 2, 3, 4, 5, 6, 0].map((n) => ({ n, short: weekFmt.format(new Date(Date.UTC(2026, 10, 1 + n))) }));
};

export const storyImages: Record<string, ImageMetadata | undefined> = Object.fromEntries(stories.map((s) => [s.image, s.image === 'xl100' ? xlForecourt : shot(s.image)]));
