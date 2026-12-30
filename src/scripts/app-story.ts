import { playStory } from './played-story';

const root = document.querySelector<HTMLElement>('.app-story')!;
const weeks = [...root.querySelectorAll<HTMLElement>('[data-week]')];
const answers = [...root.querySelectorAll<HTMLElement>('[data-answer]')];
const TUESDAY = 1;
let chosen: number | undefined;

function place(day: number | undefined) {
  chosen = day;
  for (const week of weeks) {
    week.toggleAttribute('data-placed', day !== undefined);
    if (day !== undefined) week.style.setProperty('--day', String(day));
    for (const [i, button] of week.querySelectorAll('[data-day]').entries()) button.setAttribute('aria-pressed', String(i === day));
  }
}

function answer(chosen?: HTMLElement) {
  for (const button of answers) button.setAttribute('aria-pressed', String(button === chosen));
}

const story = playStory(root, {
  prepare: (to) => {
    if (to > 0 && chosen === undefined) place(TUESDAY);
  },
  reset: () => {
    place(undefined);
    answer();
  },
});

// Tap a day, or drag the post onto it.
function plan(week: HTMLElement, onDay: (day: number) => void) {
  const post = week.querySelector<HTMLElement>('.app-post')!;
  const days = [...week.querySelectorAll<HTMLElement>('[data-day]')];
  let grab: { x: number; y: number; moving: boolean } | undefined;

  const under = (event: PointerEvent) =>
    days.findIndex((day) => {
      const { left, right, top, bottom } = day.getBoundingClientRect();
      return event.clientX >= left && event.clientX < right && event.clientY > top - 30 && event.clientY < bottom + 30;
    });
  const light = (over: number) => days.forEach((day, i) => day.toggleAttribute('data-over', i === over));

  for (const [i, day] of days.entries()) day.addEventListener('click', () => onDay(i));

  post.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    post.setPointerCapture(event.pointerId);
    grab = { x: event.clientX, y: event.clientY, moving: story.pause() };
    post.toggleAttribute('data-held', true);
  });
  post.addEventListener('pointermove', (event) => {
    if (!grab) return;
    post.style.translate = `${event.clientX - grab.x}px ${event.clientY - grab.y}px`;
    light(under(event));
  });
  function drop(event: PointerEvent) {
    if (!grab) return;
    const moved = Math.hypot(event.clientX - grab.x, event.clientY - grab.y) > 8;
    const day = event.type === 'pointerup' && moved ? under(event) : -1;
    const { moving } = grab;
    grab = undefined;
    light(-1);
    post.removeAttribute('data-held');
    // Turns the transitions back on before letting go, so the post glides into place.
    void post.offsetWidth;
    post.style.translate = '';
    if (day >= 0) onDay(day);
    else if (moving && chosen !== undefined) onDay(chosen);
    else story.settle();
  }
  post.addEventListener('pointerup', drop);
  post.addEventListener('pointercancel', drop);
}

const [first, mine] = weeks;
plan(first, (day) => {
  place(day);
  story.done(0, 900);
});
plan(mine, (day) => {
  place(day);
  story.done(1, 1700);
});
for (const button of answers) {
  button.addEventListener('click', () => {
    answer(button);
    story.done(2, 1400);
  });
}
