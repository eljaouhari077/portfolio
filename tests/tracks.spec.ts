import { expect, test, type Page } from '@playwright/test';

const tracks = (page: Page) => page.locator('[data-tracks]').filter({ visible: true });
const shipped = (page: Page) => tracks(page).getByText('shipped').filter({ visible: true });
const show = (page: Page) => tracks(page).evaluate((svg) => scrollTo({ top: svg.getBoundingClientRect().top + scrollY - 100, behavior: 'instant' }));
const tickets = (page: Page) =>
  tracks(page).locator('[data-ticket]').evaluateAll((all) => all.map((ticket) => ticket.getBoundingClientRect().top));

test('on a phone, tickets move without scrolling and wait on the screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await show(page);
  const start = await tickets(page);
  await expect.poll(async () => (await tickets(page))[0] - start[0]).toBeGreaterThan(200);
  await page.waitForTimeout(3500);
  expect(Math.max(...(await tickets(page)))).toBeLessThan(844);
  await expect(shipped(page)).toHaveCount(0);
  await tracks(page).evaluate((svg) => svg.scrollIntoView({ block: 'end', behavior: 'instant' }));
  await expect(shipped(page)).toHaveCount(2, { timeout: 12_000 });
});

test('on a computer, every ticket ends up shipped', async ({ page }) => {
  await page.goto('/');
  await show(page);
  await expect(shipped(page)).toHaveCount(0);
  await expect(shipped(page)).toHaveCount(4, { timeout: 15_000 });
});

test('with reduced motion, the finished drawing is there at once', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await show(page);
  await expect(shipped(page)).toHaveCount(4);
});

test('on the way back, an arrow takes the place of the ticket and stays on "passes"', async ({ page }) => {
  await page.goto('/');
  await show(page);
  const arrow = tracks(page).locator('[data-arrow]');
  const ticket = tracks(page).locator('[data-lane]').nth(1).locator('[data-ticket]');
  const left = () => arrow.evaluate((mark) => mark.getBoundingClientRect().left);
  await expect(arrow).toBeHidden();
  await expect(arrow).toBeVisible({ timeout: 10_000 });
  await expect(ticket).toBeHidden();
  const start = await left();
  await expect(ticket).toBeVisible();
  const end = await left();
  expect(end).toBeLessThan(start - 100);
  await expect(shipped(page)).toHaveCount(4, { timeout: 15_000 });
  expect(await left()).toBeCloseTo(end, 0);
});

test('turning on reduced motion finishes the drawing at once', async ({ page }) => {
  await page.goto('/');
  await show(page);
  await expect(shipped(page)).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(shipped(page)).toHaveCount(4, { timeout: 1000 });
});
