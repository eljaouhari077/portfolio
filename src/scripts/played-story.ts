import { hold } from './machines';

interface Story {
  /** Called just before a screen shows, also when the visitor skipped the ones before it. */
  prepare?: (to: number) => void;
  /** Puts everything back as it was at the start. */
  reset: () => void;
}

const still = matchMedia('(prefers-reduced-motion: reduce)');

/** Runs the frame of a played story: its line of steps, the hint, and the object that travels between screens. */
export function playStory(root: HTMLElement, { prepare, reset }: Story) {
  const all = (selector: string) => [...root.querySelectorAll<HTMLElement>(selector)];
  const screens = all('[data-screen]');
  const stops = all('[data-stop]');
  const hints = all('[data-hint]');
  const says = root.querySelector('[aria-live]')!;
  let at = 0;
  let timer = 0;
  let next: number | undefined;
  let run = 0;

  const travelling = () => screens[at].querySelector<HTMLElement>('[data-travels]')!;

  // The drawings on the page wait until nothing in the story moves or is about to.
  async function settle() {
    const id = ++run;
    hold(root, true);
    await Promise.allSettled(root.getAnimations({ subtree: true }).map((a) => a.finished));
    if (id === run && !timer) hold(root, false);
  }

  function cancel() {
    clearTimeout(timer);
    timer = 0;
    next = undefined;
  }

  function mark() {
    for (const [i, screen] of screens.entries()) screen.toggleAttribute('data-now', i === at);
    for (const [i, stop] of stops.entries()) {
      stop.toggleAttribute('data-reached', i <= at);
      if (i === at) stop.setAttribute('aria-current', 'step');
      else stop.removeAttribute('aria-current');
    }
    const hint = hints[at].textContent;
    if (says.textContent !== hint) says.textContent = hint;
  }

  function travel(from: DOMRect) {
    const thing = travelling();
    const to = thing.getBoundingClientRect();
    const seen = (box: DOMRect) => box.width > 0 && box.bottom > 0 && box.top < innerHeight;
    if (still.matches || !seen(from) || !seen(to)) return;
    const start = `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${from.width / to.width}, ${from.height / to.height})`;
    thing.animate({ transform: [start, 'none'], transformOrigin: ['0 0', '0 0'] }, { duration: 650, easing: 'cubic-bezier(.3,0,.15,1)' });
  }

  function go(to: number, change?: () => void) {
    cancel();
    if (to !== at) {
      const from = travelling().getBoundingClientRect();
      // The focused button is about to disappear, and focus must not go back to the top of the page.
      const focused = screens[at].contains(document.activeElement);
      change?.();
      prepare?.(to);
      at = to;
      mark();
      if (focused) screens[at].focus({ preventScroll: true });
      travel(from);
    }
    settle();
  }

  for (const [i, stop] of stops.entries()) stop.addEventListener('click', () => go(i));
  for (const again of all('[data-again]')) again.addEventListener('click', () => go(0, reset));

  const story = root.closest('.story')!;
  story.addEventListener('story-close', () => {
    clearTimeout(timer);
    timer = 0;
    run++;
    hold(root, false);
  });
  // A visitor who closed the story after an action finds the step it led to.
  story.addEventListener('story-open', () => {
    if (!timer) go(next ?? at);
  });
  mark();

  return {
    /** The visitor did what this step asks: moves on after a moment, unless they choose another step first. */
    done(step: number, after: number) {
      if (step !== at) return;
      cancel();
      next = step + 1;
      timer = window.setTimeout(() => go(step + 1), after);
      settle();
    },
    /** Stops moving on while the visitor holds something. True if it was about to. */
    pause() {
      const moving = timer > 0;
      cancel();
      run++;
      hold(root, true);
      return moving;
    },
    settle,
  };
}
