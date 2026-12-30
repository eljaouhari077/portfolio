// The visitor's colour. The one kept from last time is set in Page.astro, before the page is drawn.
const root = document.documentElement;
const picker = document.querySelector<HTMLElement>('.color-picker')!;
const button = picker.querySelector('button')!;
const panel = picker.querySelector('fieldset')!;

function open(on: boolean) {
  panel.hidden = !on;
  button.setAttribute('aria-expanded', String(on));
}

for (const input of panel.querySelectorAll('input')) {
  if (input.value === root.dataset.color) input.checked = true;
  input.addEventListener('change', () => {
    root.dataset.color = input.value;
    document.querySelector<HTMLLinkElement>('link[rel=icon]')!.href = `/favicon-${input.value}.svg`;
    // Some browsers block storage. The colour still changes, but it is not kept.
    try {
      localStorage.setItem('color', input.value);
    } catch {}
  });
}

button.addEventListener('click', () => {
  open(Boolean(panel.hidden));
  if (!panel.hidden) panel.querySelector<HTMLInputElement>(':checked')!.focus();
});
picker.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || panel.hidden) return;
  open(false);
  button.focus();
});
document.addEventListener('pointerdown', (event) => {
  if (!picker.contains(event.target as Node)) open(false);
});
picker.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !picker.contains(event.relatedTarget as Node)) open(false);
});

export {};
