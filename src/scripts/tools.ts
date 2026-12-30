const buttons = document.querySelectorAll<HTMLButtonElement>('[data-tool]');
const places = document.querySelectorAll<HTMLElement>('[data-place]');
const text = document.querySelector('#tool-text')!;
const [written, rest] = text.children;
const spoken = document.querySelector('#tool-spoken')!;
const names = document.querySelector('#tool-names')!;
const still = matchMedia('(prefers-reduced-motion: reduce)');
const perLetter = 14; // milliseconds
let frame = 0;

// The letters still to come keep their place, so words do not jump to the next line halfway.
function write(sentence: string) {
  cancelAnimationFrame(frame);
  const start = performance.now();
  const step = (now: number) => {
    const count = still.matches ? sentence.length : Math.max(0, Math.floor((now - start) / perLetter));
    written.textContent = sentence.slice(0, count);
    rest.textContent = sentence.slice(count);
    const writing = count < sentence.length;
    text.classList.toggle('writing', writing);
    if (writing) frame = requestAnimationFrame(step);
  };
  step(start);
}

function pick(button: HTMLButtonElement) {
  if (button.getAttribute('aria-pressed') === 'true') return;
  const used = button.dataset.places!.split(' ');
  for (const b of buttons) b.setAttribute('aria-pressed', String(b === button));
  for (const place of places) place.classList.toggle('lit', used.includes(place.dataset.place!));
  write(button.dataset.text!);
  spoken.textContent = button.dataset.text!;
  names.textContent = button.dataset.names!;
}

for (const button of buttons) button.addEventListener('click', () => pick(button));
