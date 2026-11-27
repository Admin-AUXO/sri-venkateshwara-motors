import type { Env } from './env';
import { addMessage, leadByPhone, logEvent, recentMessages, updateLead, upsertLead, type Lead } from './db';
import { runAgent, type Turn } from './agent';
import { markRead, sendButtons, sendText, type Inbound } from './wa';
import { detectLang, parseWebTag } from './util';
import { optCommand, optReply } from './care';

const fallback: Record<string, string> = {
  en: 'Thanks for your message! Someone from our showroom team will get back to you soon.',
  kn: 'ನಿಮ್ಮ ಮೆಸೇಜ್‌ಗೆ ಧನ್ಯವಾದ. ಶೋರೂಂನಿಂದ ಯಾರಾದರೂ ಬೇಗ ಉತ್ತರಿಸುತ್ತಾರೆ.',
  ta: 'உங்க மெசேஜுக்கு நன்றி! எங்க ஷோரூம் டீமிலிருந்து ஒருவர் சீக்கிரம் பதில் சொல்வாங்க.'
};

export const nowIst = (d = new Date()) =>
  d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export async function recordInbound(env: Env, m: Inbound) {
  const tag = parseWebTag(m.body);
  const lang = detectLang(m.body.replace(/\(web:[^)]*\)/, ''));
  const known = await leadByPhone(env, m.from);
  const lead = known ?? await upsertLead(env, m.from, {
    name: m.name, lang: lang ?? 'en', source: tag ? 'website' : 'whatsapp', campaign: tag?.campaign ?? null, intent: tag?.intent ?? null
  });
  const fresh = await addMessage(env, lead.id, 'in', 'customer', m.body, m.waId);
  if (!fresh) return null;
  const patch: Record<string, unknown> = { last_in_at: new Date().toISOString().slice(0, 19).replace('T', ' ') };
  if (known && tag?.intent) patch.intent = tag.intent;
  if (lang && lang !== lead.lang && lang !== 'en') patch.lang = lang;
  if (!m.replyable || !lead.bot) patch.attention = 1;
  const opt = optCommand(m.body);
  if (opt) {
    patch.opted_out = opt === 'stop' ? 1 : 0;
    if (opt === 'stop') await env.DB.prepare("UPDATE jobs SET status = 'skipped', detail = 'opted out', done_at = datetime('now') WHERE lead_id = ? AND status = 'pending'").bind(lead.id).run();
    await logEvent(env, lead.id, opt === 'stop' ? 'opt-out' : 'opt-in', null);
    await updateLead(env, lead.id, patch);
    const text = optReply[opt][lead.lang] ?? optReply[opt].en;
    const id = await sendText(env, lead.phone, text);
    await addMessage(env, lead.id, 'out', 'auto', text, id);
    return null;
  }
  if (lead.stage === 'delivered') { patch.stage = 'service'; patch.attention = 1; }
  if (lead.stage === 'lost') { patch.stage = tag?.intent === 'service' ? 'service' : 'new'; patch.attention = 1; }
  return { lead: (await updateLead(env, lead.id, patch))!, replyable: m.replyable };
}

export async function botReply(env: Env, lead: Lead, waId: string) {
  await markRead(env, waId);
  const history = await recentMessages(env, lead.id, 20);
  const turns: Turn[] = history.map((h) => ({ role: h.dir === 'in' ? 'user' : 'assistant', text: h.body }));
  let reply: string | null;
  let options: string[] = [];
  try {
    const r = await runAgent(env, turns, nowIst());
    const patch: Record<string, unknown> = {};
    if (r.update.name && !lead.name) patch.name = r.update.name;
    if (r.update.model) patch.model = r.update.model;
    if (r.update.intent) patch.intent = r.update.intent;
    if (r.update.preferred_day) patch.notes = [lead.notes, `Preferred day: ${r.update.preferred_day}`].filter(Boolean).join('\n');
    if (r.handoff) {
      Object.assign(patch, { bot: 0, attention: 1 });
      await logEvent(env, lead.id, 'handoff', `${r.handoff.reason}: ${r.handoff.summary}`);
    }
    await updateLead(env, lead.id, patch);
    options = r.handoff ? [] : r.options;
    reply = r.reply ?? (r.handoff ? fallback[lead.lang] ?? fallback.en : null);
  } catch (e) {
    await updateLead(env, lead.id, { bot: 0, attention: 1 });
    await logEvent(env, lead.id, 'bot-error', String(e).slice(0, 500));
    reply = fallback[lead.lang] ?? fallback.en;
  }
  if (!reply) return;
  const id = options.length >= 2 && reply.length <= 1024 ? await sendButtons(env, lead.phone, reply, options) : await sendText(env, lead.phone, reply);
  await addMessage(env, lead.id, 'out', 'bot', options.length >= 2 ? `${reply}\n[${options.join(' | ')}]` : reply, id);
}
