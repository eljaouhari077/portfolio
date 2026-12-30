const menu = document.querySelector<HTMLElement>('#menu')!;
const close = () => {
  if (menu.matches(':popover-open')) menu.hidePopover();
};

for (const link of menu.querySelectorAll('nav a')) link.addEventListener('click', close);
menu.addEventListener('focusout', ({ relatedTarget }) => {
  if (relatedTarget instanceof Element && !menu.contains(relatedTarget)) close();
});
matchMedia('(min-width: 40rem)').addEventListener('change', close);

export {};
