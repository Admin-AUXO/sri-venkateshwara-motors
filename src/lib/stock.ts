import type { ImageMetadata } from 'astro';
import { stock as sample, type UsedBike } from '../data/used';

const kinds = ['bike', 'scooter', 'moped'];
const statuses = ['available', 'reserved', 'sold'];

const parseCsv = (text: string) => {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') (cell += '"'), i++;
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') row.push(cell), (cell = '');
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell), rows.push(row), (row = []), (cell = '');
    } else cell += c;
  }
  if (cell || row.length) row.push(cell), rows.push(row);
  return rows.filter((r) => r.some((c) => c.trim()));
};

const toBike = (rec: Record<string, string>, line: number): UsedBike => {
  const n = (k: string) => {
    const v = Number(String(rec[k] ?? '').replace(/[₹,\s]/g, ''));
    if (!Number.isFinite(v) || v <= 0) throw new Error(`Stock sheet row ${line}: "${k}" must be a positive number, got "${rec[k]}"`);
    return v;
  };
  const s = (k: string) => {
    const v = (rec[k] ?? '').trim();
    if (!v) throw new Error(`Stock sheet row ${line}: "${k}" is empty`);
    return v;
  };
  const kind = s('kind').toLowerCase();
  const status = s('status').toLowerCase();
  const reg = s('reg').toUpperCase();
  const added = s('added');
  if (!kinds.includes(kind)) throw new Error(`Stock sheet row ${line}: kind must be bike, scooter or moped`);
  if (!statuses.includes(status)) throw new Error(`Stock sheet row ${line}: status must be available, reserved or sold`);
  if (reg !== 'KA' && reg !== 'TN') throw new Error(`Stock sheet row ${line}: reg must be KA or TN`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(added)) throw new Error(`Stock sheet row ${line}: added must be YYYY-MM-DD`);
  return { id: s('id').toLowerCase(), make: s('make'), model: s('model'), kind: kind as UsedBike['kind'], year: n('year'), km: n('km'), owner: n('owner'), reg: reg as UsedBike['reg'], price: n('price'), status: status as UsedBike['status'], added };
};

const load = async (): Promise<{ bikes: UsedBike[]; sample: boolean }> => {
  const src = import.meta.env.STOCK_CSV_URL ?? process.env.STOCK_CSV_URL;
  if (!src) return { bikes: sample, sample: true };
  const res = await fetch(src);
  if (!res.ok) throw new Error(`Stock sheet fetch failed: ${res.status}`);
  const [head, ...rows] = parseCsv(await res.text());
  const keys = head.map((h) => h.trim().toLowerCase());
  const bikes = rows.map((r, i) => toBike(Object.fromEntries(keys.map((k, j) => [k, r[j] ?? ''])), i + 2));
  const dup = bikes.find((b, i) => bikes.findIndex((x) => x.id === b.id) !== i);
  if (dup) throw new Error(`Stock sheet: id "${dup.id}" appears twice`);
  return { bikes, sample: false };
};

let cached: ReturnType<typeof load> | undefined;

export const getStock = async () => {
  cached ??= load();
  const { bikes, sample: isSample } = await cached;
  const listed = bikes.filter((b) => b.status !== 'sold').sort((a, b) => b.added.localeCompare(a.added));
  return { bikes: listed, all: bikes, sample: isSample };
};

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/used/*/*.{jpg,jpeg,png,webp}', { eager: true });

export const photosOf = (id: string) =>
  Object.entries(files)
    .filter(([p]) => p.split('/').at(-2) === id)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, m]) => m.default);
