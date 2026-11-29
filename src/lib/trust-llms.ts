import { site, showrooms } from '../data/site';
import { usedCopy, bikePath } from '../data/used';
import { trustCopy } from '../data/trust';
import { firstBikeCopy, workBikeCopy, loanPageCopy, homeFaq6 } from '../data/landing';
import { getStock } from './stock';
import { abs } from './url';
import { tvsSite } from './sites';
import { inr } from './format';

export const trustSummary = async () => {
  const r = showrooms.find((s) => s.brand === 'trust')!;
  const { bikes, sample } = await getStock();
  const u = usedCopy.en;
  return [
    `# ${r.name}`,
    '',
    `> Second-hand bikes, scooters and mopeds of every make in Anekal, Karnataka. ${r.street}, ${site.locality}, ${site.region} ${site.postcode}, India (${r.landmark?.en}). Phone and WhatsApp ${site.phoneDisplay}. Open Monday to Saturday 09:00–19:00, Sunday 09:00–17:00 (to be confirmed). Kannada, Tamil and English.`,
    '',
    `Sister business: Sri Venkateshwara Motors, the TVS showroom on Anekal–Hosur Road, about 2 km south (${tvsSite}/). Design preview, not yet approved by the dealer.`,
    '',
    `## Bikes in stock${sample ? ' (sample listings for the preview)' : ''}`,
    ...bikes.map((b) => `- [${b.make} ${b.model}, ${b.year}, ${b.km.toLocaleString('en-IN')} km, ${u.owner(b.owner)}, ${u.reg[b.reg]}: ${inr(b.price)} asking](${abs(bikePath('en', b))})`),
    '',
    '## Pages',
    `- Bikes in stock: ${abs('/bikes/')}`,
    `- Your first bike: ${abs('/first-bike/')}`,
    `- A bike for work: ${abs('/bike-for-work/')}`,
    `- Loan on a second-hand bike: ${abs('/loan/')}`,
    `- Sell or exchange a bike: ${abs('/sell/')}`,
    `- Checks and papers: ${abs('/papers/')}`,
    `- Visit: ${abs('/visit/')}`,
    `- Kannada: ${abs('/kn/')}, Tamil: ${abs('/ta/')}`,
    `- Full text: ${abs('/llms-full.txt')}`
  ].join('\n');
};

export const trustFull = async () => {
  const u = usedCopy.en;
  const tc = trustCopy.en;
  const loan = loanPageCopy.en;
  const block = (c: typeof firstBikeCopy.en) => [`## ${c.heroTitle}`, '', c.heroLede, '', ...c.blocks.flatMap((b) => [`### ${b.title}`, '', b.lede, '', ...b.points.map((p) => `- **${p.t}.** ${p.d}`), ''])];
  return [
    await trustSummary(),
    '',
    `## ${tc.howTitle}`,
    '',
    ...tc.how.map((s, i) => `${i + 1}. **${s.t}** (${s.who}). ${s.d}`),
    '',
    `## ${u.checksTitle}`,
    '',
    u.checksLede,
    '',
    ...u.checks.map((c, i) => `${i + 1}. **${c.t}.** ${c.d} Where to look: ${tc.where[i]}.`),
    '',
    `## ${u.papersTitle}`,
    '',
    u.papersLede,
    '',
    ...u.papers.map((p) => `- **${p.t}** (${p.who}): ${p.d}`),
    '',
    u.papersNote,
    '',
    u.borderNote,
    '',
    `## ${u.sellTitle}`,
    '',
    u.sellLede,
    '',
    ...tc.steps.map((s, i) => `${i + 1}. **${s.t}.** ${s.d}`),
    '',
    ...block(firstBikeCopy.en),
    ...block(workBikeCopy.en),
    `## ${loan.heroTitle}`,
    '',
    loan.note,
    '',
    `### ${loan.looksTitle}`,
    '',
    ...loan.looks.map((p) => `- **${p.t}.** ${p.d}`),
    '',
    `### ${loan.docsTitle}`,
    '',
    ...loan.docs.flatMap((d) => [`- **${d.who}:** ${d.list.join('; ')}`]),
    '',
    `### ${loan.downTitle}`,
    '',
    ...loan.down.map((p) => `- **${p.t}.** ${p.d}`),
    '',
    '## Questions',
    '',
    ...[...homeFaq6.en, ...loan.faq].flatMap((f) => [`### ${f.q}`, '', f.a, ''])
  ].join('\n');
};
