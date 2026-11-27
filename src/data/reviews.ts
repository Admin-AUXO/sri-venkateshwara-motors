import { site } from './site';

export interface Review {
  id: string;
  name: string;
  town?: string;
  model?: string;
  month: string;
  lang: 'en' | 'kn' | 'ta';
  text: string;
  source: 'google' | 'whatsapp' | 'in-person';
  sourceUrl?: string;
  translations?: { en?: string; kn?: string; ta?: string };
  consent: true;
  consentOn: string;
  staffNamed?: { name: string; consent: true };
}

export const reviews: Review[] = [];

export const placeId = '';

export const readReviewsUrl = site.mapsUrl;

export const writeReviewUrl = placeId
  ? `https://search.google.com/local/writereview?placeid=${placeId}`
  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name} ${site.locality}`)}`;
