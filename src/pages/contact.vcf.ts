import { site } from '../data/site';
import { abs } from '../lib/url';

export function GET() {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${site.name}`,
    `ORG:${site.name}`,
    'TITLE:TVS two-wheelers',
    `TEL;TYPE=WORK,VOICE:${site.phoneE164}`,
    `ADR;TYPE=WORK:;;${site.street};${site.locality};${site.region};${site.postcode};India`,
    `GEO:${site.geo.lat};${site.geo.lng}`,
    `URL:${abs('/')}`,
    `NOTE:WhatsApp https://wa.me/${site.whatsapp}`,
    'END:VCARD'
  ];
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8', 'Content-Disposition': 'attachment; filename="sri-venkateshwara-motors.vcf"' }
  });
}
