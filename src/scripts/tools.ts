const buttons = document.querySelectorAll<HTMLButtonElement>('[data-tool]');
const places = document.querySelectorAll<HTMLElement>('[data-place]');
const text = document.querySelector('#tool-text')!;
const [written, rest] = text.children;
const about = document.querySelectorAll<HTMLElement>('[data-about]');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const perLetter = 14;
let frame = 0;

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
  const chosen = about[[...buttons].indexOf(button)];
  for (const p of about) p.hidden = p !== chosen;
  write(chosen.querySelector('span')!.textContent);
}

const more = document.querySelector<HTMLElement>('[data-more]')!;
more.addEventListener('click', () => {
  const later = [...document.querySelectorAll<HTMLElement>('.later-tool')];
  for (const button of later) button.classList.remove('later-tool');
  more.remove();
  later[0].focus({ preventScroll: true });
});

for (const button of buttons) button.addEventListener('click', () => pick(button));
