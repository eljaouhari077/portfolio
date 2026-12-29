import { expect, test, type Page } from '@playwright/test';

// Names of the machines that are animating right now.
const moving = (page: Page) =>
  page.evaluate(() => [
    ...new Set(
      document
        .getAnimations()
        .filter((a) => a instanceof CSSAnimation)
        .map((a) => (a.effect as KeyframeEffect).target!.closest<HTMLElement>('[data-machine]')!.dataset.machine),
    ),
  ]);

test('machines play when scrolled to, one at a time', async ({ page }) => {
  await page.goto('/');
  const seen = await page.evaluate(async () => {
    const order: string[] = [];
    let most = 0;
    while (scrollY + innerHeight < document.body.scrollHeight - 2) {
      scrollBy({ top: 12, behavior: 'instant' });
      await new Promise(requestAnimationFrame);
      const now = new Set(
        document
          .getAnimations()
          .filter((a) => a instanceof CSSAnimation)
          .map((a) => (a.effect as KeyframeEffect).target!.closest<HTMLElement>('[data-machine]')!),
      );
      most = Math.max(most, now.size);
      for (const m of now) if (order.at(-1) !== m.dataset.machine) order.push(m.dataset.machine!);
    }
    return { order, most };
  });
  expect(seen.order).toContain('publishing');
  expect(seen.order).toContain('check');
  expect(seen.most).toBe(1);
});

test('a machine stops when it leaves the screen', async ({ page }) => {
  await page.goto('/');
  await page.locator('#projects').scrollIntoViewIfNeeded();
  await page.evaluate(() => document.querySelector('#projects')!.scrollIntoView({ behavior: 'instant' }));
  await expect.poll(() => moving(page)).toEqual(['publishing']);
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await expect.poll(() => moving(page), { timeout: 400 }).toEqual([]);
});

test('hovering a finished machine plays it again', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-place=billing]').hover();
  await expect.poll(() => moving(page)).toEqual(['billing']);
});

test('nothing moves when the visitor asks for reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('[data-place=billing]').hover();
  await page.waitForTimeout(300);
  expect(await moving(page)).toEqual([]);
});
