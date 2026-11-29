import { calm } from './motion';
import { fillWa, waUrl } from '../lib/wa';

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
      panel.toggleAttribute('data-off', !on);
      if (on && !was && !calm) {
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

const stacked = window.matchMedia('(max-width: 55.99rem)');
const tools = document.querySelector<HTMLElement>('[data-tools]');
const panels = [...document.querySelectorAll<HTMLElement>('.stage-panel')];
const docsBox = document.getElementById('docs-panel');
const dayBox = document.getElementById('day-panel');
const place = () => {
  if (!tools || !docsBox || !dayBox || panels.length < 4) return;
  if (stacked.matches) {
    panels[2].append(docsBox);
    panels[3].append(dayBox);
  } else tools.append(docsBox, dayBox);
};
place();
stacked.addEventListener('change', place);

document.querySelectorAll<HTMLElement>('[data-delivery]').forEach((root) => {
  const cta = root.querySelector<HTMLAnchorElement>('[data-delivery-cta]');
  const say = root.querySelector<HTMLElement>('[data-delivery-line]');
  root.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      if (cta && input.dataset.href) cta.href = input.dataset.href;
      if (say && input.dataset.line) {
        say.textContent = input.dataset.line;
        if (!calm) {
          say.classList.remove('swap');
          void say.offsetWidth;
          say.classList.add('swap');
        }
      }
    });
  });
});

document.querySelectorAll<HTMLElement>('[data-papers]').forEach((root) => {
  const panels = [...root.querySelectorAll<HTMLElement>('[data-papers-panel]')];
  root.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      panels.forEach((p) => p.toggleAttribute('data-off', p.dataset.papersPanel !== input.value));
    });
  });
});

document.querySelectorAll<HTMLElement>('[data-exchange]').forEach((root) => {
  const tpl = root.dataset.tpl ?? '';
  const num = root.dataset.wa ?? '';
  const cta = root.querySelector<HTMLAnchorElement>('[data-xch-cta]');
  const say = root.querySelector<HTMLElement>('[data-xch-say]');
  const fields = [...root.querySelectorAll<HTMLInputElement>('[data-xf]')];
  const more = root.querySelector('details');
  if (more && window.matchMedia('(min-width: 56rem)').matches) more.open = true;
  const update = () => {
    const v: Record<string, string> = { model: '', year: '', km: '', loan: '' };
    fields.forEach((f) => {
      const k = f.dataset.xf!;
      if (f.type === 'radio') {
        if (f.checked) v[k] = f.value;
      } else v[k] = f.value.trim();
    });
    const text = fillWa(tpl, v);
    if (say) say.textContent = text;
    if (cta) cta.href = waUrl(num, text);
  };
  fields.forEach((f) => f.addEventListener('input', update));
  fields.forEach((f) => f.addEventListener('change', update));
});

document.querySelectorAll<HTMLAnchorElement>('a[href="#papers"]').forEach((a) => {
  a.addEventListener('click', () => {
    const step = document.getElementById('stage-b-2');
    if (stacked.matches && step?.getAttribute('aria-expanded') === 'false') step.click();
  });
});
