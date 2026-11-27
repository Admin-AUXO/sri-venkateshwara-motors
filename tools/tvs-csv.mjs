import fs from 'node:fs';

const dir = new URL('../src/data/tvs/', import.meta.url);
const out = new URL('../docs/tvs-specs.csv', import.meta.url);
const esc = (v) => {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
};
const rows = [['model_id', 'model', 'variant', 'group', 'item', 'value', 'source']];
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
  const m = JSON.parse(fs.readFileSync(new URL(f, dir), 'utf8'));
  const add = (variant, group, item, value, source = 'tvsmotor.com') => rows.push([m.id, m.name, variant, group, item, value, source]);
  for (const v of m.variants) {
    if (v.priceBengaluru) add(v.name, 'Price', 'Ex-showroom Bengaluru (INR)', v.priceBengaluru, m.priceSources.join(' '));
    if (v.priceDelhi) add(v.name, 'Price', 'Ex-showroom Delhi (INR)', v.priceDelhi);
    for (const [g, items] of Object.entries(v.specs ?? {})) {
      if (items && typeof items === 'object') for (const [k, val] of Object.entries(items)) add(v.name, g, k, val);
      else add(v.name, 'Variant', g, items);
    }
  }
  for (const [g, items] of Object.entries(m.specs)) for (const [k, v] of Object.entries(items)) add('', g, k, v);
  for (const t of m.thirdParty) add(t.variant ?? '', 'Other sites', `${t.label} (${t.basis})`, t.value, t.source);
  for (const c of m.colours) add(c.variants.join('; '), 'Colour', c.name, `src/assets/tvs/colours/${m.id}/${c.image}`);
  for (const f of m.features) add('', 'Feature: ' + (f.group ?? 'Other'), f.title, f.description ?? '');
}
fs.writeFileSync(out, '\ufeff' + rows.map((r) => r.map(esc).join(',')).join('\n') + '\n');
console.log(rows.length - 1, 'rows');
