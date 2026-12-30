import { hold } from './machines';

interface Story {
  caption?: (text: string) => string;
  begin?: () => void;
  reset: () => void;
}

const still = matchMedia('(prefers-reduced-motion: reduce)');
const REST = 1000;
const KEYBOARD_REST = 2000;

export function playStory(root: HTMLElement, { caption = (text) => text, begin, reset }: Story) {
  const all = (selector: string) => [...root.querySelectorAll<HTMLElement>(selector)];
  const screens = all('[data-screen]');
  const stops = all('[data-stop]');
  const lines = all('[data-line]');
  const captions = all('[data-caption]');
  const view = root.querySelector<HTMLElement>('.played-window')!;
  const says = root.querySelector('[data-says]')!;
  const last = stops.length - 1;
  const holding = new Set<'pointer' | 'keyboard'>();
  let at = 0;
  let open = false;
  let seen: boolean | undefined;
  let state: 'playing' | 'paused' | 'ended' = 'playing';
  let ran: boolean | undefined;
  let touches = 0;
  let clock: Animation | undefined;

  const screenAt = (step: number) => screens.find((screen) => screen.dataset.screen!.split(' ').includes(String(step)))!;
  const travelling = () => screenAt(at).querySelector<HTMLElement>('[data-travels]');
  const end = (animation: Animation) => Number(animation.effect!.getComputedTiming().endTime);

  const land = (state: AnimationPlayState) => {
    for (const animation of view.getAnimations({ subtree: true })) {
      if (!('animationName' in animation) && animation.playState === state) animation.finish();
    }
  };

  function update() {
    const runs = open && !!seen && !document.hidden && state === 'playing' && !still.matches && !holding.size;
    root.dataset.state = state;
    if (runs === ran) return;
    ran = runs;
    for (const animation of root.getAnimations({ subtree: true })) {
      if (animation === clock) continue;
      if (runs && animation.playState === 'paused') animation.play();
      else if (!runs && animation.playState === 'running') animation.pause();
    }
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
      root.dispatchEvent(new Event('story-end'));
    };
  }

  function play(step: number) {
    const from = travelling()?.getBoundingClientRect();
    const before = screenAt(at);
    const focused = before.contains(document.activeElement);
    const moved = step !== at;
    for (const touched of [root, ...all('[data-touched]')]) touched.removeAttribute('data-touched');
    if (!moved) {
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
    if (focused && screenAt(at) !== before) screenAt(at).focus({ preventScroll: true });
    if (!still.matches) {
      if (moved) travel(from);
      start(Number(stops[at].dataset.seconds) * 1000);
    }
    update();
  }

  function touch() {
    land('paused');
    root.toggleAttribute('data-touched', true);
    holding.delete('keyboard');
    say();
    if (state !== 'ended' && clock && !still.matches) {
      const keyboard = view.querySelector(':focus-visible');
      const left = view.getAnimations({ subtree: true }).map((a) => end(a) - Number(a.currentTime) + 400);
      start(Math.max(keyboard ? KEYBOARD_REST : REST, ...left), at < last ? getComputedStyle(lines[at]).backgroundSize : undefined);
      if (!ran) clock.pause();
    }
    update();
    settle();
  }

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
    land('running');
    holding.add('keyboard');
    update();
    root.toggleAttribute('data-touched', true);
  });
  view.addEventListener('focusout', () => {
    if (holding.delete('keyboard')) update();
  });

  const watcher = new IntersectionObserver(
    (entries) => {
      const { intersectionRatio, intersectionRect, rootBounds } = entries.at(-1)!;
      const now = intersectionRatio >= 0.5 || (!!rootBounds && intersectionRect.height >= rootBounds.height / 2);
      if (now === seen) return;
      seen = now;
      ran = undefined;
      update();
    },
    { threshold: Array.from({ length: 11 }, (_, i) => i / 20), rootMargin: '-80px 0px 0px' },
  );
  document.addEventListener('visibilitychange', update);
  still.addEventListener('change', () => {
    clock?.cancel();
    clock = undefined;
    if (open) play(at);
  });

  const story = root.closest<HTMLElement>('.story')!;
  function opened() {
    open = true;
    seen = undefined;
    reset();
    play(0);
    watcher.disconnect();
    watcher.observe(view);
  }
  story.addEventListener('story-open', opened);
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
