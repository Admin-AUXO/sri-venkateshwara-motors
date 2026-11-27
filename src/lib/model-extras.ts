import type { Lang } from '../data/i18n';
import { keySpecs, fullSpecs, variantPrices } from '../data/tvs';
import { chooseCopy } from '../data/copy-choose';
import type { Swatch } from './images';

export const modelExtras = (id: string, power: 'petrol' | 'electric', lang: Lang, colours: Swatch[]) => {
  const c = chooseCopy[lang];
  return {
    colours,
    specs: keySpecs(id, power).filter((s) => !['engine', 'battery', 'range'].includes(s.key)).map((s) => ({ l: c.spec[s.key], v: s.value, n: s.note ?? null, s: s.source ?? null })),
    vars: variantPrices(id),
    full: fullSpecs(id).map((g) => ({ g: g.group === '@variant' ? c.byVariant : g.group === '@other' ? c.otherSites : g.group, rows: g.rows.map((r) => [r.label, r.value]) }))
  };
};
