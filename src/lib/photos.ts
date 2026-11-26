import type { ImageMetadata } from 'astro';
import storefront from '../assets/showroom/storefront.jpg';
import lounge from '../assets/showroom/lounge.jpg';
import festive from '../assets/showroom/festive-entrance.jpg';
import xlForecourt from '../assets/showroom/xl-forecourt.jpg';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });

const fallback: Record<string, ImageMetadata> = {
  'storefront-day': storefront,
  'service-bay': lounge,
  delivery: festive,
  'load-moped': xlForecourt
};

export const photo = (slot: string): ImageMetadata => {
  const hit = Object.entries(files).find(([path]) => path.split('/').pop()!.replace(/\.\w+$/, '') === slot);
  return hit ? hit[1].default : fallback[slot] ?? fallback['storefront-day'];
};

export const hasPhoto = (slot: string) => Object.keys(files).some((path) => path.split('/').pop()!.replace(/\.\w+$/, '') === slot);
