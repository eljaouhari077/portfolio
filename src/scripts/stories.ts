const toggles = [...document.querySelectorAll<HTMLElement>('.story-button')];
const storyOf = (button: HTMLElement) => document.getElementById(button.getAttribute('aria-controls')!)!;
const partOf = (button: HTMLElement) => button.closest('li')!;

function toggle(button: HTMLElement, open: boolean) {
  const top = button.getBoundingClientRect().top;
  for (const b of toggles) {
    const on = open && b === button;
    b.setAttribute('aria-expanded', String(on));
    storyOf(b).hidden = !on;
  }
  // Closing a story higher up would otherwise pull the page from under the visitor.
  scrollBy({ top: button.getBoundingClientRect().top - top, behavior: 'instant' });
  history.replaceState(null, '', open ? `#${partOf(button).id}` : location.pathname);
}

for (const button of toggles) {
  button.addEventListener('click', () => toggle(button, button.getAttribute('aria-expanded') === 'false'));
  storyOf(button).querySelector('[data-close]')!.addEventListener('click', () => {
    toggle(button, false);
    button.focus({ preventScroll: true });
    partOf(button).scrollIntoView({ behavior: 'instant' });
  });
}

function openFromAddress() {
  const button = toggles.find((b) => `#${partOf(b).id}` === location.hash);
  if (!button) return;
  toggle(button, true);
  partOf(button).scrollIntoView({ behavior: 'instant' });
}
addEventListener('hashchange', openFromAddress);
openFromAddress();
