import type { APIRoute } from 'astro';
import { summary, faq, steps, text } from '../lib/llms';

export const GET: APIRoute = () => text([summary(), '', steps('en'), '', faq('en'), '', faq('kn'), '', faq('ta')].join('\n'));
