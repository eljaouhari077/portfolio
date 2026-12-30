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

test('paused tickets stay put after scrolling away, then go on and can play again', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  await show(page);
  const button = page.getByRole('button', { name: / moving tickets$/ });
  const places = () => tracks(page).locator('[data-ticket]').evaluateAll((all) => all.map((ticket) => ticket.getAttribute('transform')));
  await expect.poll(async () => (await places())[0]).not.toBeNull();
  await expect(tracks(page).getByText('fails').first()).toBeVisible();
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(button).toHaveAccessibleName('Play moving tickets');
  const frozen = await places();
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(tracks(page)).not.toBeInViewport();
  await show(page);
  await tracks(page).hover();
  await page.waitForTimeout(500);
  expect(await places()).toEqual(frozen);
  await expect(button).toBeFocused();
  await page.keyboard.press('Enter');
  await expect.poll(async () => (await places())[0]).not.toBe(frozen[0]);
  const along = (place: string | null) => Number(place!.match(/[\d.]+/)![0]);
  expect(along((await places())[0])).toBeGreaterThan(along(frozen[0]));
  await expect(button).toHaveAccessibleName('Play again moving tickets', { timeout: 15_000 });
  await expect(shipped(page)).toHaveCount(4);
  await page.keyboard.press('Enter');
  await expect(shipped(page)).toHaveCount(0);
  await expect(button).toHaveAccessibleName('Pause moving tickets');
});

test('pausing the tickets lets the drawings below them play', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1600 });
  await page.goto('/');
  await show(page);
  const start = await tickets(page);
  await expect.poll(async () => (await tickets(page))[0]).not.toBe(start[0]);
  await expect(page.locator('#working-with-ai .go')).toHaveCount(0);
  await page.getByRole('button', { name: 'Pause moving tickets' }).click();
  await expect(page.locator('#working-with-ai .go')).toHaveCount(1);
});
