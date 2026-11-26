const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string) => (path.startsWith('/') ? `${base}${path}` : path);

export const abs = (path: string) => new URL(url(path), import.meta.env.SITE).href;

export const noindex = import.meta.env.PUBLIC_INDEX !== 'true';
