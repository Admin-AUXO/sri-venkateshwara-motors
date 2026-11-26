const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wide = window.matchMedia('(min-width: 64rem)');

document.querySelectorAll<HTMLElement>('[data-stages]').forEach((root) => {
  const items = [...root.querySelectorAll<HTMLElement>('[data-stage]')];
  const current = () => items.findIndex((li) => li.classList.contains('is-open'));
  const set = (open: number) => {
    items.forEach((li, i) => {
      const btn = li.querySelector<HTMLButtonElement>('.stage-btn');
      const panel = li.querySelector<HTMLElement>('.stage-panel');
      if (!btn || !panel) return;
      const on = i === open;
      const was = li.classList.contains('is-open');
      btn.setAttribute('aria-expanded', String(on));
      li.classList.toggle('is-open', on);
      panel.hidden = !on;
      if (on && !was && !reduce) {
        panel.classList.remove('swap');
        void panel.offsetWidth;
        panel.classList.add('swap');
      }
    });
  };
  items.forEach((li, i) => {
    li.querySelector('.stage-btn')?.addEventListener('click', () => {
      if (wide.matches) set(i);
      else set(current() === i ? -1 : i);
    });
  });
  root.addEventListener('keydown', (e) => {
    if (!wide.matches) return;
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = Math.max(0, current());
    const n = e.key === 'ArrowRight' ? Math.min(items.length - 1, i + 1) : Math.max(0, i - 1);
    set(n);
    items[n].querySelector<HTMLButtonElement>('.stage-btn')?.focus();
    e.preventDefault();
  });
  set(wide.matches ? 0 : -1);
  wide.addEventListener('change', () => {
    if (wide.matches && current() < 0) set(0);
  });
});

document.querySelectorAll<HTMLElement>('[data-tools]').forEach((root) => {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-view-btn]')];
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () =>
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on) root.dataset.view = t.dataset.viewBtn;
      })
    );
    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      n.click();
      n.focus();
      e.preventDefault();
    });
  });
});

document.querySelectorAll<HTMLElement>('[data-delivery]').forEach((root) => {
  const cta = root.querySelector<HTMLAnchorElement>('[data-delivery-cta]');
  const say = root.querySelector<HTMLElement>('[data-delivery-line]');
  root.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      if (cta && input.dataset.href) cta.href = input.dataset.href;
      if (say && input.dataset.line) {
        say.textContent = input.dataset.line;
        if (!reduce) {
          say.classList.remove('swap');
          void say.offsetWidth;
          say.classList.add('swap');
        }
      }
    });
  });
});
