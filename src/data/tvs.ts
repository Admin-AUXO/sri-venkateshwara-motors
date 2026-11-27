import type { ImageMetadata } from 'astro';

export type SpecKey = 'engine' | 'battery' | 'power' | 'torque' | 'range' | 'speed' | 'charge' | 'weight' | 'tank' | 'seat' | 'clearance' | 'brakes';

interface Row {
  label: string;
  value: string;
}

interface Raw {
  id: string;
  name: string;
  segment: string;
  highlights: Record<string, string>;
  variants: { name: string; priceBengaluru: number | null; priceDelhi: number | null; specs?: Record<string, Record<string, string> | string> }[];
  colours: { name: string; image: string; kind: 'bike' | 'detail'; variants: string[] }[];
  specs: Record<string, Record<string, string>>;
  thirdParty: { variant: string | null; label: string; value: string; basis: string; source: string }[];
}

const raw = import.meta.glob<Raw>('./tvs/*.json', { eager: true, import: 'default' });
const images = import.meta.glob<{ default: ImageMetadata }>('../assets/tvs/colours/*/*.webp', { eager: true });

export const tvsData = (id: string) => raw[`./tvs/${id}.json`];

export const colourImage = (id: string, file: string) => images[`../assets/tvs/colours/${id}/${file}`]?.default;

const petrolKeys: SpecKey[] = ['engine', 'power', 'torque', 'weight', 'tank', 'seat', 'clearance', 'brakes'];
const electricKeys: SpecKey[] = ['battery', 'range', 'speed', 'power', 'charge', 'weight', 'seat', 'clearance'];

const match: Record<SpecKey, RegExp> = {
  engine: /^(displacement|engine capacity|piston displacement|capacity)\b/i,
  battery: /(battery pack energy|installed capacity|battery capacity|^battery$)/i,
  power: /^(max(imum)?\.? power|peak power|power)\b/i,
  torque: /^(max(imum)?\.? torque|peak torque|torque)\b/i,
  range: /(idc|range)/i,
  speed: /^(top speed|max(imum)? speed)/i,
  charge: /^charging/i,
  weight: /^(kerb weight|weight)/i,
  tank: /^fuel tank/i,
  seat: /^(seat|saddle) height/i,
  clearance: /^ground clearance/i,
  brakes: /^(front brake|front \(brake\)|front$)/i
};

const rowsOf = (d: Raw): Row[] => {
  const out: Row[] = [];
  for (const [label, value] of Object.entries(d.highlights ?? {})) out.push({ label, value });
  for (const g of Object.values(d.specs ?? {})) for (const [label, value] of Object.entries(g ?? {})) out.push({ label, value });
  const v0 = d.variants[0]?.specs ?? {};
  for (const g of Object.values(v0)) if (g && typeof g === 'object') for (const [label, value] of Object.entries(g)) out.push({ label, value });
  return out;
};

const short = (v: string) => v.split(/;\s|\n/)[0].replace(/\s*\([^()]*\)\s*$/, '').replace(/\s+/g, ' ').trim();

const unitCase: Record<string, string> = { kw: 'kW', ps: 'PS', bhp: 'bhp', nm: 'Nm', rpm: 'rpm', kg: 'kg', mm: 'mm', cc: 'cc', kwh: 'kWh' };

const spaced = (v: string) =>
  v
    .replace(/(\d)\s*(kw|ps|bhp|nm|rpm|kg|mm|cc|kwh)\b/gi, (_, n, u) => `${n} ${unitCase[u.toLowerCase()]}`)
    .replace(/\s*@\s*/g, ' @ ')
    .replace(/\bengine\s+rpm\b/i, 'rpm')
    .replace(/\bkmph\b/i, 'km/h')
    .replace(/\s+/g, ' ')
    .trim();

const norm = (key: SpecKey, raw: string): { value: string; note?: string } => {
  const t = raw.trim();
  if (key === 'weight') {
    const found = [...t.matchAll(/(\d+(?:\.\d+)?)\s*kgs?\b/gi)].map((m) => Number(m[1]));
    const bare = t.match(/^(\d+(?:\.\d+)?)$/);
    const all = found.length ? found : bare ? [Number(bare[1])] : [];
    if (!all.length) return { value: spaced(t) };
    const lo = Math.min(...all);
    const hi = Math.max(...all);
    return { value: lo === hi ? `${lo} kg` : `${lo} to ${hi} kg` };
  }
  if (key === 'clearance' || key === 'seat') return { value: spaced(t.replace(/^(\d+(?:\.\d+)?)$/, '$1 mm')) };
  if (key === 'tank') return { value: t.replace(/^(\d+(?:\.\d+)?)(\s*±\s*[\d.]+)?\s*(?:ltrs?|litres?|l)?$/i, (_, n, pm) => `${n}${pm ?? ''} L`) };
  if (key === 'torque' || key === 'power') {
    const body = t.replace(/[,\s]+Urban\b.*$/i, '');
    const m = body.match(/^([^\d]*[A-Za-z][^\d]*?)\s*[:\-–]\s*(\d.*)$/);
    return m ? { value: spaced(m[2]), note: m[1].trim() } : { value: spaced(body) };
  }
  return { value: spaced(t) };
};

export const keySpecs = (id: string, power: 'petrol' | 'electric') => {
  const d = tvsData(id);
  if (!d) return [];
  const rows = rowsOf(d);
  const tp = d.thirdParty.filter((t) => !t.variant || t.variant === d.variants[0]?.name);
  const found: { key: SpecKey; value: string; note?: string; source?: string }[] = [];
  for (const key of power === 'electric' ? electricKeys : petrolKeys) {
    const r = rows.find((x) => match[key].test(x.label.trim()) && x.value);
    if (r) found.push({ key, ...norm(key, short(r.value)) });
    else {
      const t = tp.find((x) => match[key].test(x.label.trim()) && x.basis !== 'owner-reported');
      if (t) found.push({ key, ...norm(key, short(t.value)), source: new URL(t.source).hostname.replace(/^www\./, '') });
    }
    if (found.length === 6) break;
  }
  return found;
};

export const fullSpecs = (id: string) => {
  const d = tvsData(id);
  if (!d) return [];
  const groups = Object.entries(d.specs ?? {}).map(([group, items]) => ({ group, rows: Object.entries(items ?? {}).map(([label, value]) => ({ label, value })) }));
  const varRows = d.variants.flatMap((v) =>
    Object.entries(v.specs ?? {}).flatMap(([g, items]) => (items && typeof items === 'object' ? Object.entries(items).map(([label, value]) => ({ label: `${label} (${v.name})`, value })) : [{ label: `${g} (${v.name})`, value: String(items) }]))
  );
  if (varRows.length) groups.push({ group: '@variant', rows: varRows });
  const known = new Set(groups.flatMap((g) => g.rows.map((r) => r.label.toLowerCase())));
  const tpRows = d.thirdParty.filter((t) => !/mileage/i.test(t.label) && !known.has(t.label.toLowerCase())).map((t) => ({ label: t.variant ? `${t.label} (${t.variant})` : t.label, value: `${t.value} · ${new URL(t.source).hostname.replace(/^www\./, '')}` }));
  if (tpRows.length) groups.push({ group: '@other', rows: tpRows });
  return groups.filter((g) => g.rows.length);
};

export const variantPrices = (id: string) => (tvsData(id)?.variants ?? []).filter((v) => v.priceBengaluru).map((v) => ({ name: v.name, price: v.priceBengaluru! }));

export const coloursOf = (id: string) => (tvsData(id)?.colours ?? []).filter((c) => colourImage(id, c.image));
