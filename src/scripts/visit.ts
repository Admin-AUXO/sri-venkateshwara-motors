import { openStatus } from './status';
import { copyButtons } from './copy';
import { menu, headerHide } from './ui';

const loadMaps = () => {
  const maps = document.querySelectorAll<HTMLElement>('[data-map]');
  if (!maps.length || !window.matchMedia('(min-width: 48rem)').matches) return;
  const mount = (el: HTMLElement) => {
    if (el.querySelector('iframe')) return;
    const f = document.createElement('iframe');
    f.src = el.dataset.src!;
    f.title = el.dataset.title ?? 'Map';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    el.appendChild(f);
  };
  if (!('IntersectionObserver' in window)) return maps.forEach(mount);
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        mount(e.target as HTMLElement);
      }),
    { rootMargin: '300px' }
  );
  maps.forEach((m) => io.observe(m));
};

type Standalone = { hours: { days: number[]; open: string; close: string }[]; t: Record<string, string> };

const standalone = () => {
  const raw = document.getElementById('visit-data');
  if (!raw || document.getElementById('page-data')) return;
  const data: Standalone = JSON.parse(raw.textContent!);
  openStatus(data.hours, data.t);
  copyButtons();
  menu();
  headerHide();
};

loadMaps();
standalone();
