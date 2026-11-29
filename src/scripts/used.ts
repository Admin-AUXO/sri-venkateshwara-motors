const form = document.querySelector<HTMLFormElement>('[data-used-filters]');
const list = document.querySelector<HTMLElement>('[data-used-list]');
const empty = document.querySelector<HTMLElement>('[data-used-empty]');
const count = document.querySelector<HTMLElement>('[data-used-count]');

if (form && list) {
  const cards = [...list.children] as HTMLElement[];
  const keys = ['budget', 'type', 'make', 'plate', 'sort'];
  const value = (name: string) => {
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
      const on = (v.budget === 'all' || c.dataset.band === v.budget) && (v.type === 'all' || c.dataset.kind === v.type) && (v.make === 'all' || c.dataset.make === v.make) && (v.plate === 'all' || c.dataset.reg === v.plate);
      c.hidden = !on;
      if (on) shown++;
    }
    list.append(...[...cards].sort(order[v.sort] ?? order.new));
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
    const el = form.elements.namedItem(k);
    if (el instanceof RadioNodeList) {
      const opt = [...el].find((o) => (o as HTMLInputElement).value === want) as HTMLInputElement | undefined;
      if (opt) opt.checked = true;
    } else if (el instanceof HTMLSelectElement && [...el.options].some((o) => o.value === want)) el.value = want;
  }
  form.hidden = false;
  form.addEventListener('change', () => apply(true));
  form.addEventListener('submit', (e) => e.preventDefault());
  apply(false);
}

const share = document.querySelector<HTMLAnchorElement>('[data-share]');
if (share && navigator.share) {
  share.addEventListener('click', (e) => {
    e.preventDefault();
    navigator.share({ title: document.title, url: location.href }).catch(() => {});
  });
}
