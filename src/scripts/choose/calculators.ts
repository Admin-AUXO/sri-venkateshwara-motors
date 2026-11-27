import { inr } from '../../lib/format';
import { fillWa, waUrl } from '../../lib/wa';
import { data, byId, type M } from '../data';
import { state, shared } from './state';
import { tween, bar } from './anim';

const wa = (template: string, vars: Record<string, string>) => waUrl(data.wa, fillWa(template, vars));

const announceTimers: Record<string, number> = {};
function announce(key: string, vars: Record<string, string>) {
  const el = document.querySelector<HTMLElement>(`[data-status="${key}"]`);
  if (!el) return;
  clearTimeout(announceTimers[key]);
  announceTimers[key] = window.setTimeout(() => {
    el.textContent = fillWa(el.dataset.tpl ?? '', vars);
  }, 600);
}

export function budget() {
  const form = document.querySelector<HTMLFormElement>('[data-budget]');
  if (!form) return;
  const price = form.elements.namedItem('price') as HTMLInputElement;
  const plan = form.querySelector<HTMLAnchorElement>('[data-wa-plan]');
  const ask = form.querySelector<HTMLAnchorElement>('[data-wa-ev]');
  const nudge = form.querySelector<HTMLButtonElement>('[data-ev-nudge]');
  const block = form.querySelector<HTMLElement>('[data-compare-block]')!;
  const compare = form.elements.namedItem('compare') as HTMLSelectElement;
  const teaser = document.querySelector<HTMLElement>('[data-d="emitext"]');
  const tpl = document.querySelector<HTMLElement>('[data-d="emiline"]')?.dataset.tpl ?? '';
  const pick = () => byId(state.model) ?? data.models[0];
  const run = (m: M, km: number, petrol: number, unit: number) => (m.power === 'electric' ? (km * 26 * (m.kwh ?? NaN) * unit) / 100 : (km * 26 * petrol) / (m.kmpl ?? NaN));
  const mini = document.querySelector<HTMLElement>('[data-mini-fig]');
  const syncMini = () => {
    if (!mini) return;
    const emiOn = form.querySelector('#tab-emi')?.getAttribute('aria-selected') === 'true';
    mini.textContent = inr(Number(emiOn ? form.dataset.emi : form.dataset.run));
  };
  const calc = (e?: Event) => {
    const quick = e?.type === 'input' && (e.target as HTMLInputElement).type === 'number';
    const f = new FormData(form);
    const m = pick();
    form.querySelectorAll<HTMLElement>('[data-model-name]').forEach((el) => (el.textContent = m.name));
    form.querySelectorAll<HTMLImageElement>('[data-who-img]').forEach((img) => {
      img.hidden = !m.thumb;
      if (m.thumb) img.src = m.thumb;
    });
    const p = Math.max(0, Number(price.value));
    const pct = Number(f.get('downPct'));
    const d = Math.round((p * pct) / 100 / 100) * 100;
    const n = Number(f.get('months'));
    const r = Math.min(30, Math.max(0, Number(f.get('rate')))) / 1200;
    const loan = p - d;
    const pay = r ? (loan * r * (1 + r) ** n) / ((1 + r) ** n - 1) : loan / n;
    const interest = Math.max(0, pay * n - loan);
    form.querySelectorAll<HTMLElement>('[data-down-amt]').forEach((el) => (el.textContent = inr(Math.round((p * Number(el.dataset.downAmt)) / 100 / 100) * 100)));
    tween(form.querySelector('[data-out="loan"]'), loan, inr, quick);
    tween(form.querySelector('[data-out="emi"]'), pay, inr, quick);
    form.dataset.emi = String(pay);
    const rateLine = form.querySelector<HTMLElement>('[data-out="rateline"]');
    if (rateLine) rateLine.textContent = (rateLine.dataset.tpl ?? '').replace('{rate}', String(Math.min(30, Math.max(0, Number(f.get('rate'))))));
    tween(form.querySelector('[data-out="interest"]'), interest, inr, quick);
    tween(form.querySelector('[data-out="total"]'), d + pay * n, inr, quick);
    bar(form, 'principal', loan / Math.max(1, loan + interest));
    if (teaser) teaser.textContent = tpl.replace('{emi}', inr(pay));
    if (plan) plan.href = wa(data.t.waPlan, { model: m.name, price: inr(p), down: `${inr(d)} (${pct}%)`, months: String(n) });

    const km = Number(f.get('km'));
    const petrol = Number(f.get('petrol'));
    const unit = Number(f.get('unit'));
    const a = run(m, km, petrol, unit);
    tween(form.querySelector('[data-out="run"]'), a, inr, quick);
    const emiNow = Number(form.dataset.emi ?? 0);
    if (emiNow) tween(form.querySelector('[data-out="monthly"]'), emiNow + a, inr, quick);
    const perkm = form.querySelector('[data-out="perkm"]');
    if (perkm) perkm.textContent = '₹' + (a / (km * 26)).toFixed(2);
    const other = data.models.find((x) => x.id === compare.value && x.id !== m.id);
    block.toggleAttribute('data-off', !other);
    if (other) {
      const b = run(other, km, petrol, unit);
      const top = Math.max(a, b, 1);
      form.querySelector('[data-compare-name]')!.textContent = other.name;
      tween(form.querySelector('[data-out="runA"]'), a, inr, quick);
      tween(form.querySelector('[data-out="runB"]'), b, inr, quick);
      bar(form, 'a', a / top);
      bar(form, 'b', b / top);
      const diff = form.querySelector<HTMLElement>('[data-out="diff"]')!;
      diff.textContent = data.t.diff.replace('{d}', inr(Math.abs(a - b)));
    }
    if (nudge) nudge.toggleAttribute('data-off', m.power === 'electric' || !!other);
    if (ask) ask.href = wa(data.t.waEv, { km: String(km), model: m.name });
    form.dataset.run = String(a);
    syncMini();
    announce('emi', { emi: inr(pay) });
    announce('run', { cost: inr(a) });
  };
  shared.refreshCalc = () => {
    price.value = String(Math.round((pick().from * 1.15) / 500) * 500);
    calc();
  };
  form.addEventListener('click', (e) => (e.target as HTMLElement).closest('[role="tab"]') && syncMini());
  form.addEventListener('keydown', syncMini);
  form.addEventListener('change', calc);
  form.addEventListener('input', calc);
  nudge?.addEventListener('click', () => {
    compare.value = 'iqube';
    calc();
  });
  shared.refreshCalc();
  watchMini();
}

function watchMini() {
  const pad = document.querySelector<HTMLElement>('[data-mini]');
  if (!pad || !('IntersectionObserver' in window)) return;
  const seen = new Map<Element, boolean>();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => seen.set(e.target, e.isIntersecting));
    const on = (sel: string) => [...document.querySelectorAll(sel)].some((el) => seen.get(el));
    pad.toggleAttribute('data-show', on('.ch-inputs') && !on('.ch-result'));
  });
  document.querySelectorAll('.ch-inputs, .ch-result').forEach((el) => io.observe(el));
}
