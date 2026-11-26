type Props = Record<string, string>;
type Plausible = (name: string, opts?: { props: Props }) => void;

const slug = (v: string | null) => (v && /^[a-z0-9-]{1,32}$/.test(v) ? v : '');
const campaign = slug(new URLSearchParams(location.search).get('utm_campaign'));
try {
  if (campaign) sessionStorage.setItem('svm-src', campaign);
} catch {}
const source = () => {
  try {
    return sessionStorage.getItem('svm-src') ?? '';
  } catch {
    return '';
  }
};

const base = (): Props => {
  const s = source();
  return { showroom: document.body.dataset.showroom ?? 'anekal', lang: document.documentElement.lang.slice(0, 2), ...(s ? { src: s } : {}) };
};

export const track = (name: string, props: Props = {}) => (window as unknown as { plausible?: Plausible }).plausible?.(name, { props: { ...base(), ...props } });

const fired = new Set<string>();
export const trackOnce = (name: string, props: Props = {}) => {
  if (fired.has(name)) return;
  fired.add(name);
  track(name, props);
};

const from = (el: Element) =>
  el.closest('[data-track-from]')?.getAttribute('data-track-from') ?? el.closest('section[id]')?.id ?? (el.closest('footer') ? 'footer' : el.closest('header') ? 'header' : 'page');

const tagWhatsApp = (a: HTMLAnchorElement) => {
  const s = source();
  if (!s || a.dataset.tagged) return;
  try {
    const u = new URL(a.href);
    const text = u.searchParams.get('text');
    if (!text || !/\(web: [^)]*\)\s*$/.test(text)) return;
    u.searchParams.set('text', text.replace(/\)\s*$/, ` · ${s})`));
    a.href = u.toString();
    a.dataset.tagged = '1';
  } catch {}
};

document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
  if (!a) return;
  const href = a.getAttribute('href') ?? '';
  const where = from(a);
  const named = a.dataset.ev;
  if (named) return track(named, { from: where });
  if (href.startsWith('tel:')) return track('Call Click', { from: where });
  if (/wa\.me\/\d/.test(href)) {
    tagWhatsApp(a);
    const intent = /\(web: ([a-z-]+)/.exec(decodeURIComponent(a.href))?.[1] ?? 'other';
    const model = a.closest<HTMLElement>('[data-model]')?.dataset.model;
    return track('WhatsApp Click', { intent, from: where, ...(model ? { model } : {}) });
  }
  if (href.includes('wa.me/?')) return track('Share Click', { from: where });
  if (/google\.com\/maps\/dir|maps\.google\.com.*daddr|api=1.*destination/.test(href)) return track('Directions Click', { from: where });
  if (href.includes('tvsmotor.com')) return track('Spec Link Click', { model: a.closest<HTMLElement>('[data-model]')?.dataset.model ?? '' });
  if (href.endsWith('.vcf')) return track('Card Saved', { from: where });
  if (a.hasAttribute('hreflang')) return track('Language Switch', { to: a.getAttribute('hreflang') ?? '' });
});

document.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLElement>('[data-share]');
  if (b) track('Share Click', { from: from(b) });
});

document.addEventListener(
  'toggle',
  (e) => {
    const d = e.target as HTMLDetailsElement;
    if (d.open && d.classList.contains('ch-note')) trackOnce('Price Notes Opened');
  },
  true
);

if (document.body.dataset.notFound !== undefined) track('Page Not Found', { path: location.pathname });

if ('IntersectionObserver' in window) {
  const end = document.querySelector('footer') ?? document.body.lastElementChild;
  if (end) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((x) => x.isIntersecting)) {
        trackOnce('Scroll To End');
        io.disconnect();
      }
    });
    io.observe(end);
  }
}
