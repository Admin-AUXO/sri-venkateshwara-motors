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

type Standalone = { hours: { days: number[]; open: string; close: string }[]; t: { open: string; closed: string; opensAt: string; closesAt: string } };

const standalone = () => {
  const raw = document.getElementById('visit-data');
  if (!raw || document.getElementById('page-data')) return;
  const data: Standalone = JSON.parse(raw.textContent!);
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (k: string) => parts.find((p) => p.type === k)?.value ?? '';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  const now = get('hour') + ':' + get('minute');
  const today = data.hours.find((h) => h.days.includes(day));
  const isOpen = !!today && now >= today.open && now < today.close;
  let next = today && now < today.open ? today : undefined;
  if (!next && !isOpen) next = data.hours.find((h) => h.days.includes((day + 1) % 7));
  const html =
    `<span class="${isOpen ? 'live-dot' : ''}" style="width:.6rem;height:.6rem;border-radius:50%;background:${isOpen ? '#34c26b' : '#e8a317'}"></span>` +
    (isOpen ? `${data.t.open} · ${data.t.closesAt} ${today!.close}` : `${data.t.closed}${next ? ` · ${data.t.opensAt} ${next.open}` : ''}`);
  document.querySelectorAll<HTMLElement>('[data-open]').forEach((el) => {
    el.innerHTML = html;
    el.hidden = false;
  });
  document.querySelector(`.week [data-day="${day}"]`)?.classList.add('is-today');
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
};

loadMaps();
standalone();
