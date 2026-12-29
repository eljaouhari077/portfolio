import { hold } from './machines';

const demo = document.querySelector<HTMLElement>('.resume-demo')!;
const all = (selector: string) => [...demo.querySelectorAll<HTMLElement>(selector)];
const says = demo.querySelector('[data-says]')!;
const score = demo.querySelector('output')!;
const bar = demo.querySelector<HTMLElement>('.resume-bar')!;
const fixes = all('[data-fix]');
const still = matchMedia('(prefers-reduced-motion: reduce)');
// Always in the order the visitor sees.
const sections = all('[data-section]');

// Each section slides from where it was to where the change put it.
function slide(change: () => void) {
  const before = new Map(sections.map((section) => [section, section.getBoundingClientRect().top]));
  change();
  if (still.matches) return;
  hold(demo, true);
  const moves = sections.map((section) => {
    const from = `translateY(${before.get(section)! - section.getBoundingClientRect().top}px)`;
    return section.animate({ transform: [from, 'none'] }, { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' }).finished;
  });
  Promise.allSettled(moves).then(() => hold(demo, false));
}

function showOrder() {
  for (const [i, section] of sections.entries()) {
    section.style.order = String(i);
    const [up, down] = section.querySelectorAll('[data-step]');
    up.setAttribute('aria-disabled', String(i === 0));
    down.setAttribute('aria-disabled', String(i === sections.length - 1));
  }
}

function showScore() {
  const value = 100 - fixes.filter((fix) => fix.getAttribute('aria-pressed') === 'false').length * 20;
  score.textContent = String(value);
  bar.style.width = `${value}%`;
}

for (const arrow of all('[data-step]')) {
  arrow.addEventListener('click', () => {
    const section = arrow.closest<HTMLElement>('[data-section]')!;
    const from = sections.indexOf(section);
    const to = from + Number(arrow.dataset.step);
    if (!sections[to]) return;
    slide(() => {
      [sections[from], sections[to]] = [sections[to], sections[from]];
      showOrder();
    });
    says.textContent = demo.dataset.moved!.replace('{section}', section.dataset.section!).replace('{place}', String(to + 1));
  });
}

for (const fix of fixes) {
  fix.addEventListener('click', () => {
    const done = fix.getAttribute('aria-pressed') === 'false';
    fix.setAttribute('aria-pressed', String(done));
    fix.parentElement!.toggleAttribute('data-fixed', done);
    showScore();
  });
}

showOrder();
showScore();
