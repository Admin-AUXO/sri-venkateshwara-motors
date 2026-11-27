import { track } from '../track';
import { calm } from '../motion';
import { data, byId, type M } from '../data';
import { state, shared } from './state';
import { selectModel, renderDetail, renderSimilar } from './detail';

const popularity = ['jupiter-110', 'xl100', 'apache-rtr-160', 'raider-125', 'iqube', 'ntorq-125', 'radeon', 'sport', 'jupiter-125', 'zest-110', 'orbiter', 'ronin', 'apache-rtr-160-4v', 'apache-rtr-200-4v', 'new-radeon', 'ntorq-150', 'apache-rtr-180', 'apache-rtr-310', 'x', 'apache-rtx', 'apache-rr-310'];
const storyPick: Record<string, string> = {};
document.querySelectorAll<HTMLElement>('[data-story]').forEach((b) => (storyPick[b.dataset.story!] = b.dataset.pick!));

function fits(m: M) {
  return (state.power === 'any' || m.power === state.power) && (state.body === 'any' || m.body === state.body || m.body === 'moped');
}

function rank() {
  return data.models
    .map((m) => {
      const ok = fits(m);
      let s = -popularity.indexOf(m.id) * 0.1;
      if (state.use && m.uses.includes(state.use)) s += 10 - m.uses.indexOf(state.use) * 2;
      if (state.story && storyPick[state.story] === m.id) s += 5;
      return { m, ok, hit: !!state.use && m.uses.includes(state.use), s: s + (ok ? 100 : 0) };
    })
    .sort((a, b) => b.s - a.s);
}

export function update(opts: { pickBest?: boolean; fromStart?: boolean } = {}) {
  const ranked = rank();
  const shelf = document.querySelector<HTMLElement>('[data-shelf]');
  if (!shelf) return;
  const items = new Map([...shelf.children].map((li) => [(li as HTMLElement).dataset.id!, li as HTMLElement]));
  ranked.forEach((r) => shelf.appendChild(items.get(r.m.id)!));
  const hits = ranked.filter((r) => r.ok && r.hit).slice(0, 3);
  shared.badged = new Set(state.use ? hits.map((r) => r.m.id) : []);
  ranked.forEach((r) => {
    const li = items.get(r.m.id)!;
    li.toggleAttribute('data-dim', !r.ok);
    li.querySelector<HTMLElement>('[data-badge]')!.hidden = !shared.badged.has(r.m.id);
  });
  if (opts.fromStart) shelf.scrollTo({ left: 0, behavior: 'auto' });
  const title = document.querySelector<HTMLElement>('[data-shelf-title]')!;
  const any = ranked.some((r) => r.ok);
  title.textContent = !any ? data.t.noMatch : state.use ? data.t.shelfFor.replace('{use}', state.story === 'electric' ? data.t.electricUse : (data.t[`use_${state.use}`] ?? state.use)) : title.dataset.all!;
  document.querySelectorAll<HTMLButtonElement>('[data-story]').forEach((b) => {
    const on = b.dataset.story === state.story && (!b.dataset.power || state.power === b.dataset.power);
    b.setAttribute('aria-pressed', String(on));
  });
  const chosen = !!document.querySelector('[data-story][aria-pressed="true"]');
  document.querySelector<HTMLElement>('[data-stories]')?.toggleAttribute('data-chosen', chosen);
  document.querySelectorAll<HTMLElement>('[data-group]').forEach((g) => {
    const key = g.dataset.group as 'body' | 'power';
    g.querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === state[key])));
  });
  const top = ranked.find((r) => r.ok)?.m;
  const current = byId(state.model);
  if (top && (opts.pickBest || !current || !fits(current))) selectModel(top.id, { animate: true });
  else if (current) {
    renderDetail(current, false);
    renderSimilar(current);
  }
}

export function finder() {
  const root = document.getElementById('finder');
  if (!root) return;
  root.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const story = t.closest<HTMLButtonElement>('[data-story]');
    if (story) {
      const same = story.getAttribute('aria-pressed') === 'true';
      if (same) {
        state.story = '';
        state.use = '';
        update({});
        return;
      }
      state.story = story.dataset.story!;
      state.use = story.dataset.use!;
      state.power = story.dataset.power || 'any';
      state.body = 'any';
      update({ pickBest: true, fromStart: true });
      const range = document.getElementById('range');
      if (range && range.getBoundingClientRect().top > innerHeight * 0.5) range.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
      return;
    }
    const chip = t.closest<HTMLButtonElement>('[data-group] button');
    if (chip) {
      state[chip.closest<HTMLElement>('[data-group]')!.dataset.group as 'body' | 'power'] = chip.dataset.value!;
      update({ fromStart: true });
    }
  });
  document.querySelector('[data-shelf]')?.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.ch-card');
    if (!b) return;
    selectModel(b.dataset.pick!);
    track('Model Selected', { model: byId(b.dataset.pick!)?.name ?? '' });
  });
}

export function deepLinks() {
  const open = () => {
    const raw = decodeURIComponent(location.hash.slice(1));
    const viaModel = raw.startsWith('model=');
    const id = viaModel ? raw.slice(6) : raw;
    if (!byId(id)) return;
    if (id !== state.model) selectModel(id, { animate: false });
    if (viaModel) document.getElementById('range')?.scrollIntoView({ behavior: 'auto' });
  };
  window.addEventListener('hashchange', open);
  open();
}
