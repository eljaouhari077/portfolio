import { expect, test, type Page } from '@playwright/test';

const part = (page: Page) => page.locator('#publishing');
const story = (page: Page) => page.getByRole('region', { name: 'Publishing' });
const says = (page: Page) => story(page).locator('[aria-live]');
const fail = (page: Page) => page.getByRole('button', { name: 'Make a network fail' });

test('a story opens in place and closes from its end, back at its part', async ({ page }) => {
  await page.goto('/');
  await expect(story(page)).toBeHidden();
  const open = part(page).getByRole('button', { name: 'See how it works' });
  await open.scrollIntoViewIfNeeded();
  const before = (await open.boundingBox())!.y;
  await open.click();
  await expect(story(page)).toBeVisible();
  const close = part(page).getByRole('button', { name: 'Close' });
  expect(Math.abs((await close.first().boundingBox())!.y - before)).toBeLessThan(2);

  await close.last().click();
  await expect(story(page)).toBeHidden();
  await expect(part(page).getByRole('heading', { name: 'Publishing' })).toBeInViewport({ ratio: 1 });
  await expect(open).toBeFocused();
});

test('the address of an open story opens it again', async ({ page }) => {
  await page.goto('/');
  await part(page).getByRole('button', { name: 'See how it works' }).click();
  const address = page.url();
  await page.goto('about:blank');
  await page.goto(address);
  await expect(story(page)).toBeVisible();
  await expect(part(page).getByRole('heading', { name: 'Publishing' })).toBeInViewport({ ratio: 1 });
});

test('making a network fail shows the failure, the check, then the post going out', async ({ page }) => {
  await page.goto('/#publishing');
  const step = story(page).locator('[aria-current=step]');
  await fail(page).click();
  await expect(says(page)).toContainText('no clear answer');
  await expect(step).toContainText('Publish');
  await expect(says(page)).toContainText('latest posts');
  await expect(step).toContainText('Retry');
  await expect(says(page)).toContainText('This time it works');
  await expect(step).toContainText('Publish');

  await fail(page).click();
  await expect(step).toContainText('Schedule');
});

test('the drawing stays still while the visitor makes a network fail', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1700 });
  await page.goto('/#publishing');
  const drawing = part(page).locator('[data-machine=publishing]');
  await fail(page).click();
  await expect(drawing).not.toHaveClass(/go/);
  await drawing.hover();
  await expect(drawing).not.toHaveClass(/go/);
  await expect(says(page)).toContainText('This time it works', { timeout: 12_000 });
  await expect(async () => {
    await page.mouse.move(0, 0);
    await drawing.hover();
    await expect(drawing).toHaveClass(/go/, { timeout: 200 });
  }).toPass();
});

test('a visitor who scrolls away finds the result, and nothing keeps running', async ({ page }) => {
  await page.goto('/#publishing');
  await fail(page).click();
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await expect(says(page)).toContainText('This time it works', { timeout: 1000 });
});

test('on a phone, the step that fails is on screen when it fails', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto('/#publishing');
  await fail(page).click();
  await expect(says(page)).toContainText('no clear answer');
  await expect(story(page).getByRole('heading', { name: 'Publish', exact: true })).toBeInViewport({ ratio: 1 });
  await expect(says(page)).toBeInViewport({ ratio: 1 });
});

test('a story closed halfway shows the post at its last step when opened again', async ({ page }) => {
  await page.goto('/#publishing');
  await fail(page).click();
  await part(page).getByRole('button', { name: 'Close' }).first().click();
  await part(page).getByRole('button', { name: 'See how it works' }).click();
  await expect(says(page)).toContainText('This time it works');
  const top = async (selector: string) => (await story(page).locator(selector).boundingBox())!.y;
  await expect.poll(async () => Math.abs((await top('.marker')) - (await top('[aria-current=step]')))).toBeLessThan(2);
});

test('pressing the button again while a story is still opening or closing leaves the last choice', async ({ page }) => {
  await page.goto('/');
  const button = part(page).locator('.story-button');
  await button.scrollIntoViewIfNeeded();
  const press = (times: number) => button.evaluate((b: HTMLElement, n) => { for (let i = 0; i < n; i++) b.click(); }, times);
  await press(2);
  await expect(story(page)).toBeHidden();
  await press(3);
  await expect.poll(async () => (await story(page).boundingBox())?.height).toBeGreaterThan(900);
  await page.waitForTimeout(700);
  await expect(story(page)).toBeVisible();
});

test('a story unrolls, and does so at once with reduced motion', async ({ page }) => {
  const height = () => part(page).locator('.story-button').evaluate((b: HTMLElement) => {
    b.click();
    return document.querySelector('#publishing-story')!.getBoundingClientRect().height;
  });
  await page.goto('/');
  expect(await height()).toBeLessThan(100);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/?still');
  expect(await height()).toBeGreaterThan(900);
});
