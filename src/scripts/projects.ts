const section = document.querySelector<HTMLElement>('#projects')!;
const tabs = [...section.querySelectorAll<HTMLElement>('[role=tab]')];

function select(tab: HTMLElement) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')!)!.hidden = !on;
  }
  // Deep inside one project, the other would otherwise open halfway down.
  if (section.getBoundingClientRect().top < 0) section.scrollIntoView({ behavior: 'instant' });
}

for (const [i, tab] of tabs.entries()) {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    next.focus({ preventScroll: true });
    select(next);
  });
}
