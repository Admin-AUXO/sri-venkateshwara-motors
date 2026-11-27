import Anthropic from '@anthropic-ai/sdk';
import type { Env } from './env';
import { SYSTEM } from './knowledge';

const tools: Anthropic.Tool[] = [
  {
    name: 'update_lead',
    description: 'Save what you learned about the customer. Call it as soon as you learn any of these.',
    strict: true,
    input_schema: {
      type: 'object',
      additionalProperties: false,
      required: ['name', 'model', 'intent', 'preferred_day'],
      properties: {
        name: { type: ['string', 'null'], description: 'Customer name, if they gave it' },
        model: { type: ['string', 'null'], description: 'TVS model they are interested in, e.g. "Jupiter 110"' },
        intent: { type: ['string', 'null'], enum: ['buy', 'test-ride', 'price', 'finance', 'exchange', 'service', 'delivery', 'other', null] },
        preferred_day: { type: ['string', 'null'], description: 'Day or date they prefer for a visit, test ride or service, as they said it' }
      }
    }
  },
  {
    name: 'offer_choices',
    description: 'Show up to 3 tap-to-answer buttons under your reply, when the customer has to pick one option (for example what they need, cash or finance, which day). Your text reply is still required.',
    strict: true,
    input_schema: {
      type: 'object',
      additionalProperties: false,
      required: ['options'],
      properties: { options: { type: 'array', items: { type: 'string', description: 'Button label, at most 20 characters, in the customer language' }, description: '2 or 3 options' } }
    }
  },
  {
    name: 'handoff',
    description: 'Pass the conversation to a person on the showroom team. The bot stops replying to this customer.',
    strict: true,
    input_schema: {
      type: 'object',
      additionalProperties: false,
      required: ['reason', 'summary'],
      properties: {
        reason: { type: 'string', enum: ['on-road-price', 'finance', 'exchange', 'booking', 'complaint', 'asked-for-person', 'unknown-answer', 'upset', 'other'] },
        summary: { type: 'string', description: 'One line for staff: who, what they want, anything promised' }
      }
    }
  }
];

export interface Turn { role: 'user' | 'assistant'; text: string }
export interface LeadUpdate { name?: string | null; model?: string | null; intent?: string | null; preferred_day?: string | null }
export interface AgentResult { reply: string | null; update: LeadUpdate; handoff: { reason: string; summary: string } | null; options: string[] }

export function toMessages(turns: Turn[], nowIst: string): Anthropic.MessageParam[] {
  const firstUser = turns.findIndex((t) => t.role === 'user');
  const msgs: Anthropic.MessageParam[] = turns.slice(firstUser < 0 ? turns.length : firstUser).map((t) => ({ role: t.role, content: t.text }));
  if (msgs.length) msgs.push({ role: 'system', content: `Current time at the showroom: ${nowIst} (IST).` } as unknown as Anthropic.MessageParam);
  return msgs;
}

export async function runAgent(env: Env, turns: Turn[], nowIst: string): Promise<AgentResult> {
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, baseURL: env.ANTHROPIC_BASE_URL || undefined, maxRetries: 2 });
  const messages = toMessages(turns, nowIst);
  const result: AgentResult = { reply: null, update: {}, handoff: null, options: [] };
  if (!messages.length) return result;

  for (let i = 0; i < 4; i++) {
    const res = await client.messages.create({
      model: env.MODEL,
      max_tokens: 1024,
      output_config: { effort: 'low' },
      system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
      tools,
      messages
    } as Anthropic.MessageCreateParamsNonStreaming);

    if (res.stop_reason === 'refusal') return { ...result, handoff: result.handoff ?? { reason: 'other', summary: 'Assistant declined; needs a person' } };

    const text = res.content.filter((b): b is Anthropic.TextBlock => b.type === 'text').map((b) => b.text).join('\n').trim();
    const uses = res.content.filter((b): b is Anthropic.ToolUseBlock => b.type === 'tool_use');
    if (text) result.reply = text;
    if (res.stop_reason !== 'tool_use' || !uses.length) return result;

    messages.push({ role: 'assistant', content: res.content });
    const results: Anthropic.ToolResultBlockParam[] = uses.map((u) => {
      if (u.name === 'update_lead') Object.assign(result.update, Object.fromEntries(Object.entries(u.input as LeadUpdate).filter(([, v]) => v != null)));
      if (u.name === 'offer_choices') result.options = buttonLabels((u.input as { options: string[] }).options);
      if (u.name === 'handoff') result.handoff = u.input as { reason: string; summary: string };
      return { type: 'tool_result', tool_use_id: u.id, content: 'saved' };
    });
    messages.push({ role: 'user', content: results });
  }
  return result;
}

export function buttonLabels(options: string[]) {
  const seen = new Set<string>();
  return options.map((o) => [...o.trim()].slice(0, 20).join('').trim()).filter((o) => o && !seen.has(o) && seen.add(o)).slice(0, 3);
}
