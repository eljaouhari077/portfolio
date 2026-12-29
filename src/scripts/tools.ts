const buttons = document.querySelectorAll<HTMLButtonElement>('[data-tool]');
const places = document.querySelectorAll<HTMLElement>('[data-place]');
const text = document.querySelector('#tool-text')!;
const names = document.querySelector('#tool-names')!;

function pick(button: HTMLButtonElement) {
  const used = button.dataset.places!.split(' ');
  for (const b of buttons) b.setAttribute('aria-pressed', String(b === button));
  for (const place of places) place.classList.toggle('lit', used.includes(place.dataset.place!));
  text.textContent = button.dataset.text!;
  names.textContent = button.dataset.names!;
}

for (const button of buttons) button.addEventListener('click', () => pick(button));
