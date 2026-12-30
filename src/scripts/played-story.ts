import { hold } from './machines';

const still = matchMedia('(prefers-reduced-motion: reduce)');

/** Plays a story like a short film, step by step, while it is open and on screen. */
function playStory(root: HTMLElement) {
  const all = (selector: string) => [...root.querySelectorAll<HTMLElement>(selector)];
  const screens = all('[data-screen]');
  const stops = all('[data-stop]');
  // One before each stop but the first.
  const lines = all('[data-line]');
  const captions = all('[data-caption]');
  const view = root.querySelector('.played-window')!;
  const says = root.querySelector('[data-says]')!;
  const last = stops.length - 1;
  let at = 0;
  let open = false;
  let seen = false;
  let state: 'playing' | 'paused' | 'ended' = 'playing';
  // The line that fills is also the clock: when it is full, the next step starts.
  let clock: Animation | undefined;

  const screenAt = (step: number) => screens.find((screen) => screen.dataset.screen!.split(' ').includes(String(step)))!;
  const length = (step: number) => Number(stops[step].dataset.seconds) * 1000;
  const travelling = () => screenAt(at).querySelector<HTMLElement>('[data-travels]');

  /** Lets everything in the story run, or stops all of it where it is. */
  function update() {
    const runs = open && seen && !document.hidden && state === 'playing' && !still.matches;
    for (const animation of root.getAnimations({ subtree: true })) {
      if (animation === clock) continue;
      if (runs && animation.playState === 'paused') animation.play();
      else if (!runs && animation.playState === 'running') animation.pause();
    }
    // Paused just as it filled up, the line would never report that it is full.
    if (runs && clock && Number(clock.currentTime) >= length(at)) clock.finish();
    else if (runs) clock?.play();
    else if (clock?.playState === 'running') clock.pause();
    root.dataset.state = state;
    hold(root, runs);
  }

  function mark() {
    root.dataset.step = String(at);
    for (const screen of screens) screen.toggleAttribute('data-now', screen === screenAt(at));
    for (const [i, stop] of stops.entries()) {
      stop.toggleAttribute('data-reached', i <= at);
      if (i === at) stop.setAttribute('aria-current', 'step');
      else stop.removeAttribute('aria-current');
    }
    says.textContent = captions[at].textContent;
  }

  function travel(from?: DOMRect) {
    const thing = travelling();
    if (!from?.width || !thing) return;
    const to = thing.getBoundingClientRect();
    if (!to.width) return;
    const start = `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${from.width / to.width}, ${from.height / to.height})`;
    thing.animate({ transform: [start, 'none'], transformOrigin: ['0 0', '0 0'] }, { duration: 650, easing: 'cubic-bezier(.3,0,.15,1)' });
  }

  function play(step: number) {
    clock?.cancel();
    const from = travelling()?.getBoundingClientRect();
    if (step === at) {
      // Its animations only start again once they have been away.
      delete root.dataset.step;
      screenAt(at).removeAttribute('data-now');
      void root.offsetWidth;
    }
    const moved = step !== at;
    at = step;
    state = 'playing';
    mark();
    if (!still.matches) {
      if (moved) travel(from);
      const duration = length(at);
      clock =
        at < last
          ? lines[at].animate({ backgroundSize: ['0% 100%', '100% 100%'] }, { duration })
          : root.animate(null, { duration });
      clock.onfinish = () => {
        if (at < last) return play(at + 1);
        state = 'ended';
        update();
      };
    }
    update();
  }

  for (const [i, stop] of stops.entries()) stop.addEventListener('click', () => play(i));
  root.querySelector('[data-toggle]')!.addEventListener('click', () => {
    if (state === 'ended') return play(0);
    state = state === 'playing' ? 'paused' : 'playing';
    update();
  });

  const watcher = new IntersectionObserver(
    (entries) => {
      seen = entries.at(-1)!.intersectionRatio >= 0.5;
      update();
    },
    // The project buttons cover the top 80px while scrolling.
    { threshold: 0.5, rootMargin: '-80px 0px 0px' },
  );
  document.addEventListener('visibilitychange', update);

  const story = root.closest('.story')!;
  story.addEventListener('story-open', () => {
    open = true;
    seen = false;
    play(0);
    // Observing again always reports once, also when the story opens off screen.
    watcher.disconnect();
    watcher.observe(view);
  });
  story.addEventListener('story-close', () => {
    open = false;
    watcher.disconnect();
    clock?.cancel();
    update();
  });
}

for (const root of document.querySelectorAll<HTMLElement>('[data-played]')) playStory(root);
