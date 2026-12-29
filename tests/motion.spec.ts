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
  expect(seen.all).toEqual(expect.arrayContaining(['publishing', 'wire', 'check']));
  expect(seen.most).toBe(1);
});

test('a machine stops when it leaves the screen', async ({ page }) => {
  await page.goto('/');
  await jump(page, await partTop(page));
  await expect.poll(() => moving(page)).toEqual(['publishing']);
  await jump(page, await page.evaluate(() => document.body.scrollHeight));
  await expect.poll(() => moving(page), { timeout: 400 }).toEqual([]);
});

test('hovering a finished machine plays it again', async ({ page }) => {
  await page.goto('/');
  await jump(page, await partTop(page));
  await expect.poll(() => moving(page)).toEqual(['publishing']);
  await expect.poll(() => moving(page)).toEqual([]);
  await firstPart(page).hover();
  await expect.poll(() => moving(page)).toEqual(['publishing']);
});

test('hovering a part does not play its drawing while that is off screen', async ({ page }) => {
  await page.setViewportSize({ width: 400, height: 800 });
  await page.goto('/');
  await jump(page, (await partTop(page)) + 260);
  await firstPart(page).getByText('I suggested the queue').hover();
  await page.waitForTimeout(200);
  expect(await moving(page)).not.toContain('publishing');
});

test('nothing moves when the visitor asks for reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('[data-place=billing]').hover();
  await page.waitForTimeout(300);
  expect(await moving(page)).toEqual([]);
});
