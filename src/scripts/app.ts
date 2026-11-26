type M = { id: string; name: string; body: string; power: string; uses: string[]; from: number; economy: string; kmpl: number | null; kwh: number | null; pitch: string; thumb: string | null };
type D = { lang: string; models: M[]; hours: { days: number[]; open: string; close: string }[]; t: Record<string, string>; wa: string };

const data: D = JSON.parse(document.getElementById('page-data')!.textContent!);
const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
const popularity = ['jupiter-110', 'xl100', 'apache-rtr-160', 'raider-125', 'iqube', 'ntorq-125', 'radeon', 'sport', 'jupiter-125', 'zest-110', 'orbiter', 'ronin', 'apache-rtr-160-4v', 'apache-rtr-200-4v'];

const state = { use: '', body: 'any', power: 'any' };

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

function waLink(m: M) {
  return wa(data.t.waTestRide, { model: m.name });
}

function wa(template: string, vars: Record<string, string>) {
  return `https://wa.me/${data.wa}?text=${encodeURIComponent(template.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? ''))}`;
}

function match(): M[] {
  if (!state.use) return [];
  const pool = data.models.filter((m) => (state.power === 'any' || m.power === state.power) && (state.body === 'any' || m.body === state.body || m.body === 'moped'));
  const scored = pool
    .map((m) => ({ m, s: (m.uses.includes(state.use) ? 10 - m.uses.indexOf(state.use) * 2 : 0) - popularity.indexOf(m.id) * 0.1 }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);
  const picked = scored.slice(0, 3).map((x) => x.m);
  if (picked.length) return picked;
  return pool.sort((a, b) => popularity.indexOf(a.id) - popularity.indexOf(b.id)).slice(0, 3);
}

function card(m: M) {
  const li = document.createElement('li');
  li.className = 'result-card panel flex flex-col overflow-hidden';
  li.innerHTML = `
    <div class="grid h-40 place-items-center bg-paper px-5">${m.thumb ? `<img src="${m.thumb}" alt="TVS ${m.name}" class="max-h-32 w-auto object-contain" loading="lazy" decoding="async">` : `<span class="display text-3xl text-ink-3">${m.name}</span>`}</div>
    <div class="flex flex-1 flex-col p-5">
      <h4 class="text-xl font-semibold">TVS ${m.name}</h4>
      <p class="mt-1.5 text-[0.98rem] text-ink-2">${m.pitch}</p>
      <dl class="mt-4 grid grid-cols-2 border-t border-[var(--line)] pt-3">
        <div><dt class="label">${data.t.economy.split(" / ")[0]}</dt><dd class="num mt-1 font-semibold">${m.economy}</dd></div>
        <div><dt class="label">${data.t.from}</dt><dd class="num mt-1 font-semibold">${inr(m.from)}</dd></div>
      </dl>
      <div class="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-5">
        <a class="btn btn-primary !min-h-11 !px-4 text-[0.95rem]" href="${waLink(m)}" target="_blank" rel="noopener">${data.t.myTestRide}</a>
        <a class="link-arrow text-[0.95rem]" href="${wa(data.t.waPrice, { model: m.name })}" target="_blank" rel="noopener">${data.t.getPrice}</a>
      </div>
    </div>`;
  return li;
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

function paint() {
  const list = document.querySelector<HTMLOListElement>('[data-results]')!;
  const results = match();
  list.replaceChildren(...results.map(card));
  const empty = document.querySelector<HTMLElement>('[data-empty]')!;
  empty.hidden = results.length > 0;
  const msg = empty.querySelector('p')!;
  if (!msg.dataset.base) msg.dataset.base = msg.textContent ?? '';
  msg.textContent = state.use && !results.length ? data.t.noMatch : msg.dataset.base;
  document.querySelector<HTMLElement>('[data-results-title]')!.hidden = results.length === 0;
  document.querySelectorAll<HTMLElement>('[data-group]').forEach((g) => {
    const key = g.dataset.group as keyof typeof state;
    g.querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === state[key])));
  });
}

function render() {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (!calm && doc.startViewTransition && document.querySelector('[data-results]')!.children.length) doc.startViewTransition(paint);
  else paint();
}

function finder() {
  document.querySelectorAll<HTMLElement>('[data-group]').forEach((g) =>
    g.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button');
      if (!b) return;
      state[g.dataset.group as keyof typeof state] = b.dataset.value!;
      render();
    })
  );
  document.querySelectorAll<HTMLButtonElement>('[data-preset-use]').forEach((b) =>
    b.addEventListener('click', () => {
      state.use = b.dataset.presetUse!;
      state.power = b.dataset.presetPower ?? 'any';
      state.body = 'any';
      paint();
      document.getElementById('finder')!.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    })
  );
}

function out(form: HTMLElement, key: string, value: string) {
  const el = form.querySelector(`[data-out="${key}"]`);
  if (el) el.textContent = value;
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
  const pick = () => data.models.find((x) => x.id === new FormData(form).get('model'))!;
  const run = (m: M, km: number, petrol: number, unit: number) => (m.power === 'electric' ? (km * 26 * (m.kwh ?? 3) * unit) / 100 : (km * 26 * petrol) / (m.kmpl ?? 50));
  const preset = () => {
    price.value = String(Math.round((pick().from * 1.15) / 500) * 500);
  };
  const calc = () => {
    const f = new FormData(form);
    const m = pick();
    form.querySelectorAll<HTMLElement>('[data-model-name]').forEach((el) => (el.textContent = m.name));
    const p = Math.max(0, Number(price.value));
    const pct = Number(f.get('downPct'));
    const d = Math.round((p * pct) / 100 / 500) * 500;
    const n = Number(f.get('months'));
    const r = Math.max(0, Number(f.get('rate'))) / 1200;
    const loan = p - d;
    const pay = r ? (loan * r * (1 + r) ** n) / ((1 + r) ** n - 1) : loan / n;
    const interest = Math.max(0, pay * n - loan);
    form.querySelectorAll<HTMLElement>('[data-down-amt]').forEach((el) => (el.textContent = inr(Math.round((p * Number(el.dataset.downAmt)) / 100 / 500) * 500)));
    tween(form.querySelector('[data-out="loan"]'), loan, inr);
    tween(form.querySelector('[data-out="emi"]'), pay, inr);
    tween(form.querySelector('[data-out="interest"]'), interest, inr);
    tween(form.querySelector('[data-out="total"]'), d + pay * n, inr);
    bar(form, 'principal', loan / Math.max(1, loan + interest));
    if (plan) plan.href = wa(data.t.waPlan, { model: m.name, price: inr(p), down: `${inr(d)} (${pct}%)`, months: String(n) });

    const km = Number(f.get('km'));
    const petrol = Number(f.get('petrol'));
    const unit = Number(f.get('unit'));
    const a = run(m, km, petrol, unit);
    tween(form.querySelector('[data-out="run"]'), a, inr);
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
  form.addEventListener('change', (e) => {
    if ((e.target as HTMLInputElement).name === 'model') preset();
    calc();
  });
  form.addEventListener('input', calc);
  nudge?.addEventListener('click', () => {
    compare.value = 'iqube';
    calc();
  });
  window.addEventListener('svm:model', (e) => {
    const id = (e as CustomEvent<string>).detail;
    const input = form.querySelector<HTMLInputElement>(`input[name="model"][value="${id}"]`);
    if (!input) return;
    input.checked = true;
    input.closest('label')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    preset();
    calc();
  });
  preset();
  calc();
}

function deepLinks() {
  const open = () => {
    const id = location.hash.slice(1);
    if (!id) return;
    const el = document.getElementById(id);
    const shelf = el?.closest<HTMLElement>('.shelf');
    if (shelf?.hidden) {
      document.querySelector<HTMLButtonElement>(`[aria-controls="${shelf.id}"]`)?.click();
      requestAnimationFrame(() => el!.scrollIntoView({ block: 'center', inline: 'center', behavior: calm ? 'auto' : 'smooth' }));
    } else if (shelf) {
      el!.scrollIntoView({ block: 'center', inline: 'center', behavior: calm ? 'auto' : 'smooth' });
    }
  };
  window.addEventListener('hashchange', open);
  open();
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
    document.querySelectorAll<HTMLElement>('.story-rail, .shelf').forEach((r) => r.addEventListener('scroll', sync, { passive: true }));
    document.addEventListener('click', (e) => (e.target as HTMLElement).closest('[role="tab"]') && requestAnimationFrame(sync));
    sync();
  });
}

function facts() {
  const lang = document.documentElement.lang;
  const sec = Math.round((Date.now() - Date.UTC(2013, 8, 1)) / 1000 / 9_000_000);
  const until = new Date();
  until.setFullYear(until.getFullYear() + 5);
  const jup = document.querySelector<HTMLElement>('[data-fact="jupiter"] [data-fact-text]');
  if (jup) jup.textContent = jup.textContent!.replace('{sec}', String(sec));
  const war = document.querySelector<HTMLElement>('[data-fact="warranty"] [data-fact-text]');
  if (war) war.textContent = war.textContent!.replace('{date}', new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric' }).format(until));
  const mil = document.querySelector<HTMLElement>('[data-fact="mileage"] [data-fact-text]');
  const range = document.querySelector<HTMLInputElement>('[data-fact-km]');
  if (mil && range) {
    const tpl = mil.dataset.tpl!;
    const paint = () => (mil.textContent = tpl.replace('{km}', range.value).replace('{cost}', inr((Number(range.value) * 26 * 103) / 70)));
    range.addEventListener('input', paint);
    paint();
  }
  document.querySelectorAll<HTMLButtonElement>('.fact-btn').forEach((btn) => {
    const back = document.getElementById(btn.getAttribute('aria-controls')!)!;
    const close = () => {
      back.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
    };
    btn.addEventListener('click', () => {
      document.querySelectorAll<HTMLElement>('.fact-back:not([hidden])').forEach((o) => {
        o.hidden = true;
        document.querySelector(`[aria-controls="${o.id}"]`)?.setAttribute('aria-expanded', 'false');
      });
      back.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      back.querySelector<HTMLElement>('input, a')?.focus({ preventScroll: true });
    });
    back.querySelector('[data-fact-close]')?.addEventListener('click', () => {
      close();
      btn.focus();
    });
    back.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        close();
        btn.focus();
      }
    });
  });
}

function stage() {
  const root = document.querySelector<HTMLElement>('[data-stage]');
  if (!root) return;
  const slides = [...root.querySelectorAll<HTMLElement>('[data-slide]')];
  const dots = [...root.querySelectorAll<HTMLButtonElement>('[data-dot]')];
  const word = document.querySelector<HTMLElement>('[data-next]');
  const names = slides.map((s) => s.getAttribute('aria-label')!.replace(/^TVS /, ''));
  const dwell = 3800;
  let at = 0;
  let timer = 0;
  let started = 0;
  let raf = 0;
  const show = (n: number) => {
    if (n === at) return;
    slides[at].classList.remove('is-on');
    slides[at].classList.add('is-off');
    slides[at].tabIndex = -1;
    const prev = slides[at];
    setTimeout(() => prev.classList.remove('is-off'), 900);
    at = n;
    slides[at].classList.add('is-on');
    slides[at].tabIndex = 0;
    dots.forEach((d, i) => d.setAttribute('aria-pressed', String(i === at)));
    if (word) {
      word.classList.add('is-swapping');
      setTimeout(() => {
        word.textContent = names[at];
        word.classList.remove('is-swapping');
      }, calm ? 0 : 260);
    }
  };
  const progress = (now: number) => {
    const p = Math.min(1, (now - started) / dwell);
    dots[at]?.style.setProperty('--p', `${p * 100}%`);
    raf = requestAnimationFrame(progress);
  };
  const stop = () => {
    clearInterval(timer);
    cancelAnimationFrame(raf);
    dots.forEach((d) => d.style.removeProperty('--p'));
  };
  const play = () => {
    stop();
    if (calm) return;
    started = performance.now();
    raf = requestAnimationFrame(progress);
    timer = window.setInterval(() => {
      show((at + 1) % slides.length);
      started = performance.now();
    }, dwell);
  };
  dots.forEach((d, i) =>
    d.addEventListener('click', () => {
      show(i);
      play();
    })
  );
  root.addEventListener('pointerenter', stop);
  root.addEventListener('pointerleave', play);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', play);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
  new IntersectionObserver((e) => (e[0].isIntersecting ? play() : stop())).observe(root);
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

openStatus();
document.querySelectorAll<HTMLAnchorElement>('.menu a').forEach((l) => l.addEventListener('click', () => l.closest('details')?.removeAttribute('open')));
finder();
paint();
budget();
deepLinks();
steppers();
tabs();
faqFilter();
stage();
facts();
railNav();
copyButtons();
countUp();
