import { hold } from './machines';

interface Story {
  /** Fills in a caption that depends on what the visitor chose. */
  caption?: (text: string) => string;
  /** Called when a step starts. */
  begin?: () => void;
  /** Puts back the example, for a story that starts over. */
  reset: () => void;
}

const still = matchMedia('(prefers-reduced-motion: reduce)');
// How long a step rests after the visitor touched it. Moving between controls with the keyboard takes longer.
const REST = 1000;
const KEYBOARD_REST = 2000;

/**
 * Plays a story like a short film, step by step, while it is open and on screen.
 * The visitor can take over a step through anything marked data-touch.
 */
export function playStory(root: HTMLElement, { caption = (text) => text, begin, reset }: Story) {
  const all = (selector: string) => [...root.querySelectorAll<HTMLElement>(selector)];
  const screens = all('[data-screen]');
  const stops = all('[data-stop]');
  // One before each stop but the first.
  const lines = all('[data-line]');
  const captions = all('[data-caption]');
  const view = root.querySelector<HTMLElement>('.played-window')!;
  const says = root.querySelector('[data-says]')!;
  const last = stops.length - 1;
  // What keeps the film waiting: a pointer that is down, or the keyboard on something not used yet.
  const holding = new Set<'pointer' | 'keyboard'>();
  let at = 0;
  let open = false;
  let seen = false;
  let state: 'playing' | 'paused' | 'ended' = 'playing';
  let ran: boolean | undefined;
  let touches = 0;
  // The line that fills is also the clock: when it is full, the next step starts.
  let clock: Animation | undefined;

  const screenAt = (step: number) => screens.find((screen) => screen.dataset.screen!.split(' ').includes(String(step)))!;
  const travelling = () => screenAt(at).querySelector<HTMLElement>('[data-travels]');
  const end = (animation: Animation) => Number(animation.effect!.getComputedTiming().endTime);

  /** Lets everything in the story run, or stops all of it where it is. */
  function update() {
    const runs = open && seen && !document.hidden && state === 'playing' && !still.matches && !holding.size;
    root.dataset.state = state;
    // Only when it changes: what the visitor moves in a paused film still has to move.
    if (runs === ran) return;
    ran = runs;
    for (const animation of root.getAnimations({ subtree: true })) {
      if (animation === clock) continue;
      if (runs && animation.playState === 'paused') animation.play();
      else if (!runs && animation.playState === 'running') animation.pause();
    }
    // Paused just as it filled up, the line would never report that it is full.
    if (runs && clock && Number(clock.currentTime) >= end(clock)) clock.finish();
    else if (runs) clock?.play();
    else if (clock?.playState === 'running') clock.pause();
    hold(root, runs);
  }

  function say() {
    const text = caption(captions[at].textContent);
    if (says.textContent !== text) says.textContent = text;
  }

  function mark() {
    root.dataset.step = String(at);
    root.toggleAttribute('data-still', still.matches);
    for (const screen of screens) {
      screen.toggleAttribute('data-now', screen === screenAt(at));
      // A picture on its way out is still visible for a moment.
      screen.inert = screen !== screenAt(at);
    }
    for (const [i, stop] of stops.entries()) {
      stop.toggleAttribute('data-reached', i <= at);
      if (i === at) stop.setAttribute('aria-current', 'step');
      else stop.removeAttribute('aria-current');
    }
    screenAt(at).setAttribute('aria-label', stops[at].textContent.trim());
    say();
  }

  function travel(from?: DOMRect) {
    const thing = travelling();
    if (!from?.width || !thing) return;
    const to = thing.getBoundingClientRect();
    if (!to.width) return;
    const start = `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${from.width / to.width}, ${from.height / to.height})`;
    thing.animate({ transform: [start, 'none'], transformOrigin: ['0 0', '0 0'] }, { duration: 650, easing: 'cubic-bezier(.3,0,.15,1)' });
  }

  function start(duration: number, from = '0% 100%') {
    clock?.cancel();
    clock = at < last ? lines[at].animate({ backgroundSize: [from, '100% 100%'] }, { duration }) : root.animate(null, { duration });
    clock.onfinish = () => {
      if (at < last) return play(at + 1);
      state = 'ended';
      update();
    };
  }

  function play(step: number) {
    const from = travelling()?.getBoundingClientRect();
    const before = screenAt(at);
    const focused = before.contains(document.activeElement);
    const moved = step !== at;
    for (const touched of [root, ...all('[data-touched]')]) touched.removeAttribute('data-touched');
    if (!moved) {
      // Its animations only start again once they have been away.
      delete root.dataset.step;
      before.removeAttribute('data-now');
      void root.offsetWidth;
    }
    at = step;
    state = 'playing';
    holding.clear();
    ran = undefined;
    begin?.();
    mark();
    // What had the focus is about to disappear, and focus must not go back to the top of the page.
    if (focused && screenAt(at) !== before) screenAt(at).focus({ preventScroll: true });
    if (!still.matches) {
      if (moved) travel(from);
      start(Number(stops[at].dataset.seconds) * 1000);
    }
    update();
  }

  /** The visitor changed something in the picture, so the film goes on from there after a moment. */
  function touch() {
    root.toggleAttribute('data-touched', true);
    holding.delete('keyboard');
    say();
    if (state !== 'ended' && clock && !still.matches) {
      const keyboard = view.querySelector(':focus-visible');
      // What is still on its way, such as the rest of a row of lamps, gets there first.
      const left = view.getAnimations({ subtree: true }).map((a) => end(a) - Number(a.currentTime) + 400);
      start(Math.max(keyboard ? KEYBOARD_REST : REST, ...left), at < last ? getComputedStyle(lines[at]).backgroundSize : undefined);
      if (!ran) clock.pause();
    }
    update();
    settle();
  }

  // The drawings on the page also wait for what the visitor moves in a film that stands still.
  async function settle() {
    const id = ++touches;
    hold(root, true);
    await Promise.allSettled(view.getAnimations({ subtree: true }).filter((a) => a.playState === 'running').map((a) => a.finished));
    if (id === touches) hold(root, !!ran);
  }

  for (const [i, stop] of stops.entries()) stop.addEventListener('click', () => play(i));
  root.querySelector('[data-toggle]')!.addEventListener('click', () => {
    if (state === 'ended') {
      reset();
      return play(0);
    }
    state = state === 'playing' ? 'paused' : 'playing';
    update();
  });

  const touchable = (event: Event) => (event.target as Element).closest('[data-touch]');
  view.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0 || !touchable(event)) return;
    holding.add('pointer');
    update();
  });
  for (const type of ['pointerup', 'pointercancel']) {
    addEventListener(type, () => {
      if (holding.delete('pointer')) update();
    });
  }
  view.addEventListener('focusin', (event) => {
    if (!touchable(event) || !(event.target as Element).matches(':focus-visible')) return;
    holding.add('keyboard');
    update();
    // It may not have appeared yet, and a film that waits would never show it.
    root.toggleAttribute('data-touched', true);
  });
  view.addEventListener('focusout', () => {
    if (holding.delete('keyboard')) update();
  });

  const watcher = new IntersectionObserver(
    (entries) => {
      seen = entries.at(-1)!.intersectionRatio >= 0.5;
      ran = undefined;
      update();
    },
    // The project buttons cover the top 80px while scrolling.
    { threshold: 0.5, rootMargin: '-80px 0px 0px' },
  );
  document.addEventListener('visibilitychange', update);

  const story = root.closest<HTMLElement>('.story')!;
  function opened() {
    open = true;
    seen = false;
    reset();
    play(0);
    // Observing again always reports once, also when the story opens off screen.
    watcher.disconnect();
    watcher.observe(view);
  }
  story.addEventListener('story-open', opened);
  // Already opened by its address, before this script ran.
  if (!story.hidden) queueMicrotask(opened);
  story.addEventListener('story-close', () => {
    open = false;
    touches++;
    holding.clear();
    watcher.disconnect();
    clock?.cancel();
    clock = undefined;
    ran = undefined;
    update();
  });
  return { touch };
}
