// The tracks run from the wagon to the rows, so they depend on the width of the picture. The copies follow them.
const yard = document.querySelector<HTMLElement>('.station-yard')!;
const train = document.querySelector<HTMLElement>('.station-train')!;
const rows = [...yard.querySelectorAll<HTMLElement>('.station-row')];
const lines = [...yard.querySelectorAll<SVGGElement>('.station-lines g')];
const copies = [...yard.querySelectorAll<HTMLElement>('.station-copy')];

new ResizeObserver(() => {
  const { clientWidth: width, clientHeight: height } = yard;
  if (!width) return;
  const size = (name: string) => parseFloat(getComputedStyle(yard).getPropertyValue(name));
  const rail = height - size('--rail');
  const wagon = train.offsetLeft + train.offsetWidth / 2;
  const from = train.offsetLeft + train.offsetWidth * 0.75;
  for (const [i, row] of rows.entries()) {
    const to = row.offsetLeft;
    const y = row.offsetTop + row.offsetHeight;
    const bend = (to - from) * 0.55;
    const split = `H${from}C${from + bend} ${rail} ${to - bend} ${y} ${to} ${y}`;
    for (const path of lines[i].children) path.setAttribute('d', `M-10 ${rail}${split}H${width + 10}`);
    copies[i].style.offsetPath = `path('M${wagon} ${rail}${split}H${width - size('--stop')}')`;
  }
}).observe(yard);
