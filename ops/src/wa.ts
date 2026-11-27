import type { Env } from './env';
import { hmacHex, safeEqual } from './util';

export async function verifySignature(env: Env, raw: string, header: string | null) {
  if (!header?.startsWith('sha256=')) return false;
  return safeEqual(header.slice(7), await hmacHex(env.WA_APP_SECRET, raw));
}

export interface Inbound {
  waId: string;
  from: string;
  name: string | null;
  body: string;
  replyable: boolean;
}

interface WaMessage {
  id: string;
  from: string;
  type: string;
  text?: { body: string };
  interactive?: { button_reply?: { title: string }; list_reply?: { title: string } };
  button?: { text: string };
  location?: { latitude: number; longitude: number; name?: string; address?: string };
  image?: { caption?: string };
  video?: { caption?: string };
  document?: { caption?: string; filename?: string };
}

interface WaValue {
  contacts?: { wa_id: string; profile?: { name?: string } }[];
  messages?: WaMessage[];
  statuses?: { id: string; status: string }[];
}

function bodyOf(m: WaMessage) {
  switch (m.type) {
    case 'text': return { body: m.text?.body ?? '', replyable: true };
    case 'interactive': return { body: m.interactive?.button_reply?.title ?? m.interactive?.list_reply?.title ?? '', replyable: true };
    case 'button': return { body: m.button?.text ?? '', replyable: true };
    case 'location': return { body: `[location ${m.location?.latitude},${m.location?.longitude}${m.location?.name ? ' ' + m.location.name : ''}]`, replyable: true };
    case 'image': case 'video': case 'document':
      return { body: `[${m.type}${m[m.type]?.caption ? ': ' + m[m.type]!.caption : ''}]`, replyable: false };
    default: return { body: `[${m.type}]`, replyable: false };
  }
}

export function parseWebhook(payload: unknown) {
  const inbound: Inbound[] = [];
  const statuses: { id: string; status: string }[] = [];
  const entries = (payload as { entry?: { changes?: { value?: WaValue }[] }[] })?.entry ?? [];
  for (const e of entries) {
    for (const c of e.changes ?? []) {
      const v = c.value;
      if (!v) continue;
      const names = new Map((v.contacts ?? []).map((x) => [x.wa_id, x.profile?.name ?? null]));
      for (const m of v.messages ?? []) inbound.push({ waId: m.id, from: m.from, name: names.get(m.from) ?? null, ...bodyOf(m) });
      for (const s of v.statuses ?? []) statuses.push({ id: s.id, status: s.status });
    }
  }
  return { inbound, statuses };
}

async function graph(env: Env, payload: object) {
  const base = env.GRAPH_BASE || 'https://graph.facebook.com';
  const res = await fetch(`${base}/${env.GRAPH_VERSION}/${env.WA_PHONE_ID}/messages`, {
    method: 'POST',
    headers: { authorization: `Bearer ${env.WA_TOKEN}`, 'content-type': 'application/json' },
    body: JSON.stringify({ messaging_product: 'whatsapp', ...payload })
  });
  if (!res.ok) throw new Error(`WhatsApp API ${res.status}: ${await res.text()}`);
  return res.json() as Promise<{ messages?: { id: string }[] }>;
}

export async function sendText(env: Env, to: string, body: string) {
  const r = await graph(env, { recipient_type: 'individual', to, type: 'text', text: { preview_url: true, body } });
  return r.messages?.[0]?.id ?? null;
}

export async function sendButtons(env: Env, to: string, body: string, options: string[]) {
  const r = await graph(env, {
    recipient_type: 'individual', to, type: 'interactive',
    interactive: { type: 'button', body: { text: body.slice(0, 1024) }, action: { buttons: options.map((title, i) => ({ type: 'reply', reply: { id: 'opt' + i, title } })) } }
  });
  return r.messages?.[0]?.id ?? null;
}

export async function sendTemplate(env: Env, to: string, name: string, lang: string, params: string[]) {
  const r = await graph(env, {
    recipient_type: 'individual', to, type: 'template',
    template: { name, language: { code: lang }, components: [{ type: 'body', parameters: params.map((text) => ({ type: 'text', text: text || '-' })) }] }
  });
  return r.messages?.[0]?.id ?? null;
}

export async function markRead(env: Env, waId: string) {
  await graph(env, { status: 'read', message_id: waId, typing_indicator: { type: 'text' } }).catch(() => null);
}
