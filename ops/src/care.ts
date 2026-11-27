import type { Env } from './env';
import { getLead, logEvent, updateLead, type Lead } from './db';
import { sendTemplate, sendText } from './wa';
import { inWindow, isDate, normaliseReg } from './util';
import { models } from '../../src/data/models.ts';
import { site } from '../../src/data/site.ts';

export interface Vehicle {
  id: number; lead_id: number; model: string | null; reg_no: string | null; power: string; sold_on: string;
  services_done: number; last_service_on: string | null; next_service_on: string | null; insurance_due_on: string | null;
}

export type MessageKind = 'service-due' | 'insurance-due' | 'review' | 'test-ride';
export type JobKind = MessageKind | 'service-lapsed';

const PETROL_FREE = [1, 6, 12];
const EV_FIRST = [6, 12];
export const LEAD_DAYS = { 'service-due': 5, 'insurance-due': 21, review: -3, 'test-ride': 0, 'service-lapsed': -30 } as const;
export const CALL_GAPS = [1, 2, 4];

export const istToday = (now = Date.now()) => new Date(now + 330 * 60000).toISOString().slice(0, 10);

export function addMonths(date: string, n: number) {
  const [y, m, d] = date.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1 + n, 1));
  const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  t.setUTCDate(Math.min(d, last));
  return t.toISOString().slice(0, 10);
}

export const addDays = (date: string, n: number) => new Date(Date.parse(date + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);

export function nextServiceOn(v: Pick<Vehicle, 'power' | 'sold_on' | 'services_done' | 'last_service_on'>) {
  const plan = v.power === 'electric' ? EV_FIRST : PETROL_FREE;
  if (v.services_done < plan.length) return addMonths(v.sold_on, plan[v.services_done]);
  const gap = v.power === 'electric' ? 12 : 6;
  return addMonths(v.last_service_on ?? addMonths(v.sold_on, plan[plan.length - 1]), gap);
}

export const isFreeService = (v: Pick<Vehicle, 'power' | 'services_done'>) => v.power !== 'electric' && v.services_done < PETROL_FREE.length;

export function powerOf(model: string | null) {
  const m = !model ? null : models.find((x) => model.toLowerCase().includes(x.name.toLowerCase()) || x.name.toLowerCase().includes(model.toLowerCase()));
  return m?.power ?? 'petrol';
}

export async function scheduleJob(env: Env, leadId: number, vehicleId: number | null, kind: JobKind, eventOn: string, detail: string) {
  await env.DB.prepare("UPDATE jobs SET status = 'replaced', done_at = datetime('now') WHERE lead_id = ? AND kind = ? AND status = 'pending' AND COALESCE(vehicle_id, 0) = ?")
    .bind(leadId, kind, vehicleId ?? 0).run();
  const due = jobDueOn(kind, eventOn);
  if (!due) return;
  await env.DB.prepare(`INSERT INTO jobs (lead_id, vehicle_id, kind, due_on, detail) VALUES (?, ?, ?, ?, ?)
    ON CONFLICT (lead_id, vehicle_id, kind, due_on) DO UPDATE SET status = 'pending', detail = excluded.detail, done_at = NULL`)
    .bind(leadId, vehicleId, kind, due, detail).run();
}

export const STALE_DAYS = 3;

export function jobDueOn(kind: JobKind, eventOn: string, today = istToday()) {
  const due = addDays(eventOn, -LEAD_DAYS[kind]);
  if (due >= today) return due;
  const anchor = due > eventOn ? due : eventOn;
  return anchor >= addDays(today, -STALE_DAYS) ? today : null;
}

export async function scheduleService(env: Env, leadId: number, vehicleId: number, next: string, detail: string) {
  await scheduleJob(env, leadId, vehicleId, 'service-due', next, detail);
  await scheduleJob(env, leadId, vehicleId, 'service-lapsed', next, detail);
}

export async function addVehicle(env: Env, lead: Lead, input: { model?: string | null; reg_no?: string | null; sold_on?: string | null }) {
  const sold = isDate(input.sold_on) ? input.sold_on : istToday();
  const model = input.model || lead.model;
  const base = { power: powerOf(model), sold_on: sold, services_done: 0, last_service_on: null };
  const next = nextServiceOn(base);
  const insurance = addMonths(sold, 12);
  const v = await env.DB.prepare('INSERT INTO vehicles (lead_id, model, reg_no, power, sold_on, next_service_on, insurance_due_on) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING *')
    .bind(lead.id, model, normaliseReg(input.reg_no), base.power, sold, next, insurance).first<Vehicle>();
  await scheduleService(env, lead.id, v!.id, next, '1st service');
  await scheduleJob(env, lead.id, v!.id, 'insurance-due', insurance, 'Own-damage renewal');
  await scheduleJob(env, lead.id, v!.id, 'review', sold, 'After delivery');
  await logEvent(env, lead.id, 'vehicle', `${model ?? 'vehicle'} sold ${sold}`);
  return v!;
}

export async function serviceDone(env: Env, v: Vehicle, on: string) {
  const done = { ...v, services_done: v.services_done + 1, last_service_on: on };
  const next = nextServiceOn(done);
  await env.DB.prepare('UPDATE vehicles SET services_done = ?, last_service_on = ?, next_service_on = ? WHERE id = ?').bind(done.services_done, on, next, v.id).run();
  await scheduleService(env, v.lead_id, v.id, next, isFreeService(done) ? `Free service ${done.services_done + 1}` : 'Paid service');
  await logEvent(env, v.lead_id, 'service', `Service ${done.services_done} on ${on}; next ${next}`);
}

export async function insuranceRenewed(env: Env, v: Vehicle, on: string) {
  const due = addMonths(v.insurance_due_on && v.insurance_due_on > on ? v.insurance_due_on : on, 12);
  await env.DB.prepare('UPDATE vehicles SET insurance_due_on = ? WHERE id = ?').bind(due, v.id).run();
  await scheduleJob(env, v.lead_id, v.id, 'insurance-due', due, 'Own-damage renewal');
  await logEvent(env, v.lead_id, 'insurance', `Renewed ${on}; next ${due}`);
}

const fmtDate = (d: string, lang: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString(lang === 'kn' ? 'kn-IN' : lang === 'ta' ? 'ta-IN' : 'en-IN', { day: 'numeric', month: 'long', timeZone: 'UTC' });

type Text = (p: { name: string; model: string; date: string; review: string; phone: string }) => string;

const hi = { en: (n: string) => (n ? `Hi ${n},` : 'Hi,'), kn: (n: string) => (n ? `ನಮಸ್ಕಾರ ${n} ಅವರೇ,` : 'ನಮಸ್ಕಾರ,'), ta: (n: string) => (n ? `வணக்கம் ${n},` : 'வணக்கம்,') };
const stop = { en: 'Reply STOP to stop reminders.', kn: 'ರಿಮೈಂಡರ್ ಬೇಡವಾದರೆ STOP ಎಂದು ಕಳಿಸಿ.', ta: 'நினைவூட்டல் வேண்டாம் என்றால் STOP என்று அனுப்புங்க.' };

export const texts: Record<MessageKind, Record<'en' | 'kn' | 'ta', Text>> = {
  'service-due': {
    en: (p) => `${hi.en(p.name)} your TVS ${p.model} is due for service around ${p.date}. Reply with a day that suits you and we'll keep a slot ready. ${site.name}, ${p.phone}. ${stop.en}`,
    kn: (p) => `${hi.kn(p.name)} ನಿಮ್ಮ TVS ${p.model} ಸರ್ವಿಸ್ ${p.date} ಹತ್ತಿರ ಇದೆ. ನಿಮಗೆ ಯಾವ ದಿನ ಆಗುತ್ತೆ ತಿಳಿಸಿ, ಸ್ಲಾಟ್ ಇಟ್ಟಿರುತ್ತೇವೆ. ${site.names.kn}, ${p.phone}. ${stop.kn}`,
    ta: (p) => `${hi.ta(p.name)} உங்க TVS ${p.model} சர்வீஸ் ${p.date} அருகில் வருது. உங்களுக்கு எந்த நாள் வசதின்னு சொல்லுங்க, ஸ்லாட் வெச்சிருப்போம். ${site.names.ta}, ${p.phone}. ${stop.ta}`
  },
  'insurance-due': {
    en: (p) => `${hi.en(p.name)} the own-damage insurance on your TVS ${p.model} is due for renewal on ${p.date}. Want help renewing it in time? Just reply here. ${stop.en}`,
    kn: (p) => `${hi.kn(p.name)} ನಿಮ್ಮ TVS ${p.model} ಓನ್-ಡ್ಯಾಮೇಜ್ ಇನ್ಶೂರೆನ್ಸ್ ${p.date} ರಂದು ರಿನ್ಯೂ ಆಗಬೇಕು. ಸಮಯಕ್ಕೆ ರಿನ್ಯೂ ಮಾಡಲು ಸಹಾಯ ಬೇಕಾದರೆ ಇಲ್ಲೇ ಉತ್ತರಿಸಿ. ${stop.kn}`,
    ta: (p) => `${hi.ta(p.name)} உங்க TVS ${p.model} ஓன்-டேமேஜ் இன்ஷூரன்ஸ் ${p.date} அன்று புதுப்பிக்கணும். நேரத்துல புதுப்பிக்க உதவி வேணும்னா இங்கேயே பதில் சொல்லுங்க. ${stop.ta}`
  },
  review: {
    en: (p) => `${hi.en(p.name)} hope you're enjoying your new TVS ${p.model}. If you have a minute, we'd love to hear how your experience with us was: ${p.review} Thank you!`,
    kn: (p) => `${hi.kn(p.name)} ನಿಮ್ಮ ಹೊಸ TVS ${p.model} ಚೆನ್ನಾಗಿ ಓಡ್ತಿದೆ ಅಂದುಕೊಳ್ಳುತ್ತೇವೆ. ಒಂದು ನಿಮಿಷ ಇದ್ದರೆ, ನಮ್ಮ ಜೊತೆ ನಿಮ್ಮ ಅನುಭವ ಹೇಗಿತ್ತು ಅಂತ ಇಲ್ಲಿ ಬರೆಯಿರಿ: ${p.review} ಧನ್ಯವಾದ!`,
    ta: (p) => `${hi.ta(p.name)} உங்க புது TVS ${p.model} நல்லா ஓடுதுன்னு நம்புறோம். ஒரு நிமிஷம் இருந்தா, எங்களோட உங்க அனுபவம் எப்படி இருந்ததுன்னு இங்கே எழுதுங்க: ${p.review} நன்றி!`
  },
  'test-ride': {
    en: (p) => `${hi.en(p.name)} looking forward to your TVS ${p.model} test ride today. Please bring your driving licence. Directions: ${site.directionsUrl}`,
    kn: (p) => `${hi.kn(p.name)} ಇವತ್ತು ನಿಮ್ಮ TVS ${p.model} ಟೆಸ್ಟ್ ರೈಡ್‌ಗೆ ಕಾಯುತ್ತಿದ್ದೇವೆ. ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್ ತನ್ನಿ. ದಾರಿ: ${site.directionsUrl}`,
    ta: (p) => `${hi.ta(p.name)} இன்னைக்கு உங்க TVS ${p.model} டெஸ்ட் ரைடுக்காக காத்திருக்கோம். டிரைவிங் லைசென்ஸ் கொண்டு வாங்க. வழி: ${site.directionsUrl}`
  }
};

const TEMPLATE_ENV: Record<MessageKind, keyof Env> = { 'service-due': 'TPL_SERVICE', 'insurance-due': 'TPL_INSURANCE', review: 'TPL_REVIEW', 'test-ride': 'TPL_TEST_RIDE' };

export function templateParams(kind: MessageKind, p: { name: string; model: string; date: string; review: string }) {
  return kind === 'review' ? [p.name, p.model, p.review] : [p.name, p.model, p.date];
}

async function runJob(env: Env, job: { id: number; lead_id: number; vehicle_id: number | null; kind: JobKind; detail: string | null }) {
  const lead = await getLead(env, job.lead_id);
  const done = (status: string, note?: string) =>
    env.DB.prepare("UPDATE jobs SET status = ?, done_at = datetime('now'), detail = COALESCE(?, detail) WHERE id = ?").bind(status, note ?? null, job.id).run();
  if (!lead) return done('skipped', 'lead deleted');
  if (job.kind === 'review' && !env.REVIEW_URL) return done('skipped', 'no review link set');
  if (job.kind === 'test-ride' && lead.stage !== 'test-ride') return done('skipped', 'stage changed');
  const v = job.vehicle_id ? await env.DB.prepare('SELECT * FROM vehicles WHERE id = ?').bind(job.vehicle_id).first<Vehicle>() : null;
  const lang = (['en', 'kn', 'ta'].includes(lead.lang) ? lead.lang : 'en') as 'en' | 'kn' | 'ta';
  const eventOn = job.kind === 'service-due' || job.kind === 'service-lapsed' ? v?.next_service_on : job.kind === 'insurance-due' ? v?.insurance_due_on : istToday();
  const p = { name: lead.name ?? '', model: v?.model ?? lead.model ?? '', date: fmtDate(eventOn ?? istToday(), lang), review: env.REVIEW_URL ?? '', phone: site.phoneDisplay };
  const label = `${job.kind}${job.detail ? ' (' + job.detail + ')' : ''}`;
  const callTask = async (why: string) => {
    await updateLead(env, lead.id, { attention: 1, next_at: istToday() });
    await logEvent(env, lead.id, 'call-task', `${label}: ${why}`);
    return done('call', why);
  };
  if (job.kind === 'service-lapsed') return callTask('service 30 days overdue, call to bring them back');
  if (lead.opted_out) return done('skipped', 'opted out');
  const kind = job.kind;
  try {
    if (inWindow(lead.last_in_at)) {
      const body = texts[kind][lang](p);
      const id = await sendText(env, lead.phone, body);
      await env.DB.prepare("INSERT INTO messages (lead_id, dir, author, body, wa_id) VALUES (?, 'out', 'auto', ?, ?)").bind(lead.id, body, id).run();
    } else {
      const tpl = env[TEMPLATE_ENV[kind]] as string | undefined;
      if (!lead.consent_at) return kind === 'review' ? done('skipped', 'no WhatsApp consent') : callTask('no WhatsApp consent recorded, please call');
      if (!tpl) return job.kind === 'review' ? done('skipped', 'no template') : callTask('no WhatsApp template, please call');
      const id = await sendTemplate(env, lead.phone, tpl, lang, templateParams(kind, p));
      await env.DB.prepare("INSERT INTO messages (lead_id, dir, author, body, wa_id) VALUES (?, 'out', 'auto', ?, ?)").bind(lead.id, texts[kind][lang](p), id).run();
    }
    await logEvent(env, lead.id, 'auto-message', label);
    return done('sent');
  } catch (e) {
    await logEvent(env, lead.id, 'auto-error', String(e).slice(0, 300));
    return job.kind === 'review' ? done('failed', String(e).slice(0, 200)) : callTask('message failed, please call');
  }
}

export async function runDueJobs(env: Env) {
  const due = await env.DB.prepare("SELECT id, lead_id, vehicle_id, kind, detail FROM jobs WHERE status = 'pending' AND due_on <= ? ORDER BY due_on LIMIT 200")
    .bind(istToday()).all<{ id: number; lead_id: number; vehicle_id: number | null; kind: JobKind; detail: string | null }>();
  for (const j of due.results) await runJob(env, j);
  return due.results.length;
}

const STOP = /^\s*(stop|unsubscribe|ನಿಲ್ಲಿಸಿ|ಬೇಡ|நிறுத்து|வேண்டாம்)\s*[.!]?\s*$/i;
const START = /^\s*(start|subscribe)\s*$/i;

export function optCommand(body: string): 'stop' | 'start' | null {
  if (STOP.test(body)) return 'stop';
  if (START.test(body)) return 'start';
  return null;
}

export const optReply: Record<'stop' | 'start', Record<string, string>> = {
  stop: {
    en: "Done. We won't send you reminders any more. If you change your mind, just write START.",
    kn: 'ಆಯಿತು. ಇನ್ನು ನಿಮಗೆ ರಿಮೈಂಡರ್ ಕಳಿಸುವುದಿಲ್ಲ. ಮತ್ತೆ ಬೇಕಾದರೆ START ಎಂದು ಬರೆಯಿರಿ.',
    ta: 'சரி. இனி உங்களுக்கு நினைவூட்டல் அனுப்ப மாட்டோம். மறுபடி வேணும்னா START என்று எழுதுங்க.'
  },
  start: {
    en: "Welcome back! Reminders are on again. Thank you.",
    kn: 'ರಿಮೈಂಡರ್ ಮತ್ತೆ ಆನ್ ಆಗಿದೆ. ಧನ್ಯವಾದ!',
    ta: 'நினைவூட்டல்கள் மீண்டும் ஆன் ஆயிடுச்சு. நன்றி!'
  }
}
