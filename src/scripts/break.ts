import { hold } from './machines';

interface Stop {
  step: number;
  fails: boolean;
  say?: string;
}

const still = matchMedia('(prefers-reduced-motion: reduce)');
const phone = matchMedia('(width < 48rem)');
const MOVE = 420;
const PASS = 200;
const READ = 2600;
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

function setUp(section: HTMLElement) {
  const button = section.querySelector('button')!;
  const says = section.querySelector('[aria-live]')!;
  const hint = says.textContent;
  const list = section.querySelector('ol')!;
  const steps = [...list.querySelectorAll<HTMLElement>('li:not(.marker)')];
  const marker = list.querySelector<HTMLElement>('.marker')!;
  const path: Stop[] = JSON.parse(section.dataset.path!);
  let run = 0;
  let running = false;
  let following = false;
  const place = (stop: Stop) => `translateY(${steps[stop.step].offsetTop}px)`;

  function show(stop: Stop) {
    for (const [i, step] of steps.entries()) {
      step.toggleAttribute('data-failed', stop.fails && i === stop.step);
      if (i === stop.step) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    }
    if (stop.say) says.textContent = stop.say;
  }

  // On a phone, the later steps are below the screen.
  function follow(stop: Stop) {
    if (following) steps[stop.step].scrollIntoView({ block: 'nearest' });
  }

  // A visitor who scrolls keeps control of the page.
  for (const event of ['wheel', 'touchmove', 'keydown']) {
    addEventListener(event, () => (following = false), { passive: true });
  }

  function move(from: Stop | undefined, to: Stop) {
    for (const animation of marker.getAnimations()) animation.cancel();
    marker.style.opacity = '1';
    marker.style.transform = place(to);
    if (from && !still.matches) {
      marker.animate({ transform: [place(from), place(to)] }, { duration: MOVE, easing: 'cubic-bezier(.3,0,.2,1)' });
    }
  }

  function shake(stop: Stop) {
    if (still.matches) return;
    const at = place(stop);
    marker.animate({ transform: [0, -7, 7, -5, 5, 0].map((x) => `${at} translateX(${x}px)`) }, { duration: 360 });
  }

  function finish() {
    run++;
    running = false;
    move(undefined, path.at(-1)!);
    show(path.at(-1)!);
    hold(section, false);
  }

  // Nothing runs off screen: a visitor who leaves finds the result, not the middle.
  const watcher = new IntersectionObserver((entries) => {
    if (!entries.at(-1)!.isIntersecting && running) finish();
  });

  async function start() {
    const id = ++run;
    running = true;
    // Observing again always reports once, even if the visitor has already left.
    watcher.disconnect();
    watcher.observe(section);
    hold(section, true);
    says.textContent = hint;
    following = phone.matches;
    if (!following) list.scrollIntoView({ block: 'nearest' });
    for (const [i, stop] of path.entries()) {
      move(path[i - 1], stop);
      follow(stop);
      if (i > 0) await wait(MOVE);
      if (id !== run) return;
      show(stop);
      if (stop.fails) shake(stop);
      if (stop === path.at(-1)) return finish();
      await wait(stop.say ? READ : PASS);
      if (id !== run) return;
    }
  }

  button.addEventListener('click', start);

  // The steps change height with the window, and have none while the story is closed.
  new ResizeObserver(() => {
    if (run && !running) move(undefined, path.at(-1)!);
  }).observe(list);
}

for (const section of document.querySelectorAll<HTMLElement>('.break')) setUp(section);
