import { expect, test, type Page } from '@playwright/test';

const story = (page: Page) => page.locator('#app-story');
const screen = (page: Page, name: string) => story(page).getByRole('group', { name });
const stop = (page: Page, name: string) => story(page).getByRole('button', { name, exact: true });
const day = (page: Page, name: string) => story(page).getByRole('button', { name: `Move the post to ${name}` });
const open = (page: Page) => page.locator('#app .story-button');
// Longer than any step waits before the next one.
const longerThanAnyStep = 2200;

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#app');
});

test('the post goes from planning to results, one action per step, and can start again', async ({ page }) => {
  const layout = () => page.evaluate(() => [document.body.scrollHeight, scrollY]);
  await story(page).locator('.played-window').evaluate((w) => w.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const before = await layout();

  const post = (await screen(page, 'Plan').getByText('Fresh bread').boundingBox())!;
  const friday = (await day(page, 'Friday').boundingBox())!;
  await page.mouse.move(post.x + 20, post.y + 20);
  await page.mouse.down();
  await page.mouse.move(friday.x + 20, friday.y + 60, { steps: 5 });
  await page.mouse.up();

  await expect(screen(page, 'Stay in sync')).toBeVisible();
  await expect(day(page, 'Friday')).toHaveAttribute('aria-pressed', 'true');
  await day(page, 'Monday').click();
  const left = (week: string) => story(page).locator(`.app-sync ${week} .app-post`).evaluate((p) => (p as HTMLElement).offsetLeft);
  await expect.poll(() => left('.app-mirror')).toBeLessThan(20);
  expect(await left('[data-week=""]')).toBeLessThan(20);

  await expect(screen(page, 'Reply')).toBeVisible();
  await story(page).getByRole('button', { name: 'Yes, every Friday' }).click();
  await expect(screen(page, 'Measure')).toBeVisible();
  expect(await layout()).toEqual(before);

  await story(page).getByRole('button', { name: 'Start again' }).click();
  await expect(screen(page, 'Plan')).toBeVisible();
  await expect(story(page).getByRole('button', { pressed: true })).toHaveCount(0);
  await stop(page, 'Reply').click();
  await expect(story(page).getByRole('button', { pressed: true })).toHaveCount(0);
});

test('the story does not move on after the visitor picks a step', async ({ page }) => {
  await day(page, 'Monday').click();
  await stop(page, 'Reply').click();
  await story(page).getByRole('button', { name: 'Not yet, but soon' }).click();
  await stop(page, 'Reply').click();
  await page.waitForTimeout(longerThanAnyStep);
  await expect(screen(page, 'Reply')).toBeVisible();
});

test('a story closed after an action stays closed and still, then opens at the step the action led to', async ({ page }) => {
  await day(page, 'Monday').click();
  await open(page).click();
  await expect(story(page)).toBeHidden();
  await page.waitForTimeout(longerThanAnyStep);
  await expect(story(page).locator('[data-stop][aria-current]')).toHaveText('Plan');
  await open(page).click();
  await expect(screen(page, 'Stay in sync')).toBeVisible();
  await expect(day(page, 'Monday')).toHaveAttribute('aria-pressed', 'true');
});

test('the keyboard is enough, and focus follows the post to the next step', async ({ page }) => {
  await day(page, 'Monday').focus();
  await page.keyboard.press('Enter');
  await expect(screen(page, 'Stay in sync')).toBeFocused();
  await expect(story(page).locator('[aria-live]')).toHaveText('Move it. Your teammate sees it too.');
  await page.keyboard.press('Tab');
  await expect(day(page, 'Monday')).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  await expect(screen(page, 'Reply')).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(screen(page, 'Measure')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(story(page).getByRole('button', { name: 'Start again' })).toBeFocused();
});

test('the drawings wait until the post has arrived', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1500 });
  const drawing = page.locator('#app [data-machine=app]');
  await expect(drawing).not.toHaveClass(/go/);
  await day(page, 'Monday').click();
  await drawing.hover();
  // Read once: a retrying check would wait until the drawing had finished.
  expect(await drawing.getAttribute('class')).not.toMatch(/\bgo\b/);
  await expect(screen(page, 'Stay in sync')).toBeVisible();
  await expect(async () => {
    await page.mouse.move(0, 0);
    await drawing.hover();
    await expect(drawing).toHaveClass(/go/, { timeout: 200 });
  }).toPass();
});
