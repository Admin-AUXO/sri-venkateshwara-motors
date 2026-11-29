import { copy, type Lang } from '../data/i18n';
import { models } from '../data/models';
import { site } from '../data/site';
import { abs } from './url';
import { trustSite } from './sites';

export const summary = () =>
  [
    `# ${site.name} (${site.names.kn}, ${site.names.ta})`,
    '',
    `> TVS two-wheelers, and second-hand two-wheelers of every make at Trust Sri Venkateshwara Motors (ground floor, 502/1, Chandapura–Anekal Road, Kavalahosahalli, Anekal; ${trustSite}/). TVS showroom: ${site.street}, ${site.locality}, ${site.region} ${site.postcode}, India. Phone ${site.phoneDisplay}. Riders come from ${site.areas.join(', ')}.`,
    '',
    'Design preview, not approved by the dealer or TVS Motor Company.',
    '',
    '## Contact',
    `- Phone: ${site.phoneDisplay} (${site.phoneE164})`,
    `- WhatsApp: https://wa.me/${site.whatsapp}`,
    `- Google Maps: ${site.mapsUrl}`,
    '- Hours (unconfirmed): Monday to Saturday 09:00-19:00, Sunday 09:00-17:00 (IST)',
    '- WhatsApp: write in Kannada, Tamil or English',
    '',
    '## Models (stock to be confirmed)',
    ...models.map((m) => `- TVS ${m.name}: ${m.segment}, ${m.engine}, ${m.economy}. ${m.pitch.en}`),
    '',
    '## Pages',
    `- English: ${abs('/')}`,
    `- Kannada: ${abs('/kn/')}`,
    `- Tamil: ${abs('/ta/')}`,
    `- Full text: ${abs('/llms-full.txt')}`
  ].join('\n');

export const faq = (lang: Lang) => {
  const t = copy[lang];
  return [`## ${t.faq.title}`, '', ...t.faq.items.flatMap((f) => [`### ${f.q}`, f.a, ''])].join('\n');
};

export const steps = (lang: Lang) => {
  const t = copy[lang];
  return [`## ${t.after.title}`, '', t.after.intro, '', ...t.after.steps.map((s, i) => `${i + 1}. **${s.title}.** ${s.body}`)].join('\n');
};

export const text = (body: string) => new Response(body + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
