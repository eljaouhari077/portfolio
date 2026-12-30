// The sheet on each line between two parts follows the scroll, down and back up.
const curves = [...document.querySelectorAll<HTMLElement>('.curve')].map((curve) => ({
  curve,
  sheet: curve.querySelector<HTMLElement>('.sheet')!,
  from: Number(curve.dataset.from),
  to: Number(curve.dataset.to),
}));
let request = 0;

function follow() {
  request = 0;
  for (const { curve, sheet, from, to } of curves) {
    const { top, height } = curve.getBoundingClientRect();
    if (!height || top > innerHeight || top + height < 0) continue;
    // It leaves when the line is well on screen and arrives before the line reaches the top.
    const t = Math.min(1, Math.max(0, (innerHeight * 0.85 - top) / (innerHeight * 0.6)));
    const u = 1 - t;
    // The same curve as the path in Curve.astro.
    const x = from + (to - from) * (3 * u * t * t + t ** 3);
    const y = 180 * u * u * t + 120 * u * t * t + 100 * t ** 3;
    sheet.style.transform = `translate(${x}cqw, ${y}cqh)`;
    sheet.style.opacity = String(Math.min(1, t * 10, u * 10));
  }
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const ask = () => (request ||= requestAnimationFrame(follow));
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  ask();
}
