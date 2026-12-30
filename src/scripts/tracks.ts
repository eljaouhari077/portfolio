// Tickets ride along the tracks in "How I work with AI" and leave a word at each stop.
const speed = 0.2; // drawing units per millisecond
const pause = 320;

interface Lane {
  track: SVGPathElement;
  ticket: SVGPathElement;
  length: number;
  stops: { at: number; wait: number; mark: Element }[];
  /** Counts up from a negative delay, so the tickets do not leave together. */
  time: number;
}

function setUp(svg: SVGSVGElement) {
  const down = svg.dataset.tracks === 'down';
  const axis = down ? 'y' : 'x';
  let lanes: Lane[] = [];
  let request = 0;
  let last = 0;

  const read = () =>
    [...svg.querySelectorAll('[data-lane]')].map((g, i): Lane => {
      const track = g.querySelector<SVGPathElement>('[data-track]')!;
      const length = track.getTotalLength();
      const along: number[] = [];
      for (let at = 0; at <= length; at += 3) along.push(track.getPointAtLength(at)[axis]);
      const stops = [...g.querySelectorAll<SVGElement>('[data-stop]')].map((mark) => {
        const place = Number(mark.dataset.stop);
        // The ticket that is sent back passes some places more than once.
        const point =
          'back' in mark.dataset
            ? along.findIndex((v, i) => v <= place && along[i - 1] > place)
            : 'last' in mark.dataset
              ? along.findLastIndex((v) => v < place)
              : along.findIndex((v) => v >= place);
        return { at: point * 3, wait: 'back' in mark.dataset ? 0 : pause, mark };
      });
      stops.sort((a, b) => a.at - b.at);
      return { track, length, stops, ticket: g.querySelector<SVGPathElement>('[data-ticket]')!, time: -[0, 700, 300, 1300][i] };
    });

  const distance = (lane: Lane) => {
    let left = Math.max(0, lane.time);
    let at = 0;
    for (const stop of lane.stops) {
      const ride = (stop.at - at) / speed;
      if (left < ride) return at + left * speed;
      at = stop.at;
      left -= ride;
      if (left < stop.wait) return at;
      left -= stop.wait;
    }
    return Math.min(lane.length, at + left * speed);
  };

  const draw = (lane: Lane) => {
    const at = distance(lane);
    const { x, y } = lane.track.getPointAtLength(at);
    lane.track.style.strokeDasharray = `${lane.length}`;
    lane.track.style.strokeDashoffset = `${lane.length - at}`;
    lane.ticket.setAttribute('transform', `translate(${x} ${y})`);
    lane.ticket.classList.toggle('riding', at < lane.length);
    for (const stop of lane.stops) stop.mark.classList.toggle('later', at < stop.at);
  };

  const place = (lane: Lane) => lane.track.getPointAtLength(distance(lane))[axis];
  const finished = (lane: Lane) => distance(lane) >= lane.length;

  function step(now: number) {
    const passed = Math.min(50, now - last);
    last = now;
    let moved = false;
    // The tall drawing does not fit on a phone: tickets wait at the bottom of the screen, and catch up if left behind above it.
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
    request = moved ? requestAnimationFrame(step) : 0;
  }
  const play = () => {
    if (request) return;
    last = performance.now();
    request = requestAnimationFrame(step);
  };
  const reset = () => {
    lanes = read();
    lanes.forEach(draw);
  };

  let near = false;
  new IntersectionObserver(
    ([entry]) => {
      near = entry.isIntersecting;
      if (!near) {
        cancelAnimationFrame(request);
        request = 0;
        return;
      }
      if (!lanes.length) reset();
      if (down || entry.intersectionRatio >= 0.5) play();
    },
    { threshold: [0, 0.5] },
  ).observe(svg);
  if (down) addEventListener('scroll', () => near && play(), { passive: true });
  else
    svg.addEventListener('pointerenter', () => {
      if (!lanes.length || !lanes.every(finished)) return;
      reset();
      play();
    });
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll<SVGSVGElement>('[data-tracks]').forEach(setUp);
