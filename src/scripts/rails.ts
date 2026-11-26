const label: Record<string, string> = { kn: 'ಮುಂದೆ ನೋಡಿ', ta: 'மேலும் பாருங்க' };
const more = label[document.documentElement.lang.slice(0, 2)] ?? 'See more';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

function scrollable(el: HTMLElement) {
  const o = getComputedStyle(el).overflowX;
  return (o === 'auto' || o === 'scroll') && !el.closest('[data-no-hint], header, nav, .lang-seg');
}

function attach(rail: HTMLElement) {
  if (rail.dataset.hinted) return;
  rail.dataset.hinted = '';
  const host = rail.parentElement!;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  const dark = !!rail.closest('.band-night, .night');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = dark ? 'rail-hint is-dark' : 'rail-hint';
  btn.setAttribute('aria-label', more);
  btn.setAttribute('aria-hidden', 'true');
  btn.tabIndex = -1;
  btn.style.width = '2.75rem';
  btn.style.height = '2.75rem';
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  host.appendChild(btn);
  const place = () => {
    btn.style.top = `${rail.offsetTop + rail.clientHeight / 2}px`;
    btn.style.right = `${Math.max(0, host.clientWidth - (rail.offsetLeft + rail.clientWidth)) + 6}px`;
  };
  const sync = () => {
    const room = rail.scrollWidth - rail.clientWidth;
    btn.hidden = room < 8 || rail.scrollLeft >= room - 8;
    if (!btn.hidden) place();
  };
  btn.addEventListener('click', () => {
    const first = rail.firstElementChild as HTMLElement | null;
    const step = first ? first.getBoundingClientRect().width + 12 : rail.clientWidth * 0.8;
    rail.scrollBy({ left: step, behavior: calm ? 'auto' : 'smooth' });
  });
  rail.addEventListener('scroll', sync, { passive: true });
  new ResizeObserver(sync).observe(rail);
  sync();
}

function scan() {
  document.querySelectorAll<HTMLElement>('main ul, main ol, main [data-shelf], main [class*="rail"]').forEach((el) => {
    if (el.children.length > 1 && scrollable(el)) attach(el);
  });
}

if (document.readyState === 'complete') scan();
else addEventListener('load', scan);
export {};
