import { track } from '../track';
import { calm } from '../motion';
import { inr } from '../../lib/format';
import { specHtml } from '../../lib/spec-html';
import { fillWa, waUrl } from '../../lib/wa';
import { data, byId, type M } from '../data';
import { state, shared } from './state';
import { tween } from './anim';

const esc = (v: string) => v.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]!);
const wa = (template: string, vars: Record<string, string>) => waUrl(data.wa, fillWa(template, vars));

let gen = 0;
let token = 0;

const later = (fn: () => void) => requestAnimationFrame(() => setTimeout(fn, 0));

const decoded = (src: string) =>
  new Promise<void>((done) => {
    const n = new Image();
    n.src = src;
    n.decode().then(done, done);
  });

function swapImage(stage: Element, img: HTMLImageElement, src: string, mode: 'pulse' | 'fade' | 'none', done: () => void) {
  if (img.getAttribute('src') === src) {
    img.hidden = false;
    done();
    return;
  }
  const mine = ++token;
  const slow = window.setTimeout(() => mine === token && stage.setAttribute('aria-busy', 'true'), 120);
  decoded(src).then(() => {
    clearTimeout(slow);
    if (mine !== token) return;
    stage.removeAttribute('aria-busy');
    const motion = mode !== 'none' && !calm;
    if (motion && mode === 'fade' && img.getAttribute('src')) {
      const old = img.cloneNode() as HTMLImageElement;
      old.removeAttribute('data-d');
      old.alt = '';
      old.setAttribute('aria-hidden', 'true');
      old.className = 'ch-pic ch-pic-out';
      img.after(old);
      setTimeout(() => old.remove(), 400);
    }
    img.src = src;
    img.hidden = false;
    done();
    if (motion) {
      img.classList.remove('ch-pulse', 'ch-fade');
      void img.offsetWidth;
      img.classList.add(mode === 'fade' ? 'ch-fade' : 'ch-pulse');
    }
  });
}

function fillMore(m: M) {
  const d = document.querySelector<HTMLElement>('[data-detail]');
  if (!d) return;
  const en = data.lang === 'en' ? '' : ' lang="en"';
  const vars = d.querySelector<HTMLElement>('[data-d="vars"]')!;
  const full = d.querySelector<HTMLElement>('[data-d="full"]')!;
  const open = (k: string) => d.querySelector<HTMLDetailsElement>(`[data-d="${k}"]`)!.open;
  vars.innerHTML = open('vars-wrap') ? m.vars.map((v) => `<tr><th scope="row"${en}>${esc(v.name)}</th><td class="num">${inr(v.price)}</td></tr>`).join('') : '';
  full.innerHTML = open('full-wrap') ? m.full.map((g) => `<section><h4>${esc(g.g)}</h4><dl${en}>${g.rows.map(([l, v]) => `<div><dt>${esc(l)}</dt><dd>${specHtml(v)}</dd></div>`).join('')}</dl></section>`).join('') : '';
}

export function renderDetail(m: M, animate: boolean) {
  const d = document.querySelector<HTMLElement>('[data-detail]');
  if (!d) return;
  const q = (k: string) => d.querySelector<HTMLElement>(`[data-d="${k}"]`)!;
  const electric = m.power === 'electric';
  d.dataset.model = m.name;
  q('name').textContent = `TVS ${m.name}`;
  q('pitch').textContent = m.pitch;
  q('economyLabel').textContent = data.t.economy.split(' / ')[electric ? 1 : 0] ?? data.t.economy;
  q('engineLabel').textContent = data.t.engine.split(' / ')[electric ? 1 : 0] ?? data.t.engine;
  q('economy').innerHTML = specHtml(m.economy);
  q('engine').innerHTML = specHtml(m.engine);
  tween(q('price'), m.from, inr, !animate);
  q('price-link').setAttribute('href', wa(data.t.waPrice, { model: m.name }));
  q('ride-link').setAttribute('href', wa(data.t.waTestRide, { model: m.name }));
  q('official').setAttribute('href', m.official);
  const sh = q('share');
  const link = location.origin + location.pathname + '#model=' + m.id;
  sh.setAttribute('href', waUrl('', (sh.dataset.tpl ?? '').replace('{model}', m.name).replace('{price}', inr(m.from)) + ' ' + link));
  const img = q('img') as HTMLImageElement;
  const ghost = q('ghost');
  const stage = d.querySelector<HTMLElement>('.ch-stage')!;
  ghost.hidden = !!m.big;
  stage.classList.toggle('is-scene', !!document.getElementById(m.id)?.hasAttribute('data-scene'));
  q('fit').hidden = !shared.badged.has(m.id);
  q('colours-wrap').hidden = m.colours.length < 2;
  q('colour-name').textContent = '';
  q('closeup').hidden = true;
  q('vars-wrap').hidden = !m.vars.length;
  q('full-wrap').hidden = !m.full.length;
  if (m.big) {
    img.alt = (img.dataset.tpl ?? 'TVS {model}').replace('{model}', m.name);
    swapImage(stage, img, m.big, animate ? 'pulse' : 'none', () => {});
  } else {
    img.hidden = true;
    ghost.textContent = m.name;
    if (animate && !calm) {
      ghost.classList.remove('ch-pulse');
      void ghost.offsetWidth;
      ghost.classList.add('ch-pulse');
    }
  }
  const mine = ++gen;
  later(() => {
    if (mine !== gen) return;
    const en = data.lang === 'en' ? '' : ' lang="en"';
    q('swatches').innerHTML = m.colours.map((c, i) => `<label class="ch-swatch"><input type="radio" name="colour" value="${i}"><img src="${c.thumb}" alt="" width="64" height="44" loading="lazy" decoding="async"><span class="sr-only"${en}>${esc(c.name)}</span></label>`).join('');
    q('specs').innerHTML = m.specs.map((k) => `<div><dt class="label">${esc(k.l)}</dt><dd class="num"${en}><span>${specHtml(k.v)}</span>${k.n ? `<small>${esc(k.n)}</small>` : ''}${k.s ? `<small>${esc(k.s)}</small>` : ''}</dd></div>`).join('');
    fillMore(m);
  });
}

export function swatches() {
  const d = document.querySelector<HTMLElement>('[data-detail]');
  ['vars-wrap', 'full-wrap'].forEach((k) =>
    d?.querySelector(`[data-d="${k}"]`)?.addEventListener('toggle', () => {
      const m = byId(state.model);
      if (m) fillMore(m);
    })
  );
  document.querySelector('[data-d="swatches"]')?.addEventListener('change', (e) => {
    const m = byId(state.model);
    const c = m?.colours[Number((e.target as HTMLInputElement).value)];
    if (!m || !c || !d) return;
    const img = d.querySelector<HTMLImageElement>('[data-d="img"]')!;
    d.querySelector<HTMLElement>('[data-d="ghost"]')!.hidden = true;
    swapImage(d.querySelector('.ch-stage')!, img, c.big, 'fade', () => {
      d.querySelector<HTMLElement>('[data-d="colour-name"]')!.textContent = c.name;
      d.querySelector<HTMLElement>('[data-d="closeup"]')!.hidden = !c.detail;
    });
    track('Colour Selected', { model: m.name, colour: c.name });
  });
  ['pointerover', 'focusin'].forEach((ev) =>
    document.querySelector('[data-d="swatches"]')?.addEventListener(ev, (e) => {
      const input = (e.target as HTMLElement).closest('label')?.querySelector('input');
      const c = input ? byId(state.model)?.colours[Number(input.value)] : undefined;
      if (c) new Image().src = c.big;
    })
  );
}

function similarTo(m: M) {
  const near = (a: M, b: M) => Math.abs(a.from - b.from) / b.from;
  const score = (x: M) => (x.power === m.power ? 0 : 2) + (x.body === m.body ? 0 : 1);
  return data.models
    .filter((x) => x.id !== m.id)
    .sort((a, b) => score(a) - score(b) || near(a, m) - near(b, m))
    .slice(0, 3);
}

export function renderSimilar(m: M) {
  const row = document.querySelector<HTMLElement>('[data-similar]');
  if (!row) return;
  const items = similarTo(m);
  row.closest<HTMLElement>('[data-similar-wrap]')!.hidden = !items.length;
  row.replaceChildren(...items.map((x) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ch-sim';
    const nameLang = data.lang === 'en' ? '' : ' lang="en"';
    b.innerHTML = (x.thumb ? `<img src="${x.thumb}" alt="" loading="lazy" decoding="async">` : '<span></span>') + `<span class="ch-sim-name"${nameLang}>TVS ${x.name}</span><span class="ch-sim-price num">${inr(x.from)}</span>`;
    b.addEventListener('click', () => {
      selectModel(x.id, { animate: true });
      track('Similar Model Selected', { model: x.name });
    });
    return b;
  }));
}

export function selectModel(id: string, opts: { animate?: boolean; reveal?: boolean } = {}) {
  const m = byId(id);
  if (!m) return;
  state.model = id;
  document.querySelectorAll<HTMLButtonElement>('.ch-card').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === id)));
  const anim = opts.animate ?? true;
  const li = document.getElementById(id);
  const shelf = document.querySelector<HTMLElement>('[data-shelf]');
  if (li && shelf) shelf.scrollTo({ left: Math.max(0, li.offsetLeft - parseFloat(getComputedStyle(shelf).paddingLeft)), behavior: calm || !anim ? 'auto' : 'smooth' });
  renderDetail(m, anim);
  later(() => renderSimilar(m));
  shared.refreshCalc();
  if (opts.reveal) document.getElementById('range')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
}
