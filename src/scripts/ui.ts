import { trackOnce } from './track';
import { calm } from './motion';

export function steppers() {
  document.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) =>
    b.addEventListener('click', () => {
      const input = document.getElementById(b.dataset.for!) as HTMLInputElement;
      const next = Math.min(Number(input.max), Math.max(Number(input.min), Number(input.value) + Number(b.dataset.step)));
      input.value = String(Math.round(next * 10) / 10);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    })
  );
}

export function tabs() {
  document.querySelectorAll<HTMLElement>('[role="tablist"]').forEach((group) => {
    const list = [...group.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const select = (tab: HTMLButtonElement) => {
      list.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')!)!.toggleAttribute('data-off', !on);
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

export function railNav() {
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

export function countUp() {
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

export function menu() {
  const el = document.querySelector<HTMLDetailsElement>('details.menu');
  if (!el) return;
  const summary = el.querySelector<HTMLElement>('summary')!;
  const links = [...el.querySelectorAll<HTMLAnchorElement>('.menu-panel a')];
  const behind = document.querySelectorAll<HTMLElement>('main, body > footer');
  const close = (back: boolean) => {
    el.removeAttribute('open');
    if (back) summary.focus();
  };
  el.addEventListener('toggle', () => {
    behind.forEach((n) => n.toggleAttribute('inert', el.open));
    document.documentElement.toggleAttribute('data-menu', el.open);
    if (el.open) links[0]?.focus();
  });
  links.forEach((l) => l.addEventListener('click', () => close(false)));
  document.addEventListener('keydown', (e) => {
    if (!el.open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close(true);
      return;
    }
    if (e.key !== 'Tab') return;
    const ring = [summary, ...links];
    const i = ring.indexOf(document.activeElement as HTMLElement);
    const next = e.shiftKey ? (i <= 0 ? ring.length - 1 : i - 1) : i === ring.length - 1 ? 0 : i + 1;
    e.preventDefault();
    ring[next].focus();
  });
  document.addEventListener('click', (e) => {
    if (el.open && !el.contains(e.target as Node)) close(false);
  });
}

export function spy() {
  const links = new Map([...document.querySelectorAll<HTMLAnchorElement>('.menu-panel a')].map((a) => [a.hash.slice(1), a]));
  const seen = new Set<string>();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id)));
      const last = [...links.keys()].filter((id) => seen.has(id)).pop();
      links.forEach((a, id) => (id === last ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  links.forEach((_, id) => {
    const t = document.getElementById(id);
    if (t) io.observe(t);
  });
}

export function fitText() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-fit]')];
  if (!els.length) return;
  const fit = () =>
    els.forEach((el) => {
      const target = (el.previousElementSibling as HTMLElement | null)?.getBoundingClientRect().width;
      if (!target) return;
      const size = () => {
        el.style.fontSize = '';
        const base = parseFloat(getComputedStyle(el).fontSize);
        const next = (base * target) / el.scrollWidth;
        el.style.fontSize = `${next}px`;
        return next;
      };
      el.classList.remove('is-stack');
      if (size() < 12 && el.children.length > 1) {
        el.classList.add('is-stack');
        size();
      }
    });
  document.fonts.ready.then(fit);
  new ResizeObserver(fit).observe(document.documentElement);
}

export function headerHide() {
  const h = document.querySelector<HTMLElement>('body > header');
  const m = document.querySelector<HTMLDetailsElement>('details.menu');
  if (!h || !m) return;
  let last = scrollY;
  let hold = location.hash ? Date.now() + 1500 : 0;
  addEventListener(
    'scroll',
    () => {
      const dy = scrollY - last;
      last = scrollY;
      if (m.open || scrollY < 120 || Date.now() < hold) return h.removeAttribute('data-hide');
      if (dy > 6) h.setAttribute('data-hide', '');
      else if (dy < -6) h.removeAttribute('data-hide');
    },
    { passive: true }
  );
  const pin = () => (hold = Date.now() + 1500);
  document.addEventListener('click', (e) => (e.target as Element).closest('a[href*="#"]') && pin());
  addEventListener('hashchange', pin);
  h.addEventListener('focusin', () => h.removeAttribute('data-hide'));
}

export function faqMore() {
  const list = document.querySelector<HTMLElement>('.faq-list');
  const btn = document.querySelector<HTMLButtonElement>('[data-faq-more]');
  if (!list || !btn) return;
  list.setAttribute('data-collapsed', '');
  btn.hidden = false;
  btn.addEventListener('click', () => {
    list.removeAttribute('data-collapsed');
    btn.hidden = true;
    list.querySelector<HTMLElement>('li[data-more] summary')?.focus();
  });
}

export function disclosures() {
  const wide = matchMedia('(min-width: 48rem)');
  const all = document.querySelectorAll<HTMLDetailsElement>('.xch-more, .fy-ev');
  const sync = () => all.forEach((d) => wide.matches && (d.open = true));
  sync();
  wide.addEventListener('change', sync);
  document.querySelectorAll<HTMLElement>('.xch-more > summary').forEach((s) =>
    s.addEventListener('click', () => requestAnimationFrame(() => s.parentElement?.querySelector<HTMLElement>('input')?.focus()))
  );
}

export function interest() {
  document.querySelector('#finder')?.addEventListener('click', (e) => (e.target as HTMLElement).closest('button') && trackOnce('Finder Used'));
  ['input', 'change'].forEach((t) => document.querySelector('#costs')?.addEventListener(t, () => trackOnce('Calculator Used')));
  document.querySelector('#faq')?.addEventListener('click', (e) => (e.target as HTMLElement).closest('summary') && trackOnce('FAQ Opened'));
}

export function barYield() {
  const bar = document.querySelector<HTMLElement>('.abar');
  const targets = document.querySelectorAll('[data-primary-cta]');
  if (!bar || !targets.length || !('IntersectionObserver' in window)) return;
  const seen = new Set<Element>();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
    const hide = seen.size > 0;
    bar.toggleAttribute('data-hide', hide);
    document.documentElement.toggleAttribute('data-abar-off', hide);
  }, { threshold: 0.6 });
  targets.forEach((t) => io.observe(t));
}
