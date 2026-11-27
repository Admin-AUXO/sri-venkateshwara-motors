import type { Env } from './env';
import { hmacHex, safeEqual } from './util';

const DAYS = 30;

export async function sessionCookie(env: Env) {
  const exp = String(Date.now() + DAYS * 86400_000);
  const sig = await hmacHex(env.SESSION_SECRET, exp);
  return `s=${exp}.${sig}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${DAYS * 86400}`;
}

export async function isStaff(env: Env, req: Request) {
  const m = (req.headers.get('cookie') ?? '').match(/(?:^|;\s*)s=(\d+)\.([0-9a-f]{64})/);
  if (!m || Number(m[1]) < Date.now()) return false;
  return safeEqual(m[2], await hmacHex(env.SESSION_SECRET, m[1]));
}

export async function pinMatches(env: Env, pin: unknown) {
  if (typeof pin !== 'string' || !env.STAFF_PIN || env.STAFF_PIN.length < 6) return false;
  const [a, b] = await Promise.all([hmacHex(env.SESSION_SECRET, pin), hmacHex(env.SESSION_SECRET, env.STAFF_PIN)]);
  return safeEqual(a, b);
}
