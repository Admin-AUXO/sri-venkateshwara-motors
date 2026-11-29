import type { APIRoute } from 'astro';
import { trustSummary } from '../../src/lib/trust-llms';

export const GET: APIRoute = async () => new Response(await trustSummary(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
