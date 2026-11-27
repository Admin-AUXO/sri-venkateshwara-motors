const enc = new TextEncoder();

export async function hmacHex(secret: string, data: string) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(data));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export function normalisePhone(raw: string) {
  const d = raw.replace(/\D/g, '').replace(/^0+/, '');
  if (d.length === 10) return '91' + d;
  if (d.length === 12 && d.startsWith('91')) return d;
  return null;
}

export function detectLang(text: string): 'en' | 'kn' | 'ta' | null {
  if (/[ಀ-೿]/.test(text)) return 'kn';
  if (/[஀-௿]/.test(text)) return 'ta';
  if (/[a-z]/i.test(text)) return 'en';
  return null;
}

export function parseWebTag(text: string) {
  const m = text.match(/\(web:\s*([^)]+)\)/);
  if (!m) return null;
  const parts = m[1].split('·').map((s) => s.trim()).filter(Boolean);
  const intent = parts[0] ?? null;
  const campaign = parts.slice(1).find((p) => /^[a-z0-9-]+$/.test(p) && p !== intent) ?? null;
  return { intent, campaign };
}

export function inWindow(lastInAt: string | null, now = Date.now()) {
  if (!lastInAt) return false;
  return now - Date.parse(lastInAt.replace(' ', 'T') + 'Z') < 24 * 3600 * 1000;
}

export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });

export const isDate = (s: unknown): s is string =>
  typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && new Date(s + 'T00:00:00Z').toISOString().slice(0, 10) === s;

export const normaliseReg = (s: unknown) => (typeof s === 'string' ? s.toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim() || null : null);
