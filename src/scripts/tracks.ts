import { hold, waitTurn } from './machines';

const speed = 0.2;
const pause = 320;
const still = matchMedia('(prefers-reduced-motion: reduce)');

interface Lane {
  track: SVGPathElement;
  ticket: SVGPathElement;
  length: number;
  stops: { at: number; mark: Element }[];
  arrow?: { mark: Element; from: number; to: number };
  time: number;
}

function setUp(svg: SVGSVGElement) {
  const down = svg.dataset.tracks === 'down';
  const axis = down ? 'y' : 'x';
  let lanes: Lane[] = [];
  let request = 0;
  let last = 0;

  const landing = (track: SVGPathElement, arrow: SVGPathElement, from: number) => {
    const { e, f } = arrow.transform.baseVal.consolidate()!.matrix;
    let best = from;
    let nearest = Infinity;
    for (let at = from; at < track.getTotalLength(); at += 1) {
      const { x, y } = track.getPointAtLength(at);
      const gap = Math.hypot(x - e, y - f);
      if (gap < nearest) [best, nearest] = [at, gap];
    }
    return best;
  };

  const read = () =>
    [...svg.querySelectorAll('[data-lane]')].map((g, i): Lane => {
      const track = g.querySelector<SVGPathElement>('[data-track]')!;
      const length = track.getTotalLength();
      const along: number[] = [];
      for (let at = 0; at <= length; at += 3) along.push(track.getPointAtLength(at)[axis]);
      const stops = [...g.querySelectorAll<SVGElement>('[data-stop]')].map((mark) => {
        const place = Number(mark.dataset.stop);
        const point =
          'last' in mark.dataset ? along.findLastIndex((v) => v < place) : along.findIndex((v) => v >= place);
        return { at: point * 3, mark };
      });
      stops.sort((a, b) => a.at - b.at);
      const mark = g.querySelector<SVGPathElement>('[data-arrow]');
      const from = along.findIndex((v, n) => v < along[n - 1]) * 3;
      const arrow = mark ? { mark, from, to: landing(track, mark, from) } : undefined;
      return { track, length, stops, arrow, ticket: g.querySelector<SVGPathElement>('[data-ticket]')!, time: -[0, 700, 300, 1300][i] };
    });

  const distance = (lane: Lane) => {
    let left = Math.max(0, lane.time);
    let at = 0;
    for (const stop of lane.stops) {
      const ride = (stop.at - at) / speed;
      if (left < ride) return at + left * speed;
      at = stop.at;
      left -= ride;
      if (left < pause) return at;
      left -= pause;
    }
    return Math.min(lane.length, at + left * speed);
  };

  const draw = (lane: Lane) => {
    const at = distance(lane);
    const { x, y } = lane.track.getPointAtLength(at);
    lane.track.style.strokeDasharray = `${lane.length}`;
    lane.track.style.strokeDashoffset = `${lane.length - at}`;
    lane.ticket.setAttribute('transform', `translate(${x} ${y})`);
    const { arrow } = lane;
    lane.ticket.classList.toggle('riding', at < lane.length && !(arrow && at > arrow.from && at < arrow.to));
    if (arrow) {
      const tip = Math.min(at, arrow.to);
      const end = lane.track.getPointAtLength(tip);
      const before = lane.track.getPointAtLength(tip - 4);
      const angle = (Math.atan2(end.y - before.y, end.x - before.x) * 180) / Math.PI;
      arrow.mark.setAttribute('transform', `translate(${end.x} ${end.y}) rotate(${angle})`);
      arrow.mark.classList.toggle('later', at <= arrow.from);
    }
    for (const stop of lane.stops) stop.mark.classList.toggle('later', at < stop.at);
  };

  const place = (lane: Lane) => lane.track.getPointAtLength(distance(lane))[axis];
  const finished = (lane: Lane) => distance(lane) >= lane.length;

  function step(now: number) {
    const passed = Math.min(50, now - last);
    last = now;
    if (!waitTurn(svg)) {
      request = requestAnimationFrame(step);
      return;
    }
    let moved = false;
    const box = svg.getBoundingClientRect();
    const scale = box.height / svg.viewBox.baseVal.height;
    const bottom = down && box.bottom > innerHeight + 1 ? (innerHeight * 0.8 - box.top) / scale : Infinity;
    const top = down ? -box.top / scale : -Infinity;
    for (const lane of lanes) {
      if (finished(lane) || place(lane) > bottom) continue;
      lane.time += passed;
      while (place(lane) < top && !finished(lane)) lane.time += 50;
      draw(lane);
      moved = true;
    }
    hold(svg, moved);
    request = moved ? requestAnimationFrame(step) : 0;
  }
  const play = () => {
    if (request || still.matches) return;
    last = performance.now();
    request = requestAnimationFrame(step);
  };
  const reset = () => {
    lanes = read();
    lanes.forEach(draw);
  };

  still.addEventListener('change', () => {
    if (!still.matches) return;
    cancelAnimationFrame(request);
    request = 0;
    for (const lane of lanes) {
      lane.time = Infinity;
      draw(lane);
    }
    hold(svg, false);
  });

  let near = false;
  new IntersectionObserver(
    ([entry]) => {
      near = entry.isIntersecting;
      if (!near) {
        cancelAnimationFrame(request);
        request = 0;
        hold(svg, false);
        return;
      }
      if (still.matches) return;
      if (!lanes.length) reset();
      if (down || entry.intersectionRatio >= 0.5) play();
    },
    { threshold: [0, 0.5] },
  ).observe(svg);
  if (down) addEventListener('scroll', () => near && play(), { passive: true });
  else
    svg.addEventListener('pointerenter', () => {
      if (still.matches || !lanes.length || !lanes.every(finished)) return;
      reset();
      play();
    });
}

document.querySelectorAll<SVGSVGElement>('[data-tracks]').forEach(setUp);
