import type { Env } from './env';

export interface Lead {
  id: number; phone: string; name: string | null; lang: string; source: string; campaign: string | null;
  intent: string | null; model: string | null; stage: string; showroom: string; bot: number; attention: number; opted_out: number; no_answer: number; consent_at: string | null; consent_how: string | null;
  notes: string | null; next_at: string | null; lost_reason: string | null; last_in_at: string | null;
  created_at: string; updated_at: string;
}

export const getLead = (env: Env, id: number) => env.DB.prepare('SELECT * FROM leads WHERE id = ?').bind(id).first<Lead>();
export const leadByPhone = (env: Env, phone: string) => env.DB.prepare('SELECT * FROM leads WHERE phone = ?').bind(phone).first<Lead>();

export async function upsertLead(env: Env, phone: string, fields: Partial<Lead>) {
  const existing = await leadByPhone(env, phone);
  if (existing) return existing;
  const keys = Object.keys(fields);
  const sql = `INSERT INTO leads (phone${keys.map((k) => ', ' + k).join('')}) VALUES (?${keys.map(() => ', ?').join('')}) RETURNING *`;
  const lead = await env.DB.prepare(sql).bind(phone, ...Object.values(fields)).first<Lead>();
  await logEvent(env, lead!.id, 'created', fields.source ?? null);
  return lead!;
}

const EDITABLE = ['name', 'lang', 'source', 'campaign', 'intent', 'model', 'stage', 'showroom', 'bot', 'attention', 'opted_out', 'no_answer', 'consent_at', 'consent_how', 'notes', 'next_at', 'lost_reason', 'last_in_at'] as const;

export async function updateLead(env: Env, id: number, fields: Record<string, unknown>) {
  const keys = Object.keys(fields).filter((k): k is (typeof EDITABLE)[number] => (EDITABLE as readonly string[]).includes(k));
  if (!keys.length) return getLead(env, id);
  const sql = `UPDATE leads SET ${keys.map((k) => `${k} = ?`).join(', ')}, updated_at = datetime('now') WHERE id = ? RETURNING *`;
  return env.DB.prepare(sql).bind(...keys.map((k) => fields[k] ?? null), id).first<Lead>();
}

export const logEvent = (env: Env, leadId: number, kind: string, detail: string | null) =>
  env.DB.prepare('INSERT INTO events (lead_id, kind, detail) VALUES (?, ?, ?)').bind(leadId, kind, detail).run();

export async function addMessage(env: Env, leadId: number, dir: 'in' | 'out', author: string, body: string, waId: string | null) {
  const r = await env.DB.prepare('INSERT OR IGNORE INTO messages (lead_id, dir, author, body, wa_id) VALUES (?, ?, ?, ?, ?)')
    .bind(leadId, dir, author, body, waId).run();
  return r.meta.changes > 0;
}

export const recentMessages = (env: Env, leadId: number, limit: number) =>
  env.DB.prepare('SELECT * FROM (SELECT * FROM messages WHERE lead_id = ? ORDER BY id DESC LIMIT ?) ORDER BY id').bind(leadId, limit)
    .all<{ id: number; dir: string; author: string; body: string; status: string | null; at: string }>().then((r) => r.results);
