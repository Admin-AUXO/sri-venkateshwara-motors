type M = { id: string; name: string; body: string; power: string; uses: string[]; from: number; engine: string; economy: string; kmpl: number | null; kwh: number | null; pitch: string; thumb: string | null; big: string | null; official: string };
type D = { lang: string; models: M[]; hours: { days: number[]; open: string; close: string }[]; t: Record<string, string>; wa: string };

const data: D = JSON.parse(document.getElementById('page-data')!.textContent!);
const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
const popularity = ['jupiter-110', 'xl100', 'apache-rtr-160', 'raider-125', 'iqube', 'ntorq-125', 'radeon', 'sport', 'jupiter-125', 'zest-110', 'orbiter', 'ronin', 'apache-rtr-160-4v', 'apache-rtr-200-4v'];


const state = { use: '', story: '', body: 'any', power: 'any', model: document.querySelector<HTMLElement>('[data-choose]')?.dataset.default ?? '' };

function openStatus() {
  const els = document.querySelectorAll<HTMLElement>('[data-open]');
  if (!els.length) return;
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (k: string) => parts.find((p) => p.type === k)?.value ?? '';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  const now = get('hour') + ':' + get('minute');
  const today = data.hours.find((h) => h.days.includes(day));
  const isOpen = !!today && now >= today.open && now < today.close;
  let next = today && now < today.open ? today : undefined;
  if (!next && !isOpen) next = data.hours.find((h) => h.days.includes((day + 1) % 7));
  const html = `<span class="${isOpen ? "live-dot" : ""}" style="width:.6rem;height:.6rem;border-radius:50%;background:${isOpen ? "#34c26b" : "#e8a317"}"></span>` + (isOpen ? `${data.t.open} · ${data.t.closesAt} ${today!.close}` : `${data.t.closed}${next ? ` · ${data.t.opensAt} ${next.open}` : ''}`);
  els.forEach((el) => {
    el.innerHTML = html;
    el.hidden = false;
  });
  document.querySelector(`.week [data-day="${day}"]`)?.classList.add('is-today');
}

function wa(template: string, vars: Record<string, string>) {
  return `https://wa.me/${data.wa}?text=${encodeURIComponent(template.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? ''))}`;
}

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const shown = new WeakMap<Element, number>();

function tween(el: Element | null, to: number, fmt: (n: number) => string) {
  if (!el) return;
  const from = shown.get(el) ?? to;
  shown.set(el, to);
  if (calm || from === to) {
    el.textContent = fmt(to);
    return;
  }
  const start = performance.now();
  const step = (now: number) => {
    if (shown.get(el) !== to) return;
    const k = Math.min(1, (now - start) / 450);
    const e = 1 - (1 - k) ** 3;
    el.textContent = fmt(from + (to - from) * e);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function bar(form: HTMLElement, key: string, share: number) {
  const el = form.querySelector<HTMLElement>(`[data-bar="${key}"]`);
  if (el) el.style.transform = `scaleX(${Math.max(0.02, Math.min(1, share))})`;
}

const byId = (id: string) => data.models.find((m) => m.id === id);
const storyPick: Record<string, string> = {};
document.querySelectorAll<HTMLElement>('[data-story]').forEach((b) => (storyPick[b.dataset.story!] = b.dataset.pick!));

let refreshCalc: () => void = () => {};
let badged = new Set<string>();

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

function renderDetail(m: M, animate: boolean) {
  const d = document.querySelector<HTMLElement>('[data-detail]');
  if (!d) return;
  const q = (k: string) => d.querySelector<HTMLElement>(`[data-d="${k}"]`)!;
  const electric = m.power === 'electric';
  d.dataset.model = m.name;
  q('name').textContent = `TVS ${m.name}`;
  q('pitch').textContent = m.pitch;
  q('economyLabel').textContent = data.t.economy.split(' / ')[electric ? 1 : 0] ?? data.t.economy;
  q('engineLabel').textContent = data.t.engine.split(' / ')[electric ? 1 : 0] ?? data.t.engine;
  q('economy').textContent = m.economy;
  q('engine').textContent = m.engine;
  tween(q('price'), m.from, inr);
  q('price-link').setAttribute('href', wa(data.t.waPrice, { model: m.name }));
  q('ride-link').setAttribute('href', wa(data.t.waTestRide, { model: m.name }));
  q('official').setAttribute('href', m.official);
  const sh = q('share');
  const link = location.origin + location.pathname + '#model=' + m.id;
  sh.setAttribute('href', 'https://wa.me/?text=' + encodeURIComponent((sh.dataset.tpl ?? '').replace('{model}', m.name).replace('{price}', inr(m.from)) + ' ' + link));
  const img = q('img') as HTMLImageElement;
  const ghost = q('ghost');
  img.hidden = !m.big;
  ghost.hidden = !!m.big;
  if (m.big) {
    img.alt = `TVS ${m.name}`;
    img.src = m.big;
  } else ghost.textContent = m.name;
  q('fit').hidden = !badged.has(m.id);
  d.querySelector('.ch-stage')!.classList.toggle('is-scene', !!document.getElementById(m.id)?.hasAttribute('data-scene'));
  if (animate && !calm) {
    const el = m.big ? img : ghost;
    el.classList.remove('ch-pulse');
    void el.offsetWidth;
    el.classList.add('ch-pulse');
  }
}

function similarTo(m: M) {
  const near = (a: M, b: M) => Math.abs(a.from - b.from) / b.from;
  const pool = data.models.filter((x) => x.id !== m.id && x.power === m.power);
  const same = pool.filter((x) => x.body === m.body);
  const list = (same.length >= 2 ? same : pool).sort((a, b) => near(a, m) - near(b, m));
  return list.slice(0, 3);
}

function renderSimilar(m: M) {
  const row = document.querySelector<HTMLElement>('[data-similar]');
  if (!row) return;
  const items = similarTo(m);
  row.closest<HTMLElement>('[data-similar-wrap]')!.hidden = !items.length;
  row.replaceChildren(...items.map((x) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ch-sim';
    b.innerHTML = (x.thumb ? `<img src="${x.thumb}" alt="" loading="lazy" decoding="async">` : '<span></span>') + `<span class="ch-sim-name">TVS ${x.name}</span><span class="ch-sim-price num">${inr(x.from)}</span>`;
    b.addEventListener('click', () => {
      selectModel(x.id, { animate: true });
      track('Similar model', { from: m.id, to: x.id });
    });
    return b;
  }));
}

function selectModel(id: string, opts: { animate?: boolean; reveal?: boolean } = {}) {
  const m = byId(id);
  if (!m) return;
  state.model = id;
  document.querySelectorAll<HTMLButtonElement>('.ch-card').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === id)));
  const anim = opts.animate ?? true;
  const li = document.getElementById(id);
  const shelf = document.querySelector<HTMLElement>('[data-shelf]');
  if (li && shelf) shelf.scrollTo({ left: Math.max(0, li.offsetLeft - parseFloat(getComputedStyle(shelf).paddingLeft)), behavior: calm || !anim ? 'auto' : 'smooth' });
  renderDetail(m, anim);
  renderSimilar(m);
  refreshCalc();
  if (opts.reveal) document.getElementById('range')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
}

function update(opts: { pickBest?: boolean; fromStart?: boolean } = {}) {
  const ranked = rank();
  const shelf = document.querySelector<HTMLElement>('[data-shelf]');
  if (!shelf) return;
  const items = new Map([...shelf.children].map((li) => [(li as HTMLElement).dataset.id!, li as HTMLElement]));
  ranked.forEach((r) => shelf.appendChild(items.get(r.m.id)!));
  const hits = ranked.filter((r) => r.ok && r.hit).slice(0, 3);
  badged = new Set(state.use ? hits.map((r) => r.m.id) : []);
  ranked.forEach((r) => {
    const li = items.get(r.m.id)!;
    li.toggleAttribute('data-dim', !r.ok);
    li.querySelector<HTMLElement>('[data-badge]')!.hidden = !badged.has(r.m.id);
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
  else if (current) renderDetail(current, false);
}

function finder() {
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
    track('Model selected', { model: byId(b.dataset.pick!)?.name ?? '', lang: document.documentElement.lang });
  });
  document.querySelectorAll<HTMLButtonElement>('[data-preset-use]').forEach((b) =>
    b.addEventListener('click', () => {
      const power = b.dataset.presetPower ?? 'any';
      const story = [...document.querySelectorAll<HTMLElement>('[data-story]')].find((s) => s.dataset.use === b.dataset.presetUse && (s.dataset.power || 'any') === power);
      state.story = story?.dataset.story ?? '';
      state.use = b.dataset.presetUse!;
      state.power = power;
      state.body = 'any';
      update({ pickBest: true, fromStart: true });
      document.getElementById('finder')!.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    })
  );
}

function budget() {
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
  const run = (m: M, km: number, petrol: number, unit: number) => (m.power === 'electric' ? (km * 26 * (m.kwh ?? 3) * unit) / 100 : (km * 26 * petrol) / (m.kmpl ?? 50));
  const calc = () => {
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
    const r = Math.max(0, Number(f.get('rate'))) / 1200;
    const loan = p - d;
    const pay = r ? (loan * r * (1 + r) ** n) / ((1 + r) ** n - 1) : loan / n;
    const interest = Math.max(0, pay * n - loan);
    form.querySelectorAll<HTMLElement>('[data-down-amt]').forEach((el) => (el.textContent = inr(Math.round((p * Number(el.dataset.downAmt)) / 100 / 100) * 100)));
    tween(form.querySelector('[data-out="loan"]'), loan, inr);
    tween(form.querySelector('[data-out="emi"]'), pay, inr);
    form.dataset.emi = String(pay);
    const rateLine = form.querySelector<HTMLElement>('[data-out="rateline"]');
    if (rateLine) rateLine.textContent = (rateLine.dataset.tpl ?? '').replace('{rate}', String(f.get('rate')));
    tween(form.querySelector('[data-out="interest"]'), interest, inr);
    tween(form.querySelector('[data-out="total"]'), d + pay * n, inr);
    bar(form, 'principal', loan / Math.max(1, loan + interest));
    if (teaser) teaser.textContent = tpl.replace('{emi}', inr(pay));
    if (plan) plan.href = wa(data.t.waPlan, { model: m.name, price: inr(p), down: `${inr(d)} (${pct}%)`, months: String(n) });

    const km = Number(f.get('km'));
    const petrol = Number(f.get('petrol'));
    const unit = Number(f.get('unit'));
    const a = run(m, km, petrol, unit);
    tween(form.querySelector('[data-out="run"]'), a, inr);
    const emiNow = Number(form.dataset.emi ?? 0);
    if (emiNow) tween(form.querySelector('[data-out="monthly"]'), emiNow + a, inr);
    const perkm = form.querySelector('[data-out="perkm"]');
    if (perkm) perkm.textContent = '₹' + (a / (km * 26)).toFixed(2);
    const other = data.models.find((x) => x.id === compare.value && x.id !== m.id);
    block.hidden = !other;
    if (other) {
      const b = run(other, km, petrol, unit);
      const top = Math.max(a, b, 1);
      form.querySelector('[data-compare-name]')!.textContent = other.name;
      tween(form.querySelector('[data-out="runA"]'), a, inr);
      tween(form.querySelector('[data-out="runB"]'), b, inr);
      bar(form, 'a', a / top);
      bar(form, 'b', b / top);
      const diff = form.querySelector<HTMLElement>('[data-out="diff"]')!;
      diff.textContent = data.t.diff.replace('{d}', inr(Math.abs(a - b)));
    }
    if (nudge) nudge.hidden = m.power === 'electric' || !!other;
    if (ask) ask.href = wa(data.t.waEv, { km: String(km), model: m.name });
  };
  refreshCalc = () => {
    price.value = String(Math.round((pick().from * 1.15) / 500) * 500);
    calc();
  };
  form.addEventListener('change', calc);
  form.addEventListener('input', calc);
  nudge?.addEventListener('click', () => {
    compare.value = 'iqube';
    calc();
  });
  refreshCalc();
}

function deepLinks() {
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
  window.addEventListener('svm:model', (e) => {
    const id = (e as CustomEvent<string>).detail;
    if (byId(id)) selectModel(id);
  });
  document.querySelectorAll<HTMLAnchorElement>('[data-plan-model]').forEach((a) =>
    a.addEventListener('click', () => window.dispatchEvent(new CustomEvent('svm:model', { detail: a.dataset.planModel })))
  );
}

function steppers() {
  document.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) =>
    b.addEventListener('click', () => {
      const input = document.getElementById(b.dataset.for!) as HTMLInputElement;
      const next = Math.min(Number(input.max), Math.max(Number(input.min), Number(input.value) + Number(b.dataset.step)));
      input.value = String(Math.round(next * 10) / 10);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    })
  );
}

function tabs() {
  document.querySelectorAll<HTMLElement>('[role="tablist"]').forEach((group) => {
    const list = [...group.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const select = (tab: HTMLButtonElement) => {
      list.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')!)!.hidden = !on;
      });
    };
    list.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const keys: Record<string, number> = { ArrowRight: (i + 1) % list.length, ArrowLeft: (i + list.length - 1) % list.length, Home: 0, End: list.length - 1 };
        if (!(e.key in keys)) return;
        e.preventDefault();
        const next = list[keys[e.key]];
        select(next);
        next.focus();
      });
    });
  });
}

function copyButtons() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((b) =>
    b.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy!);
        const was = b.textContent;
        b.textContent = b.dataset.copied!;
        setTimeout(() => (b.textContent = was), 1800);
      } catch {
        b.hidden = true;
      }
    })
  );
}

function railNav() {
  document.querySelectorAll<HTMLElement>('.rail-nav').forEach((nav) => {
    const rail = () => document.querySelector<HTMLElement>(nav.dataset.rail!);
    const sync = () => {
      const r = rail();
      if (!r) return;
      const [prev, next] = nav.querySelectorAll('button');
      prev.disabled = r.scrollLeft < 8;
      next.disabled = r.scrollLeft + r.clientWidth > r.scrollWidth - 8;
    };
    nav.querySelectorAll<HTMLButtonElement>('button').forEach((b) =>
      b.addEventListener('click', () => {
        const r = rail();
        r?.scrollBy({ left: Number(b.dataset.dir) * r.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' });
      })
    );
    document.querySelectorAll<HTMLElement>('.ch-shelf').forEach((r) => r.addEventListener('scroll', sync, { passive: true }));
        sync();
  });
}



function faqFilter() {
  const group = document.querySelector<HTMLElement>('[data-faq-filter]');
  if (!group) return;
  group.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-cat]');
    if (!b) return;
    group.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    document.querySelectorAll<HTMLElement>('.faq-list > li').forEach((li) => (li.hidden = b.dataset.cat !== 'all' && li.dataset.cat !== b.dataset.cat));
  });
}

function countUp() {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  if (calm || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target as HTMLElement;
      const to = Number(el.dataset.count);
      const pre = el.dataset.pre ?? '';
      const post = el.dataset.post ?? '';
      const start = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - start) / 900);
        el.textContent = pre + Math.round(to * (1 - (1 - k) ** 3)) + post;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  els.forEach((el) => io.observe(el));
}

type Plausible = (name: string, opts?: { props: Record<string, string> }) => void;
const track = (name: string, props?: Record<string, string>) => (window as unknown as { plausible?: Plausible }).plausible?.(name, props ? { props } : undefined);
const once = new Set<string>();
const trackOnce = (name: string, props?: Record<string, string>) => {
  if (once.has(name)) return;
  once.add(name);
  track(name, props);
};

function analytics() {
  const where = (el: Element) => el.closest('[data-track-from]')?.getAttribute('data-track-from') ?? el.closest('section[id]')?.id ?? (el.closest('footer') ? 'footer' : el.closest('header') ? 'header' : 'page');
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') ?? '';
    const from = where(a);
    if (href.startsWith('tel:')) track('Call', { from, lang: document.documentElement.lang });
    else if (href.includes('wa.me/')) {
      const tag = /\(web: ([a-z-]+)/.exec(decodeURIComponent(href))?.[1] ?? 'other';
      const model = a.closest<HTMLElement>('[data-model]')?.dataset.model;
      track('WhatsApp', { intent: tag, from, lang: document.documentElement.lang, ...(model ? { model } : {}) });
    } else if (/google\.com\/maps|maps\.app\.goo\.gl/.test(href)) track('Directions', { from, lang: document.documentElement.lang });
    else if (a.hasAttribute('hreflang')) track('Language switch', { to: a.getAttribute('hreflang') ?? '' });
  });
  document.querySelector('#finder')?.addEventListener('click', (e) => (e.target as HTMLElement).closest('button') && trackOnce('Finder used', { lang: document.documentElement.lang }));
  document.querySelector('#costs')?.addEventListener('input', () => trackOnce('Calculator used', { lang: document.documentElement.lang }));
  document.querySelector('#costs')?.addEventListener('change', () => trackOnce('Calculator used', { lang: document.documentElement.lang }));
  document.querySelector('#faq')?.addEventListener('click', (e) => (e.target as HTMLElement).closest('summary') && trackOnce('FAQ opened', { lang: document.documentElement.lang }));
  const map = document.querySelector('#visit iframe');
  map?.addEventListener('load', () => trackOnce('Map loaded'), true);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      track('Section view', { section: en.target.id, lang: document.documentElement.lang });
    }), { threshold: 0.4 });
    document.querySelectorAll('main section[id]').forEach((s) => io.observe(s));
  }
}

openStatus();
analytics();
document.querySelectorAll<HTMLAnchorElement>('.menu a').forEach((l) => l.addEventListener('click', () => l.closest('details')?.removeAttribute('open')));
budget();
finder();
update({ fromStart: true });
deepLinks();
steppers();
tabs();
faqFilter();
railNav();
copyButtons();
countUp();
