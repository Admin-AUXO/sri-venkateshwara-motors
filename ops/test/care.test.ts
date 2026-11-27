import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addDays, addMonths, isFreeService, nextServiceOn, optCommand, powerOf, templateParams } from '../src/care.ts';

test('months clamp to the last day', () => {
  assert.equal(addMonths('2026-01-31', 1), '2026-02-28');
  assert.equal(addMonths('2026-11-27', 12), '2027-11-27');
  assert.equal(addDays('2026-12-30', 3), '2027-01-02');
});

test('petrol: free services at 1, 6, 12 months, then every 6 from the last', () => {
  const base = { power: 'petrol', sold_on: '2026-11-27', last_service_on: null };
  assert.equal(nextServiceOn({ ...base, services_done: 0 }), '2026-12-27');
  assert.equal(nextServiceOn({ ...base, services_done: 1 }), '2027-05-27');
  assert.equal(nextServiceOn({ ...base, services_done: 2 }), '2027-11-27');
  assert.equal(nextServiceOn({ ...base, services_done: 3, last_service_on: '2027-12-05' }), '2028-06-05');
  assert.equal(isFreeService({ power: 'petrol', services_done: 2 }), true);
  assert.equal(isFreeService({ power: 'petrol', services_done: 3 }), false);
});

test('electric: 6 and 12 months, then yearly; never free', () => {
  const base = { power: 'electric', sold_on: '2026-11-27', last_service_on: null };
  assert.equal(nextServiceOn({ ...base, services_done: 0 }), '2027-05-27');
  assert.equal(nextServiceOn({ ...base, services_done: 2, last_service_on: '2027-11-20' }), '2028-11-20');
  assert.equal(isFreeService({ power: 'electric', services_done: 0 }), false);
});

test('model name to power', () => {
  assert.equal(powerOf('iQube'), 'electric');
  assert.equal(powerOf('Jupiter 110'), 'petrol');
  assert.equal(powerOf(null), 'petrol');
});

test('STOP and START in three languages, not inside sentences', () => {
  assert.equal(optCommand('STOP'), 'stop');
  assert.equal(optCommand(' stop. '), 'stop');
  assert.equal(optCommand('ಬೇಡ'), 'stop');
  assert.equal(optCommand('வேண்டாம்'), 'stop');
  assert.equal(optCommand('Start'), 'start');
  assert.equal(optCommand('please stop the engine noise'), null);
});

test('template parameters', () => {
  const p = { name: 'Ravi', model: 'Jupiter', date: '2 Dec', review: 'https://g.page/r/x' };
  assert.deepEqual(templateParams('service-due', p), ['Ravi', 'Jupiter', '2 Dec']);
  assert.deepEqual(templateParams('review', p), ['Ravi', 'Jupiter', 'https://g.page/r/x']);
});

test('reminder due dates: lead time, clamp a few days late to today, drop stale ones', async () => {
  const { jobDueOn } = await import('../src/care.ts');
  const today = '2026-11-27';
  assert.equal(jobDueOn('service-due', '2026-12-27', today), '2026-12-22');
  assert.equal(jobDueOn('insurance-due', '2027-11-27', today), '2027-11-06');
  assert.equal(jobDueOn('review', '2026-11-27', today), '2026-11-30');
  assert.equal(jobDueOn('service-lapsed', '2026-12-27', today), '2027-01-26');
  assert.equal(jobDueOn('service-due', '2026-11-28', today), today);
  assert.equal(jobDueOn('review', '2026-11-21', today), today);
  assert.equal(jobDueOn('review', '2024-11-27', today), null);
  assert.equal(jobDueOn('service-due', '2025-06-01', today), null);
});

test('reminders greet without a gap when the name is unknown, and say how to stop', async () => {
  const { texts } = await import('../src/care.ts');
  const p = { name: '', model: 'Jupiter', date: '2 December', review: 'https://g.page/r/x', phone: '082173 06680' };
  assert.match(texts['service-due'].en(p), /^Hi, your TVS Jupiter/);
  assert.match(texts['service-due'].en({ ...p, name: 'Ravi' }), /^Hi Ravi, your/);
  assert.match(texts['service-due'].kn(p), /^ನಮಸ್ಕಾರ, /);
  for (const lang of ['en', 'kn', 'ta'] as const) assert.match(texts['insurance-due'][lang](p), /STOP/);
});
