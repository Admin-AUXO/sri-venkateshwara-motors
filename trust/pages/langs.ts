import type { Lang } from '../../src/data/i18n';
import { tPath, type TrustPage } from '../../src/data/used';

export const langPaths = () => (['en', 'kn', 'ta'] as Lang[]).map((lang) => ({ params: { lang: lang === 'en' ? undefined : lang }, props: { lang } }));

export const pathsFor = (page: TrustPage) => ({ en: tPath('en', page), kn: tPath('kn', page), ta: tPath('ta', page) });
