type Hours = { days: number[]; open: string; close: string }[];
type OpenText = Record<string, string>;

export function openStatus(hours: Hours, t: OpenText) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (k: string) => parts.find((p) => p.type === k)?.value ?? '';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  const now = get('hour') + ':' + get('minute');
  const today = hours.find((h) => h.days.includes(day));
  const isOpen = !!today && now >= today.open && now < today.close;
  let next = today && now < today.open ? today : undefined;
  if (!next && !isOpen) next = hours.find((h) => h.days.includes((day + 1) % 7));
  const html = `<span class="${isOpen ? 'live-dot' : ''}" style="width:.6rem;height:.6rem;border-radius:50%;background:${isOpen ? '#34c26b' : 'var(--color-mist)'}"></span>` + (isOpen ? `${t.open} · ${t.closesAt} ${today!.close}` : `${t.closed}${next ? ` · ${t.opensAt} ${next.open}` : ''}`);
  document.querySelectorAll<HTMLElement>('[data-open]').forEach((el) => {
    el.innerHTML = html;
    el.hidden = false;
  });
  document.querySelector(`.week [data-day="${day}"]`)?.classList.add('is-today');
}
