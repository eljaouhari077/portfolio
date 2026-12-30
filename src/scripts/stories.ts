import { hold } from './machines';

const still = matchMedia('(prefers-reduced-motion: reduce)');
const rolls = new Map<HTMLElement, Animation>();
const toggles = [...document.querySelectorAll<HTMLElement>('.story-button')];
const storyOf = (button: HTMLElement) => document.getElementById(button.getAttribute('aria-controls')!)!;
const partOf = (button: HTMLElement) => button.closest('li')!;

function roll(story: HTMLElement, open: boolean) {
  story.hidden = false;
  const seen = Math.min(story.offsetHeight, Math.max(innerHeight - story.getBoundingClientRect().top, 0));
  const flat = { marginBlock: '0', borderBlockWidth: '0', height: '0', paddingBlock: '0', overflow: 'clip' };
  const full = { height: `${open ? seen : story.offsetHeight}px`, overflow: 'clip' };
  const animation = story.animate(open ? [flat, full] : [full, flat], {
    duration: open ? 550 : 500,
    easing: open ? 'cubic-bezier(.3,0,.15,1)' : 'cubic-bezier(.4,0,.6,1)',
  });
  rolls.set(story, animation);
  hold(story, true);
  animation.onfinish = () => {
    rolls.delete(story);
    story.hidden = !open;
    hold(story, false);
  };
}

function set(story: HTMLElement, open: boolean, animated: boolean) {
  story.dispatchEvent(new Event(open ? 'story-open' : 'story-close'));
  rolls.get(story)?.cancel();
  rolls.delete(story);
  hold(story, false);
  if (animated && !still.matches) roll(story, open);
  else story.hidden = !open;
}

function toggle(button: HTMLElement, open: boolean, animated = false) {
  const top = button.getBoundingClientRect().top;
  for (const b of toggles) {
    const on = open && b === button;
    b.setAttribute('aria-expanded', String(on));
    if (on || !storyOf(b).hidden) set(storyOf(b), on, animated && b === button);
  }
  scrollBy({ top: button.getBoundingClientRect().top - top, behavior: 'instant' });
  history.replaceState(null, '', open ? `#${partOf(button).id}` : location.pathname);
}

for (const button of toggles) {
  button.addEventListener('click', () => toggle(button, button.getAttribute('aria-expanded') === 'false', true));
  storyOf(button).querySelector('[data-close]')!.addEventListener('click', () => {
    toggle(button, false, true);
    button.focus({ preventScroll: true });
    partOf(button).scrollIntoView({ behavior: still.matches ? 'instant' : 'smooth' });
  });
}

function openFromAddress() {
  const button = toggles.find((b) => `#${partOf(b).id}` === location.hash);
  if (!button) return;
  const panel = partOf(button).closest('[role=tabpanel]')!;
  document.querySelector<HTMLElement>(`[role=tab][aria-controls="${panel.id}"][aria-selected=false]`)?.click();
  toggle(button, true);
  partOf(button).scrollIntoView({ behavior: 'instant' });
}
addEventListener('hashchange', openFromAddress);
openFromAddress();
