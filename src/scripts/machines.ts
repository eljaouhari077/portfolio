// One machine at a time keeps the page light on slow phones.
const still = matchMedia('(prefers-reduced-motion: reduce)');
const onScreen = new Set<HTMLElement>();
const played = new Set<HTMLElement>();
let queue: HTMLElement[] = [];
let active: HTMLElement | undefined;
const holders = new Set<unknown>();

function stop() {
  active?.classList.remove('go');
  active = undefined;
}

async function start(machine: HTMLElement) {
  if (still.matches || holders.size) return;
  stop();
  active = machine;
  played.add(machine);
  machine.classList.remove('waits');
  machine.classList.add('go');
  await Promise.allSettled(machine.getAnimations({ subtree: true }).map((a) => a.finished));
  // Another machine may have taken over while this one was finishing.
  if (active !== machine) return;
  stop();
  next();
}

function next() {
  if (holders.size) return;
  const machine = queue.shift();
  if (machine) start(machine);
}

// Lets the drawing that is playing finish, but no other one start. True once everything is still.
export function waitTurn(holder: unknown) {
  holders.add(holder);
  return !active;
}

// Keeps every drawing still while something else on the page moves.
export function hold(holder: unknown, on: boolean) {
  if (on) holders.add(holder);
  else holders.delete(holder);
  if (holders.size) stop();
  else if (!active) next();
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      const machine = entry.target as HTMLElement;
      if (entry.isIntersecting) onScreen.add(machine);
      else onScreen.delete(machine);
      if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
        if (!played.has(machine) && machine.closest('[data-autoplay]') && !queue.includes(machine)) queue.push(machine);
      } else if (!entry.isIntersecting) {
        queue = queue.filter((m) => m !== machine);
        if (machine === active) stop();
      }
    }
    if (!active) next();
  },
  // The project buttons cover the top 80px while scrolling.
  { threshold: [0, 0.6], rootMargin: '-80px 0px 0px' },
);
for (const machine of document.querySelectorAll<HTMLElement>('[data-machine]')) {
  if ('waits' in machine.dataset && !still.matches) machine.classList.add('waits');
  observer.observe(machine);
}

for (const area of document.querySelectorAll<HTMLElement>('[data-hover]')) {
  area.addEventListener('pointerenter', (event) => {
    const machine = area.querySelector<HTMLElement>('[data-machine]');
    if (event.pointerType === 'mouse' && machine && machine !== active && onScreen.has(machine)) start(machine);
  });
}
