import type { Env } from './env';
import app from './app.html';
import { isStaff, pinMatches, sessionCookie } from './auth';
import { createLead, createVehicle, deleteLead, leadDetail, listLeads, logCall, patchLead, staffSend, stats, vehicleAction } from './crm';
import { botReply, recordInbound } from './inbound';
import { parseWebhook, verifySignature } from './wa';
import { json } from './util';
import { runDueJobs } from './care';

const html = (body: string) => new Response(body, {
  headers: {
    'content-type': 'text/html; charset=utf-8',
    'content-security-policy': "default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'",
    'x-robots-tag': 'noindex'
  }
});

async function webhook(req: Request, env: Env, ctx: ExecutionContext) {
  const raw = await req.text();
  if (!(await verifySignature(env, raw, req.headers.get('x-hub-signature-256')))) return new Response('bad signature', { status: 401 });
  const { inbound, statuses } = parseWebhook(JSON.parse(raw));
  for (const s of statuses) await env.DB.prepare('UPDATE messages SET status = ? WHERE wa_id = ?').bind(s.status, s.id).run();
  for (const m of inbound) {
    const r = await recordInbound(env, m);
    if (r?.lead.bot && r.replyable) ctx.waitUntil(botReply(env, r.lead, m.waId));
  }
  return new Response('ok');
}

export default {
  async scheduled(_: ScheduledController, env: Env, ctx: ExecutionContext) {
    ctx.waitUntil(runDueJobs(env));
  },

  async fetch(req: Request, env: Env, ctx: ExecutionContext) {
    const url = new URL(req.url);
    const p = url.pathname;

    if (p === '/wa' && req.method === 'GET') {
      const ok = url.searchParams.get('hub.mode') === 'subscribe' && url.searchParams.get('hub.verify_token') === env.WA_VERIFY_TOKEN;
      return ok ? new Response(url.searchParams.get('hub.challenge') ?? '') : new Response('forbidden', { status: 403 });
    }
    if (p === '/wa' && req.method === 'POST') return webhook(req, env, ctx);
    if (p === '/' || p === '/app') return html(app);

    if (p === '/api/login' && req.method === 'POST') {
      const body = await req.json<{ pin?: string }>().catch(() => ({} as { pin?: string }));
      if (!(await pinMatches(env, body.pin))) return json({ error: 'That PIN did not match. Try again.', code: 'pin' }, 401);
      return new Response('{"ok":true}', { headers: { 'set-cookie': await sessionCookie(env), 'content-type': 'application/json' } });
    }
    if (!p.startsWith('/api/')) return new Response('not found', { status: 404 });
    if (!(await isStaff(env, req))) return json({ error: 'login' }, 401);
    if (req.method !== 'GET' && req.headers.get('origin') && req.headers.get('origin') !== url.origin) return json({ error: 'bad origin' }, 403);

    const body = req.method === 'GET' ? {} : await req.json<Record<string, unknown>>().catch(() => ({}));
    const m = p.match(/^\/api\/leads\/(\d+)(?:\/(call|send|vehicle))?$/);
    const vm = p.match(/^\/api\/vehicles\/(\d+)$/);
    if (p === '/api/leads' && req.method === 'GET') return listLeads(env, url);
    if (p === '/api/leads' && req.method === 'POST') return createLead(env, body);
    if (p === '/api/stats') return stats(env, url);
    if (m && !m[2] && req.method === 'GET') return leadDetail(env, Number(m[1]));
    if (m && !m[2] && req.method === 'DELETE') return deleteLead(env, Number(m[1]), body);
    if (m && !m[2] && req.method === 'PATCH') return patchLead(env, Number(m[1]), body);
    if (m?.[2] === 'call' && req.method === 'POST') return logCall(env, Number(m[1]), body);
    if (m?.[2] === 'vehicle' && req.method === 'POST') return createVehicle(env, Number(m[1]), body);
    if (vm && req.method === 'POST') return vehicleAction(env, Number(vm[1]), body);
    if (m?.[2] === 'send' && req.method === 'POST') return staffSend(env, Number(m[1]), body);
    return json({ error: 'not found' }, 404);
  }
};
