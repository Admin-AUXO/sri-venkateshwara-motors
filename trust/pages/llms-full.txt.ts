import type { APIRoute } from 'astro';
import { trustFull } from '../../src/lib/trust-llms';

export const GET: APIRoute = async () => new Response(await trustFull(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
