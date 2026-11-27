import { calm } from './motion';

const STEP = 4200;

document.querySelectorAll<HTMLElement>('[data-hero-art]').forEach((art) => {
  const slides = [...art.querySelectorAll<HTMLElement>('[data-hero-slide]')];
  const dots = [...art.querySelectorAll<HTMLButtonElement>('[data-hero-dot]')];
  let now = 0;
  let timer = 0;
  let paused = false;
  let pinned = false;
  let onScreen = true;

  const show = (next: number) => {
    const n = (next + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.classList.toggle('is-on', i === n);
      s.classList.toggle('is-past', i < n);
      s.setAttribute('aria-hidden', String(i !== n));
    });
    dots.forEach((d, i) => {
      d.classList.toggle('is-on', i === n);
      d.setAttribute('aria-pressed', String(i === n));
    });
    art.style.setProperty('--turn', String(n * 72));
    now = n;
  };

  const stop = () => window.clearInterval(timer);
  const start = () => {
    stop();
    if (calm || paused || pinned || !onScreen) return;
    art.classList.remove('is-idle');
    void art.offsetWidth;
    art.classList.add('is-running');
    timer = window.setInterval(() => show(now + 1), STEP);
  };

  dots.forEach((d, i) =>
    d.addEventListener('click', () => {
      pinned = true;
      stop();
      art.classList.add('is-paused');
      show(i);
    })
  );

  const hold = (on: boolean) => {
    paused = on;
    art.classList.toggle('is-paused', on);
    if (on) stop();
    else start();
  };
  art.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && hold(true));
  art.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && hold(false));
  art.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    pinned = true;
    stop();
    art.classList.add('is-paused');
  });
  if ('IntersectionObserver' in window)
    new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) start();
      else stop();
    }, { threshold: 0.25 }).observe(art);
  art.addEventListener('focusin', () => hold(true));
  art.addEventListener('focusout', () => hold(false));
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  slides.forEach((s, i) => s.setAttribute('aria-hidden', String(i !== 0)));
  start();
});
