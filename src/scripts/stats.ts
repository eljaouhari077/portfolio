import { cv, email, github, linkedin, umami as website } from '../site';

type Data = Record<string, string>;
declare global {
  interface Window {
    umami?: { track: (name: string, data?: Data) => void };
  }
}

const SEEN_AFTER = 1000;
const waiting: [string, Data?][] = [];
const sent = new Set<string>();

function track(name: string, data?: Data) {
  const key = JSON.stringify([name, data]);
  if (sent.has(key)) return;
  sent.add(key);
  if (window.umami) window.umami.track(name, data);
  else waiting.push([name, data]);
}

const links = new Map([
  [`mailto:${email}`, 'Email'],
  [cv, 'CV'],
  [linkedin, 'LinkedIn'],
  [github, 'GitHub'],
]);

function start() {
  const script = document.createElement('script');
  script.src = 'https://cloud.umami.is/script.js';
  script.dataset.websiteId = website;
  script.dataset.excludeHash = 'true';
  script.onload = () => {
    for (const [name, data] of waiting.splice(0)) window.umami?.track(name, data);
  };
  document.head.append(script);

  document.addEventListener('click', ({ target }) => {
    if (!(target instanceof Element)) return;
    const link = links.get(target.closest('a')?.getAttribute('href') ?? '');
    if (link) track(`${link} clicked`, { place: target.closest('#contact') ? 'contact' : 'top' });
    const tool = target.closest('[data-tool]');
    if (tool) track('Tool picked', { tool: tool.textContent.trim() });
    if (target.closest('.resume-demo button')) track('Seera demo used');
  });

  const story = (event: Event) => ({ story: (event.target as Element).closest('.story')!.id.replace('-story', '') });
  document.addEventListener('story-open', (event) => track('Story opened', story(event)), true);
  document.addEventListener('story-end', (event) => track('Story watched to the end', story(event)), true);

  const timers = new Map<Element, number>();
  const watcher = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        clearTimeout(timers.get(target));
        if (isIntersecting) timers.set(target, window.setTimeout(() => track('Section seen', { section: target.id }), SEEN_AFTER));
      }
    },
    { rootMargin: '-50% 0px' },
  );
  for (const link of document.querySelectorAll('nav a[href^="#"]')) watcher.observe(document.querySelector(link.getAttribute('href')!)!);
}

if (location.hostname === 'eljaouhari.dev') start();
