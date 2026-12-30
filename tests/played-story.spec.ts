import { expect, test, type Page } from '@playwright/test';

const first = { app: 'Plan', publishing: 'Prepare', ai: 'Idea' };
const story = (page: Page, id: string) => page.locator(`#${id}-story`);
const stop = (page: Page, id: string, name: string) => story(page, id).getByRole('button', { name, exact: true });
const step = (page: Page, id: string) => story(page, id).locator('[aria-current=step]');
const open = (page: Page, id: string) => page.locator(`#${id} .story-button`);
const watch = (page: Page, id: string) =>
  story(page, id).locator('.played-window').evaluate((w) => w.scrollIntoView({ block: 'center', behavior: 'instant' }));
/** Everything that tells how far a story is: its step, and the time of each animation in it. */
const progress = (page: Page, id: string) =>
  story(page, id).locator('.played').evaluate((p) => [
    (p as HTMLElement).dataset.step,
    ...p.getAnimations({ subtree: true }).map((a) => Math.round(Number(a.currentTime))),
  ]);
const expectStill = async (page: Page, id: string) => {
  const before = await progress(page, id);
  await page.waitForTimeout(400);
  expect(await progress(page, id)).toEqual(before);
};
// Clicking for real would scroll the page to the button.
const press = (page: Page, id: string) => open(page, id).evaluate((b: HTMLElement) => b.click());

for (const [id, title] of Object.entries(first)) {
  test(`the ${id} story plays by itself, stops at the end and plays again`, async ({ page }) => {
    test.setTimeout(45_000);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/#${id}`);
    await watch(page, id);
    const layout = () => page.evaluate(() => [document.body.scrollHeight, scrollY, document.activeElement!.tagName]);
    const before = await layout();
    const captions = await story(page, id).locator('[data-caption]').allTextContents();
    expect(captions).toHaveLength(id === 'ai' ? 3 : 4);
    for (const caption of captions) {
      await expect(story(page, id).locator('[aria-live]')).toHaveText(caption, { timeout: 7000 });
      expect(await layout()).toEqual(before);
    }
    const again = stop(page, id, 'Play again');
    await expect(again).toBeVisible({ timeout: 7000 });
    await expectStill(page, id);
    await again.click();
    await expect(step(page, id)).toHaveText(title);
    await expect(stop(page, id, 'Pause')).toBeFocused();
  });
}

test('pausing holds everything in the picture, also when the visitor has scrolled away and back', async ({ page }) => {
  await page.goto('/#publishing');
  await watch(page, 'publishing');
  await stop(page, 'publishing', 'Pause').click();
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(100);
  await watch(page, 'publishing');
  await expectStill(page, 'publishing');
  const before = await progress(page, 'publishing');
  await stop(page, 'publishing', 'Play').click();
  await expect.poll(() => progress(page, 'publishing')).not.toEqual(before);
});

test('a story paused at the very end of a step still goes on to the next', async ({ page }) => {
  await page.goto('/#app');
  await watch(page, 'app');
  await stop(page, 'app', 'Pause').click();
  await story(page, 'app').locator('[data-line]').first().evaluate((i) => {
    const [line] = i.getAnimations();
    line.currentTime = line.effect!.getComputedTiming().endTime!;
  });
  await stop(page, 'app', 'Play').click();
  await expect(step(page, 'app')).toHaveText('Stay in sync', { timeout: 1000 });
});

test('a step the visitor picks plays from its start, then the story goes on', async ({ page }) => {
  await page.goto('/#app');
  await watch(page, 'app');
  await stop(page, 'app', 'Pause').click();
  await stop(page, 'app', 'Reply').click();
  await expect(step(page, 'app')).toHaveText('Reply');
  await page.waitForTimeout(1500);
  await stop(page, 'app', 'Reply').click();
  expect(Math.max(...(await progress(page, 'app')).slice(1).map(Number))).toBeLessThan(1000);
  await expect(step(page, 'app')).toHaveText('Measure', { timeout: 7000 });
});

test('a story waits while it is off screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 500 });
  await page.goto('/');
  await press(page, 'publishing');
  await expect(story(page, 'publishing')).toBeVisible();
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(200);
  await expectStill(page, 'publishing');
  const before = await progress(page, 'publishing');
  await watch(page, 'publishing');
  await expect.poll(() => progress(page, 'publishing')).not.toEqual(before);
});

test('a closed story stops, and starts from the beginning when opened again', async ({ page }) => {
  await page.goto('/#publishing');
  await watch(page, 'publishing');
  await stop(page, 'publishing', 'Recover').click();
  await press(page, 'publishing');
  await expect(story(page, 'publishing')).toBeHidden();
  expect(await progress(page, 'publishing')).toEqual(['3']);
  await press(page, 'publishing');
  await expect(step(page, 'publishing')).toHaveText('Prepare');
});

test('with reduced motion nothing plays, and each step shows its finished picture', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#publishing');
  await watch(page, 'publishing');
  expect(await progress(page, 'publishing')).toEqual(['0']);
  await expect(story(page, 'publishing').getByRole('button', { name: /^(Play|Pause)/ })).toHaveCount(0);
  const threads = story(page, 'publishing').locator('.station-row.station-held');
  await stop(page, 'publishing', 'Publish').click();
  await expect(threads.getByText('Waiting')).toBeVisible();
  await stop(page, 'publishing', 'Recover').click();
  await expect(threads.getByText('Sent')).toBeVisible();
  await expect(threads.getByText('Waiting')).toBeHidden();
  expect(await progress(page, 'publishing')).toEqual(['3']);
});

test('the drawings on the page wait while a story plays', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1500 });
  await page.goto('/#app');
  const drawing = page.locator('#app [data-machine=app]');
  await drawing.hover();
  // Read once: a retrying check would wait until the drawing had finished.
  expect(await drawing.getAttribute('class')).not.toMatch(/\bgo\b/);
  await stop(page, 'app', 'Pause').click();
  await expect(async () => {
    await page.mouse.move(0, 0);
    await drawing.hover();
    await expect(drawing).toHaveClass(/go/, { timeout: 200 });
  }).toPass();
});
