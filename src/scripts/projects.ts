const list = document.querySelector<HTMLElement>('#project-list')!;
const tabs = [...list.querySelectorAll<HTMLElement>('[role=tab]')];

function select(tab: HTMLElement) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')!)!.hidden = !on;
  }
  if (document.getElementById(location.hash.slice(1))?.closest('[role=tabpanel][hidden]')) history.replaceState(null, '', location.pathname + location.search);
  if (list.getBoundingClientRect().top < 0) list.scrollIntoView({ behavior: 'instant' });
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
