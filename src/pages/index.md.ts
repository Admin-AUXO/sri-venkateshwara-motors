import type { APIRoute } from 'astro';
import { summary, faq, steps } from '../lib/llms';

export const GET: APIRoute = () => new Response([summary(), '', steps('en'), '', faq('en')].join('\n') + '\n', { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
