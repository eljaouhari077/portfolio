// The page follows the system until the visitor picks a theme. The first choice is made in Page.astro.
const root = document.documentElement;
const button = document.querySelector<HTMLElement>('.theme-button')!;
const system = matchMedia('(prefers-color-scheme: dark)');

function show(theme: string) {
  root.dataset.theme = theme;
  button.setAttribute('aria-label', (theme === 'dark' ? button.dataset.toLight : button.dataset.toDark)!);
}
show(root.dataset.theme!);

button.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  show(theme);
  // Some browsers block storage. The button still works, but the choice is not kept.
  try {
    localStorage.setItem('theme', theme);
  } catch {}
});

system.addEventListener('change', () => {
  let picked: string | null = null;
  try {
    picked = localStorage.getItem('theme');
  } catch {}
  if (!picked) show(system.matches ? 'dark' : 'light');
});

export {};
