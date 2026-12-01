const form = document.querySelector<HTMLFormElement>('[data-used-filters]');
const list = document.querySelector<HTMLElement>('[data-used-list]');
const empty = document.querySelector<HTMLElement>('[data-used-empty]');
const count = document.querySelector<HTMLElement>('[data-used-count]');
const clear = document.querySelector<HTMLButtonElement>('[data-used-clear]');
const toggle = document.querySelector<HTMLButtonElement>('[data-used-toggle]');
const active = document.querySelector<HTMLElement>('[data-used-active]');

if (form && list) {
  const cards = [...list.children] as HTMLElement[];
  const keys = ['budget', 'type', 'make', 'plate', 'sort'];
  const field: Record<string, string> = { budget: 'band', type: 'kind', make: 'make', plate: 'reg' };
  const fits = (c: HTMLElement, v: Record<string, string>) => Object.entries(field).every(([k, d]) => v[k] === 'all' || v[k].split(',').includes(c.dataset[d]!));
  const makeBoxes = [...form.querySelectorAll<HTMLInputElement>('input[name=make]')];
  const allMakes = makeBoxes.find((b) => b.value === 'all');
  const syncMakes = (changed?: HTMLInputElement) => {
    if (!allMakes) return;
    if (changed === allMakes || !makeBoxes.some((b) => b !== allMakes && b.checked)) for (const b of makeBoxes) b.checked = b === allMakes;
    else allMakes.checked = false;
  };
  const opts = [...form.querySelectorAll<HTMLElement>('[data-opt]')];
  const value = (name: string) => {
    if (name === 'make') return makeBoxes.filter((b) => b.checked && b !== allMakes).map((b) => b.value).join(',') || 'all';
    const el = form.elements.namedItem(name);
    if (el instanceof RadioNodeList) return el.value || 'all';
    return el instanceof HTMLSelectElement ? el.value : 'all';
  };
  const order: Record<string, (a: HTMLElement, b: HTMLElement) => number> = {
    new: (a, b) => b.dataset.added!.localeCompare(a.dataset.added!),
    low: (a, b) => +a.dataset.price! - +b.dataset.price!,
    high: (a, b) => +b.dataset.price! - +a.dataset.price!,
    km: (a, b) => +a.dataset.km! - +b.dataset.km!
  };
  const apply = (push: boolean) => {
    const v = Object.fromEntries(keys.map((k) => [k, value(k)]));
    let shown = 0;
    for (const c of cards) {
      const on = fits(c, v);
      c.hidden = !on;
      if (on) shown++;
    }
    list.append(...[...cards].sort(order[v.sort] ?? order.new));
    for (const o of opts) {
      const input = o.querySelector('input')!;
      const n = cards.filter((c) => fits(c, { ...v, [input.name]: input.value })).length;
      o.toggleAttribute('data-zero', n === 0);
      const badge = o.querySelector('[data-n]');
      if (badge) badge.textContent = String(n);
    }
    const set = Object.keys(field).filter((k) => v[k] !== 'all').length;
    if (clear) clear.hidden = set === 0;
    if (active) {
      active.hidden = set === 0;
      active.textContent = String(set);
    }
    if (empty) empty.hidden = shown > 0;
    if (count) count.textContent = count.dataset.template!.replace('{n}', String(shown));
    if (push) {
      const q = new URLSearchParams();
      for (const k of keys) if (v[k] !== 'all' && !(k === 'sort' && v[k] === 'new')) q.set(k, v[k]);
      history.replaceState(null, '', `${location.pathname}${q.size ? `?${q}` : ''}${location.hash}`);
    }
  };
  const params = new URLSearchParams(location.search);
  for (const k of keys) {
    const want = params.get(k);
    if (!want) continue;
    if (k === 'make') {
      const list = want.split(',');
      for (const b of makeBoxes) b.checked = list.includes(b.value);
      syncMakes();
      continue;
    }
    const el = form.elements.namedItem(k);
    if (el instanceof RadioNodeList) {
      const opt = [...el].find((o) => (o as HTMLInputElement).value === want) as HTMLInputElement | undefined;
      if (opt) opt.checked = true;
    } else if (el instanceof HTMLSelectElement && [...el.options].some((o) => o.value === want)) el.value = want;
  }
  form.hidden = false;
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    form.toggleAttribute('data-open', open);
  });
  form.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement;
    if (t.name === 'make') syncMakes(t);
    apply(true);
  });
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('reset', () => requestAnimationFrame(() => {
    apply(true);
    form.querySelector<HTMLInputElement>('input:checked')?.focus();
  }));
  apply(false);
}

const share = document.querySelector<HTMLAnchorElement>('[data-share]');
if (share && navigator.share) {
  share.addEventListener('click', (e) => {
    e.preventDefault();
    navigator.share({ title: document.title, url: location.href }).catch(() => {});
  });
}
