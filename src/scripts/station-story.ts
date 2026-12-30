import { playStory } from './played-story';

const root = document.querySelector<HTMLElement>('.station')!;
const one = <T extends Element = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
const all = <T extends Element = HTMLElement>(selector: string) => [...root.querySelectorAll<T>(selector)];
const still = matchMedia('(prefers-reduced-motion: reduce)');

const yard = one('.station-yard');
const train = one('.station-train');
const picks = all('[data-pick]');
const rows = all('.station-row');
const lines = all<SVGGElement>('.station-lines g');
const copies = all('.station-copy');
const raises = all('[data-raise]');
const names = picks.map((pick) => pick.textContent!.trim());
const counts: string[] = JSON.parse(root.dataset.counts!);
const usual = names.indexOf(root.dataset.down!);

const isOn = (i: number) => picks[i].getAttribute('aria-pressed') === 'true';
const on = () => [...picks.keys()].filter(isOn);
/** The network that goes down is always one the post goes to. */
const down = () => (isOn(usual) ? usual : on()[Math.floor(on().length / 2)]);

const story = playStory(root, {
  caption: (text) => text.replace('{count}', counts[on().length - 1]).replace('{time}', clockText()).replace('{network}', names[down()]),
  begin: () => root.removeAttribute('data-raised'),
  reset() {
    for (const i of picks.keys()) choose(i, true);
    turn(15 * 60);
  },
});

// Prepare: tap a network on or off.
function choose(i: number, chosen: boolean) {
  picks[i].setAttribute('aria-pressed', String(chosen));
  for (const n of picks.keys()) {
    for (const part of [rows[n], lines[n], copies[n]]) {
      part.toggleAttribute('data-off', !isOn(n));
      part.classList.toggle('station-held', n === down());
    }
    // Drawn last, so the tracks in use lie on top.
    if (isOn(n)) one('.station-lines').append(lines[n]);
  }
}
for (const [i, pick] of picks.entries()) {
  pick.addEventListener('click', () => {
    // Before its lamp has lit up in the film, a tap means on.
    const dark = pick.querySelector('i')!.getAnimations().some((a) => 'animationName' in a);
    if (isOn(i) && !dark && on().length === 1) {
      if (!still.matches) pick.animate({ translate: ['0', '-5px', '5px', '0'] }, 250);
    } else choose(i, dark || !isOn(i));
    pick.toggleAttribute('data-touched', true);
    story.touch();
  });
}

// Schedule: one turn of the clock is twelve hours.
const clock = one('.station-clock');
const slider = one<HTMLInputElement>('.station-clock input');
let time = 0;

function clockText() {
  return [Math.floor(time / 60), time % 60].map((n) => String(n).padStart(2, '0')).join(':');
}
function turn(to: number) {
  time = ((Math.round(to) % 1440) + 1440) % 1440;
  root.style.setProperty('--chosen', String(time));
  // In the film, the hands start up to six hours earlier.
  root.style.setProperty('--early', String(Math.max(0, time - 360)));
  slider.value = String(time);
  slider.setAttribute('aria-valuetext', clockText());
}
const quarter = (minutes: number) => Math.round(minutes / 15) * 15;
const half = (degrees: number) => ((((degrees + 180) % 360) + 360) % 360) - 180;
function angle(event: PointerEvent) {
  const { x, y, width, height } = clock.getBoundingClientRect();
  return (Math.atan2(event.clientX - x - width / 2, y + height / 2 - event.clientY) * 180) / Math.PI;
}

let grab: { angle: number; x: number; y: number; time: number; turned: boolean } | undefined;
clock.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  clock.setPointerCapture(event.pointerId);
  grab = { angle: angle(event), x: event.clientX, y: event.clientY, time, turned: false };
});
clock.addEventListener('pointermove', (event) => {
  if (!grab) return;
  if (!grab.turned && Math.hypot(event.clientX - grab.x, event.clientY - grab.y) < 5) return;
  const now = angle(event);
  grab.time += half(now - grab.angle) * 2;
  grab.angle = now;
  grab.turned = true;
  root.toggleAttribute('data-touched', true);
  turn(grab.time);
});
function release(event: PointerEvent) {
  if (!grab) return;
  const { turned } = grab;
  grab = undefined;
  if (turned) turn(quarter(time));
  else if (event.type === 'pointerup') turn(quarter(time + half(angle(event) - time / 2) * 2));
  else return;
  story.touch();
}
clock.addEventListener('pointerup', release);
clock.addEventListener('pointercancel', release);
slider.addEventListener('input', () => {
  turn(Number(slider.value));
  story.touch();
});

// Recover: raise the signal, and the copy goes on at once.
for (const raise of raises) {
  raise.addEventListener('click', () => {
    // The button disappears, so the focus moves to the picture around it.
    if (document.activeElement === raise) yard.focus({ preventScroll: true });
    root.toggleAttribute('data-raised', true);
    story.touch();
  });
}
// The tracks run from the wagon to the rows, so they depend on the width of the picture. The copies follow them.
new ResizeObserver(() => {
  const { clientWidth: width, clientHeight: height } = yard;
  if (!width) return;
  const size = (name: string) => parseFloat(getComputedStyle(yard).getPropertyValue(name));
  const rail = height - size('--rail');
  const wagon = train.offsetLeft + train.offsetWidth / 2;
  const from = train.offsetLeft + train.offsetWidth * 0.75;
  for (const [i, row] of rows.entries()) {
    const to = row.offsetLeft;
    const y = row.offsetTop + row.offsetHeight;
    const bend = (to - from) * 0.55;
    const split = `H${from}C${from + bend} ${rail} ${to - bend} ${y} ${to} ${y}`;
    for (const path of lines[i].children) path.setAttribute('d', `M-10 ${rail}${split}H${width + 10}`);
    copies[i].style.offsetPath = `path('M${wagon} ${rail}${split}H${width - size('--stop')}')`;
  }
}).observe(yard);
