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
        .filter((a) => a instanceof CSSAnimation)
        .map((a) => (a.effect as KeyframeEffect).target!.closest<HTMLElement>('[data-machine]')!);
      return [...new Set(machines)].map((m) => m.dataset.machine!);
    };
  });
});

const moving = (page: Page) => page.evaluate(() => window.movingMachines());
const jump = (page: Page, top: number) => page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), top);
const firstPart = (page: Page) => page.getByRole('tabpanel').getByRole('listitem').first();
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
  await expect.poll(() => moving(page), { timeout: 400 }).toEqual([]);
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
  await jump(page, (await partTop(page)) + 230);
  await firstPart(page).getByText('Built core parts').hover();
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

test('what a part passes on follows the scroll, down and back up', async ({ page }) => {
  await page.goto('/');
  const curve = page.locator('.curve').filter({ visible: true }).first();
  const top = await curve.evaluate((line) => line.getBoundingClientRect().top + scrollY);
  const progress = async (onScreen: number) => {
    await jump(page, top - onScreen);
    await page.waitForTimeout(100);
    return curve.evaluate((line) => {
      const box = line.getBoundingClientRect();
      const thing = line.querySelector('[data-thing]')!.getBoundingClientRect();
      return (thing.top + thing.height / 2 - box.top) / box.height;
    });
  };
  const height = page.viewportSize()!.height;
  const early = await progress(height * 0.75);
  const late = await progress(height * 0.5);
  expect(early).toBeGreaterThan(0);
  expect(late).toBeGreaterThan(early + 0.2);
  expect(late).toBeLessThan(1);
  expect(await progress(height * 0.75)).toBeCloseTo(early, 1);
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
        // Up to two pixels lower, for rounding.
        return [0, 2].some((lower) => shape.isPointInStroke(new DOMPoint(x, y + lower / shape.getScreenCTM()!.d)));
      });
    });
    expect(touches).toBe(true);
  }
});
