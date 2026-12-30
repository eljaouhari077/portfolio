import { playStory } from './played-story';

const root = document.querySelector<HTMLElement>('.ai-story')!;
const view = root.querySelector<HTMLElement>('.played-window')!;
const examples = [...root.querySelectorAll<HTMLElement>('.ai-old')];
const posts = [...root.querySelectorAll<HTMLElement>('.ai-new')];
const marks = (parent: HTMLElement, kind: string) => [...parent.querySelectorAll<HTMLElement>(`[data-${kind}]`)];

/** The place in the window, without the movement of the moment. */
function place(element: HTMLElement) {
  let [x, y] = [0, 0];
  for (let e = element; e !== view; e = e.offsetParent as HTMLElement) {
    x += e.offsetLeft;
    y += e.offsetTop;
  }
  return { x, y, width: element.offsetWidth, height: element.offsetHeight };
}

/** Where the phrases fly from and to depends on how the lines break. */
function measure() {
  for (const [idea, example] of examples.entries()) {
    if (!example.offsetWidth) continue;
    const base = place(example);
    const from = marks(example, 'from').map(place);
    const to = marks(posts[idea], 'to');
    for (const [i, { x, y, width, height }] of from.entries()) {
      const end = place(to[i]);
      to[i].style.setProperty('--from', `translate(${x - end.x}px, ${y - end.y}px) scale(${width / end.width})`);
      example.style.setProperty(`--start-${i}`, `${x - base.x}px ${y - base.y + height - 6}px`);
      example.style.setProperty(`--end-${i}`, `${x - base.x + width - 6}px ${y - base.y + height - 6}px`);
    }
    const last = to.at(-1)!;
    const end = place(last);
    const pushed = place(marks(posts[idea], 'pushed')[0]);
    last.style.setProperty('--pushed', `translate(${pushed.x - end.x}px, ${pushed.y - end.y}px)`);
  }
}

const observer = new ResizeObserver(measure);
for (const element of [view, ...root.querySelectorAll('mark')]) observer.observe(element);

const ideas = [...root.querySelectorAll<HTMLElement>('[data-choose]')];

function choose(chosen: number) {
  for (const [i, idea] of ideas.entries()) {
    idea.setAttribute('aria-pressed', String(i === chosen));
    idea.toggleAttribute('data-travels', i === chosen);
    examples[i].hidden = posts[i].hidden = i !== chosen;
  }
  for (const name of root.querySelectorAll('[data-name]')) name.textContent = ideas[chosen].textContent;
}

const story = playStory(root, { reset: () => choose(0) });
for (const [i, idea] of ideas.entries()) {
  idea.addEventListener('click', () => {
    choose(i);
    story.touch();
  });
}
