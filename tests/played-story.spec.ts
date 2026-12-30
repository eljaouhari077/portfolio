import { expect, test, type Page } from '@playwright/test';

const first = { app: 'Plan', publishing: 'Prepare', ai: 'Idea' };
const story = (page: Page, id: string) => page.locator(`#${id}-story`);
const stop = (page: Page, id: string, name: string) => story(page, id).getByRole('button', { name, exact: true });
const step = (page: Page, id: string) => story(page, id).locator('[aria-current=step]');
const open = (page: Page, id: string) => page.locator(`#${id} .story-button`);
const watch = (page: Page, id: string) =>
  story(page, id).locator('.played-window').evaluate((w) => w.scrollIntoView({ block: 'center', behavior: 'instant' }));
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
const press = (page: Page, id: string) => open(page, id).evaluate((b: HTMLElement) => b.click());

for (const [id, title] of Object.entries(first)) {
  test(`the ${id} story plays by itself, stops at the end and plays again`, async ({ page }) => {
    test.setTimeout(45_000);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/#${id}`);
    await watch(page, id);
    const layout = () => page.evaluate(() => [document.body.scrollHeight, scrollY, document.activeElement!.tagName]);
    const before = await layout();
    const example = { '{count}': 'six networks', '{time}': '15:00', '{network}': 'Threads' };
    const captions = (await story(page, id).locator('[data-caption]').allTextContents()).map((caption) =>
      Object.entries(example).reduce((text, [gap, word]) => text.replace(gap, word), caption),
    );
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

test('with reduced motion nothing plays, and the visitor can still change each step', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#publishing');
  await watch(page, 'publishing');
  expect(await progress(page, 'publishing')).toEqual(['0']);
  await expect(story(page, 'publishing').getByRole('button', { name: /^(Play|Pause)/ })).toHaveCount(0);
  const networks = story(page, 'publishing').locator('[data-pick]');
  for (const network of await networks.all()) await network.click();
  await expect(networks.and(page.locator('[aria-pressed=true]'))).toHaveText(['TikTok']);
  const held = story(page, 'publishing').locator('.station-row.station-held');
  await stop(page, 'publishing', 'Publish').click();
  await expect(held.getByText('Waiting')).toBeVisible();
  await stop(page, 'publishing', 'Recover').click();
  await expect(held.getByText('Waiting')).toBeVisible();
  await story(page, 'publishing').locator('.station-raise:visible').click();
  await expect(held).toContainText('TikTok');
  await expect(held.getByText('Sent')).toBeVisible();
  await expect(held.getByText('Waiting')).toBeHidden();
  expect(await progress(page, 'publishing')).toEqual(['3']);
});

test('the drawings on the page wait while a story plays', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1500 });
  await page.goto('/#app');
  const drawing = page.locator('#app [data-machine=app]');
  await drawing.hover();
  expect(await drawing.getAttribute('class')).not.toMatch(/\bgo\b/);
  await stop(page, 'app', 'Pause').click();
  await expect(async () => {
    await page.mouse.move(0, 0);
    await drawing.hover();
    await expect(drawing).toHaveClass(/go/, { timeout: 200 });
  }).toPass();
});

test('the story waits while the post is held, then goes on from the day it was dropped on', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#app');
  await watch(page, 'app');
  const day = (name: string) => story(page, 'app').getByRole('button', { name: `Move the post to ${name}` });
  const post = (await story(page, 'app').locator('.app-plan [data-travels]').boundingBox())!;
  const friday = (await day('Friday').boundingBox())!;
  await page.mouse.move(post.x + 20, post.y + 20);
  await page.mouse.down();
  await page.mouse.move(friday.x + 20, friday.y + 60, { steps: 4 });
  await page.waitForTimeout(3000);
  await expect(step(page, 'app')).toHaveText('Plan');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await page.mouse.up();
  await expect(day('Friday')).toHaveAttribute('aria-pressed', 'true');
  await expect(step(page, 'app')).toHaveText('Stay in sync', { timeout: 3000 });

  await day('Monday').click();
  await expect(async () => {
    const teammate = (await story(page, 'app').locator('.app-teammate .app-post').boundingBox())!;
    const monday = (await day('Monday').boundingBox())!;
    expect(Math.abs(teammate.x - monday.x)).toBeLessThan(10);
  }).toPass({ timeout: 2000 });
});

test('the networks and the time the visitor picks are used in the next steps', async ({ page }) => {
  await page.goto('/#publishing');
  await watch(page, 'publishing');
  const says = story(page, 'publishing').locator('[aria-live]');
  await page.waitForTimeout(1900);
  await stop(page, 'publishing', 'Pause').click();
  await stop(page, 'publishing', 'Threads').click();
  await expect(says).toHaveText('One post, five networks.');
  await stop(page, 'publishing', 'Play').click();
  await expect(step(page, 'publishing')).toHaveText('Schedule', { timeout: 4000 });

  await story(page, 'publishing').locator('.station-clock').click({ position: { x: 125, y: 225 } });
  await expect(says).toContainText("It's 18:00.", { timeout: 4000 });

  await stop(page, 'publishing', 'Recover').click();
  await expect(says).toContainText('Instagram is down.');
  const held = story(page, 'publishing').locator('.station-row.station-held');
  await story(page, 'publishing').locator('.station-raise:visible').click();
  await expect(held.getByText('Sent')).toHaveCSS('opacity', '0');
  await watch(page, 'publishing');
  await expect(held.getByText('Sent')).toHaveCSS('opacity', '1', { timeout: 2500 });
});

test('the keyboard can take over: the story waits for it and keeps its place', async ({ page }) => {
  await page.goto('/#publishing');
  await watch(page, 'publishing');
  await stop(page, 'publishing', 'Schedule').press('Enter');
  await stop(page, 'publishing', 'Recover').focus();
  await page.keyboard.press('Tab');
  const time = story(page, 'publishing').getByRole('slider');
  await expect(time).toBeFocused();
  await page.waitForTimeout(3200);
  await expect(step(page, 'publishing')).toHaveText('Schedule');
  await page.keyboard.press('ArrowRight');
  await expect(time).toHaveAttribute('aria-valuetext', '15:15');
  await expect(story(page, 'publishing').locator('[aria-live]')).toContainText("It's 15:15.", { timeout: 4000 });
  await expect(story(page, 'publishing').getByRole('group', { name: 'Publish' })).toBeFocused();
});

test('an answer that gets the focus before it has appeared shows at once', async ({ page }) => {
  await page.goto('/#app');
  await watch(page, 'app');
  await stop(page, 'app', 'Reply').press('Enter');
  await stop(page, 'app', 'Measure').focus();
  await page.keyboard.press('Tab');
  const answer = story(page, 'app').getByRole('button', { name: 'Yes, every Friday' });
  await expect(answer).toBeFocused();
  await expect(answer).toHaveCSS('opacity', '1');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(step(page, 'app')).toHaveText('Measure', { timeout: 4000 });
  await expect(story(page, 'app').getByRole('button', { name: 'Not yet, but soon', includeHidden: true })).toHaveAttribute('aria-pressed', 'true');
});

test('a story also plays on a phone held sideways', async ({ page }) => {
  await page.setViewportSize({ width: 667, height: 270 });
  await page.goto('/#publishing');
  await watch(page, 'publishing');
  await expect(step(page, 'publishing')).toHaveText('Schedule', { timeout: 7000 });
});

test('everything stops when the visitor turns on reduced motion', async ({ page }) => {
  await page.goto('/#publishing');
  await watch(page, 'publishing');
  await expect(step(page, 'publishing')).toHaveText('Schedule', { timeout: 7000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(4000);
  await expect(step(page, 'publishing')).toHaveText('Schedule');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(step(page, 'publishing')).toHaveText('Publish', { timeout: 7000 });
});

test('the picture is in place when the keyboard gets there before it has arrived', async ({ page }) => {
  await page.goto('/#publishing');
  await watch(page, 'publishing');
  await stop(page, 'publishing', 'Schedule').press('Enter');
  for (let i = 0; i < 3; i++) await page.keyboard.press('Tab');
  await expect(story(page, 'publishing').getByRole('slider')).toBeFocused();
  const off = () => story(page, 'publishing').locator('.played-screen[data-now]').evaluate((screen) => {
    const view = screen.closest('.played-window')!;
    return Math.abs(screen.getBoundingClientRect().left - view.getBoundingClientRect().left - view.clientLeft);
  });
  await page.waitForTimeout(300);
  expect(await off()).toBeLessThan(2);
});

test('a post picked up from a quick pause still lands on its day', async ({ page }) => {
  await page.goto('/#app');
  await watch(page, 'app');
  await stop(page, 'app', 'Stay in sync').click();
  await stop(page, 'app', 'Pause').click();
  const sync = story(page, 'app').locator('.app-sync');
  const friday = sync.getByRole('button', { name: 'Move the post to Friday' });
  await friday.click();
  const width = () => sync.locator('.app-post[data-travels]').evaluate((post) => post.getBoundingClientRect().width - (post as HTMLElement).offsetWidth);
  await expect.poll(async () => Math.abs(await width())).toBeLessThan(1);
  await expect.poll(async () => Math.abs((await sync.locator('.app-post[data-travels]').boundingBox())!.x - (await friday.boundingBox())!.x)).toBeLessThan(10);
});
