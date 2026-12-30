import { playStory } from './played-story';

const root = document.querySelector<HTMLElement>('.app-story')!;
const answers = [...root.querySelectorAll<HTMLElement>('[data-answer]')];
const [TUESDAY, THURSDAY] = [1, 3];

const press = (buttons: Iterable<Element>, chosen: number) => {
  for (const [i, button] of [...buttons].entries()) button.setAttribute('aria-pressed', String(i === chosen));
};

/** Puts the post on a day. In "Plan" that is where the next step starts from. */
function place(step: 'plan' | 'sync', day: number) {
  root.style.setProperty(`--${step}`, String(day));
  press(root.querySelectorAll(`.app-${step} [data-day]`), day);
  // The film always moves the post in the next step, so never to the day it is on.
  if (step === 'plan') place('sync', day === THURSDAY ? TUESDAY : THURSDAY);
}

const story = playStory(root, {
  reset() {
    place('plan', TUESDAY);
    press(answers, 0);
  },
});

// Tap a day, or drag the post onto it.
for (const step of ['plan', 'sync'] as const) {
  const post = root.querySelector<HTMLElement>(`.app-${step} [data-travels]`)!;
  const days = [...root.querySelectorAll<HTMLElement>(`.app-${step} [data-day]`)];
  let grab: { x: number; y: number } | undefined;

  function choose(day: number) {
    place(step, day);
    story.touch();
  }
  const under = (event: PointerEvent) =>
    days.findIndex((day) => {
      const { left, right, top, bottom } = day.getBoundingClientRect();
      return event.clientX >= left && event.clientX < right && event.clientY > top - 30 && event.clientY < bottom + 30;
    });
  const light = (over: number) => days.forEach((day, i) => day.toggleAttribute('data-over', i === over));

  for (const [i, day] of days.entries()) day.addEventListener('click', () => choose(i));

  post.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    post.setPointerCapture(event.pointerId);
    grab = { x: event.clientX, y: event.clientY };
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
    grab = undefined;
    light(-1);
    post.removeAttribute('data-held');
    // Turns the transitions back on before letting go, so the post glides into place.
    void post.offsetWidth;
    post.style.translate = '';
    if (day >= 0) choose(day);
  }
  post.addEventListener('pointerup', drop);
  post.addEventListener('pointercancel', drop);
}

for (const [i, answer] of answers.entries()) {
  answer.addEventListener('click', () => {
    press(answers, i);
    story.touch();
  });
}
