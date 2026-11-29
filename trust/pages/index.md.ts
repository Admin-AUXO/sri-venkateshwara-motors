import type { APIRoute } from 'astro';
import { trustSummary } from '../../src/lib/trust-llms';

export const GET: APIRoute = async () => new Response(await trustSummary(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
