document.querySelectorAll<HTMLButtonElement>('[data-cu-more]').forEach((btn) => {
  const list = btn.parentElement?.querySelector<HTMLElement>('[data-cu-list]');
  if (!list) return;
  btn.addEventListener('click', () => {
    const open = list.toggleAttribute('data-open');
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? btn.dataset.less! : btn.dataset.more!;
  });
});
export {};
