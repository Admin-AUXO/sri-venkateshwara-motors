import { test } from 'node:test';
import assert from 'node:assert/strict';
import { detectLang, hmacHex, inWindow, normalisePhone, parseWebTag } from '../src/util.ts';
import { parseWebhook, verifySignature } from '../src/wa.ts';
import { buttonLabels, toMessages } from '../src/agent.ts';
import type { Env } from '../src/env.ts';

test('web tag gives intent and campaign', () => {
  assert.deepEqual(parseWebTag('Hi\n(web: price · gbp-anekal)'), { intent: 'price', campaign: 'gbp-anekal' });
  assert.deepEqual(parseWebTag('ನಮಸ್ಕಾರ\n(web: hello · ಕನ್ನಡ)'), { intent: 'hello', campaign: null });
  assert.equal(parseWebTag('plain message'), null);
});

test('phones normalise to 91 + 10 digits', () => {
  assert.equal(normalisePhone('082173 06680'), '918217306680');
  assert.equal(normalisePhone('+91 82173-06680'), '918217306680');
  assert.equal(normalisePhone('12345'), null);
});

test('language from script', () => {
  assert.equal(detectLang('ನಮಸ್ಕಾರ'), 'kn');
  assert.equal(detectLang('வணக்கம்'), 'ta');
  assert.equal(detectLang('Hello'), 'en');
  assert.equal(detectLang('👍'), null);
});

test('24 hour window', () => {
  const now = Date.parse('2026-11-27T12:00:00Z');
  assert.equal(inWindow('2026-11-27 00:00:00', now), true);
  assert.equal(inWindow('2026-11-26 11:59:00', now), false);
  assert.equal(inWindow(null, now), false);
});

test('webhook parse: text, button, image, status', () => {
  const p = { entry: [{ changes: [{ value: {
    contacts: [{ wa_id: '919999999999', profile: { name: 'Ravi' } }],
    messages: [
      { id: 'w1', from: '919999999999', type: 'text', text: { body: 'hi' } },
      { id: 'w2', from: '919999999999', type: 'interactive', interactive: { button_reply: { id: 'a', title: 'Test ride' } } },
      { id: 'w3', from: '919999999999', type: 'image', image: { caption: 'my bike' } }
    ],
    statuses: [{ id: 'o1', status: 'read' }]
  } }] }] };
  const r = parseWebhook(p);
  assert.equal(r.inbound.length, 3);
  assert.equal(r.inbound[0].name, 'Ravi');
  assert.equal(r.inbound[1].body, 'Test ride');
  assert.deepEqual([r.inbound[2].body, r.inbound[2].replyable], ['[image: my bike]', false]);
  assert.deepEqual(r.statuses, [{ id: 'o1', status: 'read' }]);
  assert.deepEqual(parseWebhook({}), { inbound: [], statuses: [] });
});

test('signature must match the app secret', async () => {
  const env = { WA_APP_SECRET: 's3cret' } as Env;
  const body = '{"a":1}';
  assert.equal(await verifySignature(env, body, 'sha256=' + await hmacHex('s3cret', body)), true);
  assert.equal(await verifySignature(env, body, 'sha256=' + await hmacHex('other', body)), false);
  assert.equal(await verifySignature(env, body, null), false);
});

test('history starts with the customer and ends with the time note', () => {
  const m = toMessages([{ role: 'assistant', text: 'old' }, { role: 'user', text: 'hi' }], 'Fri 27 Nov, 10:00');
  assert.equal(m[0].role, 'user');
  assert.equal(m.at(-1)!.role as string, 'system');
  assert.deepEqual(toMessages([{ role: 'assistant', text: 'x' }], 't'), []);
});

test('button labels: max 3, 20 characters, no repeats or blanks', () => {
  assert.deepEqual(buttonLabels(['Test ride', 'Test ride', ' ', 'Service booking for my scooter', 'Price', 'Extra']), ['Test ride', 'Service booking for', 'Price']);
  assert.equal(buttonLabels(['ಟೆಸ್ಟ್ ರೈಡ್ ಬುಕ್ ಮಾಡಿ ಇವತ್ತು ಸಂಜೆ'])[0].length <= 20, true);
});

test('dates and registration numbers', async () => {
  const { isDate, normaliseReg } = await import('../src/util.ts');
  assert.equal(isDate('2026-11-27'), true);
  assert.equal(isDate('2026-02-30'), false);
  assert.equal(isDate('27-11-2026'), false);
  assert.equal(isDate(undefined), false);
  assert.equal(normaliseReg(' ka-51 ab  1234 '), 'KA 51 AB 1234');
  assert.equal(normaliseReg(''), null);
});
