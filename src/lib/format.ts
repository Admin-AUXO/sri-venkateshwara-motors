import { langs, type Lang } from '../data/i18n';

export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

export const weekDays = (lang: Lang) => {
  const hreflang = langs.find((l) => l.code === lang)!.hreflang;
  const weekFmt = new Intl.DateTimeFormat(hreflang, { weekday: 'short', timeZone: 'UTC' });
  return [1, 2, 3, 4, 5, 6, 0].map((n) => ({ n, short: weekFmt.format(new Date(Date.UTC(2026, 10, 1 + n))) }));
};
