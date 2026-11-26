import type { APIRoute } from 'astro';
import { summary, faq, text } from '../lib/llms';

export const GET: APIRoute = () => text([summary(), '', faq('en')].join('\n'));
