import type { Env } from './env';
import { STAGES } from './env';
import { addMessage, getLead, leadByPhone, logEvent, recentMessages, updateLead, upsertLead } from './db';
import { sendText } from './wa';
import { inWindow, isDate, json, normalisePhone, normaliseReg } from './util';
import { addDays, addVehicle, CALL_GAPS, insuranceRenewed, istToday, scheduleJob, scheduleService, serviceDone, type Vehicle } from './care';

const VIEWS: Record<string, string> = {
  today: "stage NOT IN ('delivered','lost') AND (attention = 1 OR (next_at IS NOT NULL AND next_at <= date('now','+330 minutes')))",
  new: "stage = 'new'",
  open: "stage NOT IN ('delivered','lost')",
  all: '1 = 1'
};

export async function listLeads(env: Env, url: URL) {
  if (url.searchParams.get('view') === 'care') return careList(env);
  const where = VIEWS[url.searchParams.get('view') ?? 'today'] ?? VIEWS.today;
  const q = (url.searchParams.get('q') ?? '').trim();
  const sql = `SELECT l.*, (SELECT body FROM messages m WHERE m.lead_id = l.id ORDER BY id DESC LIMIT 1) AS last_body
    FROM leads l WHERE ${where} ${q ? 'AND (name LIKE ?1 OR phone LIKE ?1 OR model LIKE ?1)' : ''}
    ORDER BY attention DESC, COALESCE(next_at, '9999') ASC, updated_at DESC LIMIT 200`;
  const stmt = env.DB.prepare(sql);
  return json((await (q ? stmt.bind(`%${q}%`) : stmt).all()).results);
}

async function careList(env: Env) {
  const today = istToday();
  const rows = await env.DB.prepare(`SELECT l.*, v.id AS vehicle_id, v.model AS vehicle_model, v.reg_no, v.next_service_on, v.insurance_due_on, v.services_done
    FROM vehicles v JOIN leads l ON l.id = v.lead_id
    WHERE v.next_service_on <= ? OR v.insurance_due_on <= ?
    ORDER BY MIN(v.next_service_on, COALESCE(v.insurance_due_on, '9999')) LIMIT 200`).bind(addDays(today, 7), addDays(today, 30)).all();
  return json(rows.results);
}

export async function leadDetail(env: Env, id: number) {
  const lead = await getLead(env, id);
  if (!lead) return json({ error: 'not found' }, 404);
  const [messages, events, vehicles, jobs] = await Promise.all([
    recentMessages(env, id, 200),
    env.DB.prepare('SELECT kind, detail, at FROM events WHERE lead_id = ? ORDER BY id DESC LIMIT 50').bind(id).all().then((r) => r.results),
    env.DB.prepare('SELECT * FROM vehicles WHERE lead_id = ? ORDER BY id').bind(id).all().then((r) => r.results),
    env.DB.prepare("SELECT kind, due_on, detail FROM jobs WHERE lead_id = ? AND status = 'pending' ORDER BY due_on").bind(id).all().then((r) => r.results)
  ]);
  return json({ lead, messages, events, vehicles, jobs, canReply: inWindow(lead.last_in_at) });
}

export async function patchLead(env: Env, id: number, body: Record<string, unknown>) {
  const before = await getLead(env, id);
  if (!before) return json({ error: 'not found' }, 404);
  if (body.stage != null && !(STAGES as readonly string[]).includes(String(body.stage))) return json({ error: 'bad stage' }, 400);
  if (body.next_at === '') body.next_at = null;
  if (body.next_at != null && !isDate(body.next_at)) return json({ error: 'bad date' }, 400);
  const fields: Record<string, unknown> = { ...body };
  for (const k of ['consent_at', 'consent_how', 'last_in_at', 'opted_out', 'no_answer']) delete fields[k];
  const consentChanged = body.consent !== undefined && Boolean(body.consent) !== Boolean(before.consent_at);
  if (consentChanged) {
    const how = ['in-person', 'phone', 'whatsapp', 'form'].includes(String(body.consent_how)) ? String(body.consent_how) : 'in-person';
    Object.assign(fields, body.consent ? { consent_at: new Date().toISOString().slice(0, 19).replace('T', ' '), consent_how: how, opted_out: 0 } : { consent_at: null, consent_how: null });
  }
  const lead = await updateLead(env, id, fields);
  if (consentChanged) await logEvent(env, id, body.consent ? 'consent' : 'consent-removed', body.consent ? String(fields.consent_how) : null);
  if (body.stage && body.stage !== before.stage) await logEvent(env, id, 'stage', `${before.stage}→${body.stage}`);
  if (body.stage === 'delivered' && before.stage !== 'delivered') {
    const has = await env.DB.prepare('SELECT 1 FROM vehicles WHERE lead_id = ?').bind(id).first();
    if (!has) await addVehicle(env, lead!, {});
  }
  if (lead!.stage === 'test-ride' && lead!.next_at && (body.stage === 'test-ride' || body.next_at !== undefined))
    await scheduleJob(env, id, null, 'test-ride', lead!.next_at, 'Test ride');
  if (body.bot != null && Number(body.bot) !== before.bot) await logEvent(env, id, Number(body.bot) ? 'bot-on' : 'bot-off', null);
  return json(lead);
}

export async function deleteLead(env: Env, id: number, body: Record<string, unknown>) {
  const lead = await getLead(env, id);
  if (!lead) return json({ error: 'not found' }, 404);
  if (body.confirm !== lead.phone.slice(-4)) return json({ error: 'Type the last 4 digits of their number to confirm.', code: 'confirm' }, 400);
  await env.DB.batch(['jobs', 'events', 'messages', 'vehicles'].map((t) => env.DB.prepare(`DELETE FROM ${t} WHERE lead_id = ?`).bind(id))
    .concat(env.DB.prepare('DELETE FROM leads WHERE id = ?').bind(id)));
  return json({ ok: true });
}

export async function createLead(env: Env, body: Record<string, unknown>) {
  const phone = normalisePhone(String(body.phone ?? ''));
  if (!phone) return json({ error: 'Enter a 10-digit mobile number.', code: 'phone' }, 400);
  const dup = await leadByPhone(env, phone);
  if (dup) return json({ error: 'This number is already in the app.', code: 'duplicate', id: dup.id }, 409);
  const source = ['walk-in', 'phone', 'referral', 'other'].includes(String(body.source)) ? String(body.source) : 'walk-in';
  const lead = await upsertLead(env, phone, {
    name: (body.name as string) || null, source, model: (body.model as string) || null, notes: (body.notes as string) || null, bot: 0
  });
  return json(lead, 201);
}

export async function logCall(env: Env, id: number, body: Record<string, unknown>) {
  const outcome = String(body.outcome ?? '');
  if (!['answered', 'no-answer', 'busy', 'wrong-number'].includes(outcome)) return json({ error: 'bad outcome' }, 400);
  const lead = await getLead(env, id);
  if (!lead) return json({ error: 'not found' }, 404);
  await logEvent(env, id, 'call', [outcome, body.note].filter(Boolean).join(': '));
  const patch: Record<string, unknown> = { attention: 0 };
  if (outcome === 'answered') {
    patch.no_answer = 0;
    if (lead.next_at && lead.next_at <= istToday()) patch.next_at = null;
    if (lead.stage === 'new') patch.stage = 'contacted';
  } else if (outcome === 'wrong-number') {
    Object.assign(patch, { stage: 'lost', lost_reason: 'not reachable', next_at: null });
  } else {
    const n = lead.no_answer + 1;
    patch.no_answer = n;
    patch.next_at = n <= CALL_GAPS.length ? addDays(istToday(), CALL_GAPS[n - 1]) : null;
    if (n > CALL_GAPS.length) patch.attention = 1;
  }
  await updateLead(env, id, { no_answer: patch.no_answer ?? lead.no_answer });
  delete patch.no_answer;
  return patchLead(env, id, patch);
}

export async function staffSend(env: Env, id: number, body: Record<string, unknown>) {
  const text = String(body.body ?? '').trim();
  if (!text || text.length > 4000) return json({ error: 'empty or too long' }, 400);
  const lead = await getLead(env, id);
  if (!lead) return json({ error: 'not found' }, 404);
  if (!inWindow(lead.last_in_at)) return json({ error: 'It has been over 24 hours since they wrote. Give them a call instead.', code: 'window' }, 409);
  const waId = await sendText(env, lead.phone, text);
  await addMessage(env, id, 'out', 'staff', text, waId);
  await updateLead(env, id, { attention: 0, stage: lead.stage === 'new' ? 'contacted' : lead.stage });
  return json({ ok: true });
}

export async function stats(env: Env, url: URL) {
  const days = Math.min(365, Math.max(1, Number(url.searchParams.get('days')) || 30));
  const since = `-${days} days`;
  const q = (sql: string) => env.DB.prepare(sql).bind(since).all().then((r) => r.results);
  const today = istToday();
  const care = await env.DB.prepare(`SELECT
      (SELECT COUNT(*) FROM vehicles) AS vehicles,
      (SELECT COUNT(*) FROM vehicles WHERE next_service_on < ?1) AS service_overdue,
      (SELECT COUNT(*) FROM vehicles WHERE next_service_on BETWEEN ?1 AND ?2) AS service_due_30,
      (SELECT COUNT(*) FROM vehicles WHERE insurance_due_on BETWEEN ?1 AND ?2) AS insurance_due_30,
      (SELECT COUNT(*) FROM vehicles WHERE insurance_due_on < ?1) AS insurance_overdue,
      (SELECT COUNT(*) FROM events WHERE kind = 'service' AND at >= datetime('now', ?3)) AS services_logged,
      (SELECT COUNT(*) FROM jobs WHERE status = 'sent' AND done_at >= datetime('now', ?3)) AS auto_sent,
      (SELECT COUNT(*) FROM leads WHERE opted_out = 1) AS opted_out,
      (SELECT COUNT(*) FROM leads WHERE consent_at IS NOT NULL) AS consented,
      (SELECT COUNT(*) FROM vehicles WHERE sold_on <= ?4) AS first_due,
      (SELECT COUNT(*) FROM vehicles WHERE sold_on <= ?4 AND services_done >= 1) AS first_back,
      (SELECT COUNT(*) FROM jobs WHERE kind = 'service-due' AND status = 'sent' AND done_at >= datetime('now', ?3)) AS svc_reminded,
      (SELECT COUNT(*) FROM jobs j WHERE j.kind = 'service-due' AND j.status = 'sent' AND j.done_at >= datetime('now', ?3)
         AND EXISTS (SELECT 1 FROM events e WHERE e.lead_id = j.lead_id AND e.kind = 'service' AND e.at BETWEEN j.done_at AND datetime(j.done_at, '+30 days'))) AS svc_reminded_back,
      (SELECT COUNT(*) FROM leads l WHERE l.stage = 'new' AND l.created_at <= datetime('now', '-1 day')
         AND NOT EXISTS (SELECT 1 FROM events e WHERE e.lead_id = l.id AND e.kind = 'call')
         AND NOT EXISTS (SELECT 1 FROM messages m WHERE m.lead_id = l.id AND m.author = 'staff')) AS not_called_1d`).bind(today, addDays(today, 30), since, addDays(today, -45)).first();
  const [bySource, byStage, byWeek, byModel, activity, reply] = await Promise.all([
    q("SELECT COALESCE(campaign, source) AS key, COUNT(*) AS n, SUM(stage IN ('booked','delivered')) AS won FROM leads WHERE created_at >= datetime('now', ?1) GROUP BY key ORDER BY n DESC"),
    q("SELECT stage AS key, COUNT(*) AS n FROM leads WHERE created_at >= datetime('now', ?1) GROUP BY stage"),
    q("SELECT date(created_at, '+330 minutes', '-6 days', 'weekday 1') AS key, COUNT(*) AS n FROM leads WHERE created_at >= datetime('now', ?1) GROUP BY key ORDER BY key"),
    q("SELECT model AS key, COUNT(*) AS n FROM leads WHERE model IS NOT NULL AND created_at >= datetime('now', ?1) GROUP BY model ORDER BY n DESC LIMIT 10"),
    q("SELECT kind AS key, COUNT(*) AS n FROM events WHERE at >= datetime('now', ?1) AND kind IN ('call','handoff','bot-error') GROUP BY kind"),
    q(`SELECT SUM(first_out IS NOT NULL) AS replied, COUNT(*) AS total, SUM(first_author = 'bot') AS by_bot,
         CAST(ROUND(AVG((julianday(first_out) - julianday(first_in)) * 1440)) AS INTEGER) AS avg_minutes
       FROM (SELECT f.*,
         (SELECT MIN(at) FROM messages WHERE lead_id = f.id AND dir = 'out' AND author IN ('bot', 'staff') AND at >= f.first_in) AS first_out,
         (SELECT author FROM messages WHERE lead_id = f.id AND dir = 'out' AND author IN ('bot', 'staff') AND at >= f.first_in ORDER BY at, id LIMIT 1) AS first_author
       FROM (SELECT l.id, (SELECT MIN(at) FROM messages WHERE lead_id = l.id AND dir = 'in') AS first_in
             FROM leads l WHERE l.created_at >= datetime('now', ?1)) f
       WHERE f.first_in IS NOT NULL)`)
  ]);
  return json({ days, care, bySource, byStage, byWeek, byModel, activity, reply: reply[0], plausible: env.PLAUSIBLE_URL || null });
}

export async function createVehicle(env: Env, leadId: number, body: Record<string, unknown>) {
  const lead = await getLead(env, leadId);
  if (!lead) return json({ error: 'not found' }, 404);
  const v = await addVehicle(env, lead, { model: (body.model as string) || null, reg_no: (body.reg_no as string) || null, sold_on: (body.sold_on as string) || null });
  return json(v, 201);
}

export async function vehicleAction(env: Env, id: number, body: Record<string, unknown>) {
  const v = await env.DB.prepare('SELECT * FROM vehicles WHERE id = ?').bind(id).first<Vehicle>();
  if (!v) return json({ error: 'not found' }, 404);
  const on = isDate(body.on) ? body.on : istToday();
  if (body.action === 'service') await serviceDone(env, v, on);
  else if (body.action === 'insurance') await insuranceRenewed(env, v, on);
  else if (body.action === 'edit') {
    const reg = body.reg_no === undefined ? v.reg_no : normaliseReg(body.reg_no);
    const next = isDate(body.next_service_on) ? body.next_service_on : v.next_service_on;
    const ins = isDate(body.insurance_due_on) ? body.insurance_due_on : v.insurance_due_on;
    await env.DB.prepare('UPDATE vehicles SET reg_no = ?, next_service_on = ?, insurance_due_on = ? WHERE id = ?').bind(reg, next, ins, id).run();
    if (next && next !== v.next_service_on) await scheduleService(env, v.lead_id, id, next, 'Service');
    if (ins && ins !== v.insurance_due_on) await scheduleJob(env, v.lead_id, id, 'insurance-due', ins, 'Own-damage renewal');
  } else return json({ error: 'bad action' }, 400);
  return json(await env.DB.prepare('SELECT * FROM vehicles WHERE id = ?').bind(id).first());
}
