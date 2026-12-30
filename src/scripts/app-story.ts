import { playStory } from './played-story';

const root = document.querySelector<HTMLElement>('.app-story')!;
const answers = [...root.querySelectorAll<HTMLElement>('[data-answer]')];
const [TUESDAY, THURSDAY] = [1, 3];

const press = (buttons: Iterable<Element>, chosen: number) => {
  for (const [i, button] of [...buttons].entries()) button.setAttribute('aria-pressed', String(i === chosen));
};

function place(step: 'plan' | 'sync', day: number) {
  root.style.setProperty(`--${step}`, String(day));
  press(root.querySelectorAll(`.app-${step} [data-day]`), day);
  if (step === 'plan') place('sync', day === THURSDAY ? TUESDAY : THURSDAY);
}

const story = playStory(root, {
  reset() {
    place('plan', TUESDAY);
    press(answers, 0);
  },
});

for (const step of ['plan', 'sync'] as const) {
  const post = root.querySelector<HTMLElement>(`.app-${step} [data-travels]`)!;
  const days = [...root.querySelectorAll<HTMLElement>(`.app-${step} [data-day]`)];
  let grab: { x: number; y: number } | undefined;

  function choose(day: number) {
    place(step, day);
    story.touch();
  }
  const under = ({ clientX: x, clientY: y }: PointerEvent) => {
    const away = days.map((day) => {
      const { left, right, top, bottom } = day.getBoundingClientRect();
      return Math.hypot(Math.max(left - x, x - right, 0), Math.max(top - y, y - bottom, 0));
    });
    const nearest = Math.min(...away);
    return nearest < 30 ? away.indexOf(nearest) : -1;
  };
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
