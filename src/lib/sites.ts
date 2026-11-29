import { url } from './url';

const strip = (u: string) => u.replace(/\/$/, '');

export const isTrust = import.meta.env.PUBLIC_SITE === 'trust';
export const trustSite = strip(import.meta.env.PUBLIC_TRUST_URL ?? 'https://tsvmotors.in');
export const tvsSite = strip(import.meta.env.PUBLIC_TVS_URL ?? 'https://admin-auxo.github.io/sri-venkateshwara-motors');

export const trustHref = (path: string) => (isTrust ? url(path) : trustSite + path);
export const tvsHref = (path: string) => (isTrust ? tvsSite + path : url(path));
