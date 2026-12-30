// The line between two parts reaches both drawings. Something from the drawing above
// travels along it, by itself, each time the line comes into view.

// Where a line meets each drawing at half its width, as shares of its height.
// Measured, because most drawings have slanted edges.
const joints: Record<string, { top: number; bottom: number }> = {
  app: { top: 0.206, bottom: 0.913 },
  billing: { top: 0.046, bottom: 0.921 },
  publishing: { top: 0.439, bottom: 0.958 },
  ai: { top: 0.336, bottom: 0.907 },
  integrations: { top: 0.005, bottom: 0.978 },
  access: { top: 0.018, bottom: 0.982 },
  production: { top: 0.228, bottom: 0.527 },
  seera: { top: 0.02, bottom: 0.971 },
};
const joint = (target: HTMLElement) => joints[target.dataset.machine ?? ''] ?? { top: 0, bottom: 1 };

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wide = matchMedia('(min-width: 48rem)');

const curves = [...document.querySelectorAll<HTMLElement>('.curve')].map((curve) => {
  const part = curve.closest('li');
  // The last line of a project leads to the demo, which follows the list.
  const before = (part ? part.previousElementSibling : curve.previousElementSibling?.lastElementChild) as HTMLElement;
  const after = (part ?? curve.nextElementSibling) as HTMLElement;
  const svg = curve.querySelector('svg')!;
  svg.removeAttribute('viewBox');
  return {
    curve,
    before,
    after,
    above: before.querySelector<HTMLElement>('.drawing')!,
    below: after.querySelector<HTMLElement>('.drawing, .resume')!,
    line: svg.querySelector<SVGPathElement>('[data-line]')!,
    thing: svg.querySelector<SVGGElement>('[data-thing]')!,
    shape: '',
    length: 0,
    started: 0,
    left: true,
  };
});
type Curve = (typeof curves)[number];

function shapeLine(c: Curve, box: DOMRect) {
  const above = c.above.getBoundingClientRect();
  const below = c.below.getBoundingClientRect();
  const x0 = above.left + above.width / 2 - box.left;
  // On phones, and while a story is open, text sits between the drawing above and the line.
  const row = c.above.parentElement!.getBoundingClientRect();
  const free = wide.matches && Math.abs(row.bottom - c.before.getBoundingClientRect().bottom) < 2;
  const y0 = free ? above.top + above.height * joint(c.above).bottom - box.top : 0;
  // On phones the demo starts with its text.
  const blocked = !wide.matches && c.below.matches('.resume');
  const x1 = blocked ? box.width * 0.75 : below.left + below.width / 2 - box.left;
  const y1 = blocked ? box.height : below.top + below.height * joint(c.below).top - box.top;
  const [start, end] = [y0 + 10, y1 - 22];
  const drop = end - start;
  const shape = `M${x0} ${y0}V${start}C${x0} ${start + drop * 0.6} ${x1} ${start + drop * 0.4} ${x1} ${end}V${y1}`;
  if (shape === c.shape) return;
  c.shape = shape;
  c.line.setAttribute('d', shape);
  c.length = c.line.getTotalLength();
}

const travel = 1700;
const ease = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;

function move(c: Curve, now: number) {
  const t = Math.min(1, Math.max(0, (now - c.started) / travel));
  const at = c.length * ease(t);
  const { x, y } = c.line.getPointAtLength(at);
  // It grows out of one drawing and shrinks into the next.
  const size = Math.min(1, at / 26, (c.length - at) / 26) * (wide.matches ? 1.15 : 0.85);
  const roll = 'rolls' in c.thing.dataset ? ((x - c.line.getPointAtLength(0).x) / 18) * (180 / Math.PI) : 0;
  c.thing.style.display = size > 0 ? '' : 'none';
  c.thing.setAttribute('transform', `translate(${x} ${y}) scale(${size}) rotate(${roll})`);
  if (t < 1) requestAnimationFrame((next) => move(c, next));
  else c.started = 0;
}

// Also when a story opens, a project is picked or the window changes size.
const sizes = new ResizeObserver(() => {
  for (const c of curves) {
    const box = c.curve.getBoundingClientRect();
    if (box.height) shapeLine(c, box);
  }
});
// The project buttons cover the top 80px while scrolling.
const views = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      const c = curves.find(({ curve }) => curve === target)!;
      if (!isIntersecting) c.left = true;
      else if (intersectionRatio > 0.95 && c.left && !c.started) {
        c.left = false;
        c.started = performance.now();
        requestAnimationFrame((now) => move(c, now));
      }
    }
  },
  { threshold: [0, 0.96, 1], rootMargin: '-80px 0px -20%' },
);
for (const { curve, before, after } of curves) {
  for (const element of [curve, before, after]) sizes.observe(element);
  if (!still) views.observe(curve);
}

export {};
