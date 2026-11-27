import { calm } from '../motion';

const shown = new WeakMap<Element, number>();

export function tween(el: Element | null, to: number, fmt: (n: number) => string, instant = false) {
  if (!el) return;
  const from = shown.get(el) ?? to;
  shown.set(el, to);
  if (calm || instant || from === to) {
    el.textContent = fmt(to);
    return;
  }
  const start = performance.now();
  const step = (now: number) => {
    if (shown.get(el) !== to) return;
    const k = Math.min(1, (now - start) / 300);
    const e = 1 - (1 - k) ** 3;
    el.textContent = fmt(from + (to - from) * e);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function bar(form: HTMLElement, key: string, share: number) {
  const el = form.querySelector<HTMLElement>(`[data-bar="${key}"]`);
  if (el) el.style.transform = `scaleX(${Math.max(0.02, Math.min(1, share))})`;
}
