import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });

const slotOf = (path: string) => path.split('/').pop()!.replace(/\.\w+$/, '');

export const photo = (slot: string): ImageMetadata | undefined => {
  const hit = Object.entries(files).find(([path]) => slotOf(path) === slot);
  return hit?.[1].default;
};
