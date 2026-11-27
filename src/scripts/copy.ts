export function copyButtons() {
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
}
