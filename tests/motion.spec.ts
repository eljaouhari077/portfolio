import { expect, test, type Page } from '@playwright/test';

declare global {
  interface Window {
    movingMachines(): string[];
  }
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.movingMachines = () => {
      const machines = document
        .getAnimations()
        .filter((a) => a instanceof CSSAnimation && a.playState !== 'paused')
        .map((a) => (a.effect as KeyframeEffect).target!.closest<HTMLElement>('[data-machine]')!);
      return [...new Set(machines)].map((m) => m.dataset.machine!);
    };
  });
});

const moving = (page: Page) => page.evaluate(() => window.movingMachines());
const jump = (page: Page, top: number) => page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), top);
const firstPart = (page: Page) => page.locator('#panel-hypefury > ol > li').first();
const partTop = (page: Page) => firstPart(page).evaluate((part) => part.getBoundingClientRect().top + scrollY - 120);

test('machines play when scrolled to, one at a time', async ({ page }) => {
  await page.goto('/');
  const seen = await page.evaluate(async () => {
    const all = new Set<string>();
    let most = 0;
    while (scrollY + innerHeight < document.body.scrollHeight - 2) {
      scrollBy({ top: 12, behavior: 'instant' });
      await new Promise(requestAnimationFrame);
      const now = window.movingMachines();
      most = Math.max(most, now.length);
      for (const name of now) all.add(name);
    }
    return { all: [...all], most };
  });
  expect(seen.all).toEqual(expect.arrayContaining(['app', 'publishing', 'production']));
  expect(seen.most).toBe(1);
});

test('a machine stops when it leaves the screen', async ({ page }) => {
  await page.goto('/');
  await jump(page, await partTop(page));
  await expect.poll(() => moving(page)).toEqual(['app']);
  await jump(page, await page.evaluate(() => document.body.scrollHeight));
  await expect.poll(() => moving(page), { timeout: 400 }).not.toContain('app');
});

test('hovering a finished machine plays it again', async ({ page }) => {
  await page.goto('/');
  await jump(page, await partTop(page));
  await expect.poll(() => moving(page)).toEqual(['app']);
  await expect.poll(() => moving(page)).toEqual([]);
  await firstPart(page).hover();
  await expect.poll(() => moving(page)).toEqual(['app']);
});

test('hovering a part does not play its drawing while that is off screen', async ({ page }) => {
  await page.setViewportSize({ width: 400, height: 800 });
  await page.goto('/');
  await jump(page, await firstPart(page).locator('.drawing').first().evaluate((drawing) => drawing.getBoundingClientRect().bottom + scrollY - 60));
  await firstPart(page).getByText('planned posts and answered messages').hover();
  await page.waitForTimeout(200);
  expect(await moving(page)).not.toContain('app');
});

test('nothing moves when the visitor asks for reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('[data-place=billing]').hover();
  await page.waitForTimeout(300);
  expect(await moving(page)).toEqual([]);
});

test('what a part passes on travels by itself when its line comes into view, and again on return', async ({ page }) => {
  await page.goto('/');
  const curve = page.locator('.curve').filter({ visible: true }).first();
  const thing = curve.locator('[data-thing]');
  const top = await curve.evaluate((line) => line.getBoundingClientRect().top + scrollY);
  const height = page.viewportSize()!.height;
  await expect(thing).toBeHidden();
  for (let visit = 0; visit < 2; visit += 1) {
    await jump(page, top - height * 0.5);
    await expect(thing).toBeVisible();
    const early = (await thing.boundingBox())!.x;
    await page.waitForTimeout(500);
    expect((await thing.boundingBox())!.x).toBeGreaterThan(early + 20);
    await expect(thing).toBeHidden();
    await jump(page, top + height);
    await page.waitForTimeout(100);
  }
});

test('the lines between parts reach the next drawing', async ({ page }) => {
  await page.goto('/');
  for (const curve of await page.locator('li .curve').filter({ visible: true }).all()) {
    await curve.scrollIntoViewIfNeeded();
    await page.waitForTimeout(100);
    const touches = await curve.evaluate((element) => {
      const line = element.querySelector<SVGPathElement>('[data-line]')!;
      const end = line.getPointAtLength(line.getTotalLength()).matrixTransform(line.getScreenCTM()!);
      const shapes = [...element.closest('li')!.querySelectorAll<SVGGeometryElement>('.drawing path, .drawing rect, .drawing circle')];
      return shapes.some((shape) => {
        const { x, y } = end.matrixTransform(shape.getScreenCTM()!.inverse());
        return [0, 2].some((lower) => shape.isPointInStroke(new DOMPoint(x, y + lower / shape.getScreenCTM()!.d)));
      });
    });
    expect(touches).toBe(true);
  }
});

test('the floors of the house are repaired one at a time, and never while the tickets above them move', async ({ page }) => {
  test.setTimeout(45_000);
  await page.setViewportSize({ width: 1280, height: 1800 });
  await page.goto('/');
  const tracks = page.locator('[data-tracks]').filter({ visible: true });
  await jump(page, await tracks.evaluate((svg) => svg.getBoundingClientRect().top + scrollY - 100));
  await expect(tracks.locator('.riding').first()).toBeVisible();
  const seen = await page.evaluate(async () => {
    const svg = [...document.querySelectorAll('[data-tracks]')].find((s) => s.getBoundingClientRect().height)!;
    const order: string[] = [];
    let together = 0;
    const places = () => [...svg.querySelectorAll('.riding')].map((ticket) => ticket.getAttribute('transform')).join();
    let before = places();
    while (document.querySelector('.house .waits, .house .go')) {
      const now = window.movingMachines();
      const after = places();
      if (now.length + (after === before ? 0 : 1) > 1) together += 1;
      before = after;
      for (const name of now) if (!order.includes(name)) order.push(name);
      await new Promise(requestAnimationFrame);
    }
    return { order, together };
  });
  expect(seen).toEqual({ order: ['beam', 'windows', 'mouse'], together: 0 });
});
