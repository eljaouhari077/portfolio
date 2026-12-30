import { expect, test, type Page } from '@playwright/test';

const part = (page: Page) => page.locator('#publishing');
const story = (page: Page) => page.getByRole('region', { name: 'Publishing' });

test('a story opens in place and closes from its end, back at its part', async ({ page }) => {
  await page.goto('/');
  await expect(story(page)).toBeHidden();
  const open = part(page).getByRole('button', { name: 'See how it works' });
  await open.scrollIntoViewIfNeeded();
  await open.click();
  await expect(story(page)).toBeVisible();
  const close = part(page).getByRole('button', { name: 'Close' });

  await close.last().click();
  await expect(story(page)).toBeHidden();
  await expect(part(page).getByRole('heading', { name: 'Publishing' })).toBeInViewport({ ratio: 1 });
  await expect(open).toBeFocused();
});

for (const [name, width, height] of [['phone', 390, 844], ['laptop', 1280, 800]] as const) {
  test(`opening a story scrolls it into view on a ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    const open = part(page).getByRole('button', { name: 'See how it works' });
    await open.evaluate((button) => scrollTo({ top: button.getBoundingClientRect().bottom + scrollY - innerHeight + 20, behavior: 'instant' }));
    await open.click();
    await expect(story(page).locator('.played')).toBeInViewport({ ratio: 1 });
    await page.waitForTimeout(700);
    const covered = await story(page).locator('.played').evaluate((frame) => frame.getBoundingClientRect().top - document.querySelector('#project-bar')!.getBoundingClientRect().bottom);
    expect(covered).toBeGreaterThan(0);
  });
}

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test(`the bottom Close button respects motion preferences (${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/#app');
    const panel = page.locator('#app-story');
    const close = panel.locator('[data-close]');
    await close.scrollIntoViewIfNeeded();
    const state = await close.evaluate((button: HTMLElement) => {
      const story = button.closest('section')!;
      const before = scrollY;
      button.click();
      return { hidden: story.hidden, animating: story.getAnimations().length > 0, jumped: scrollY !== before };
    });
    if (reducedMotion === 'reduce') expect(state.hidden).toBe(true);
    else expect(state).toEqual({ hidden: false, animating: true, jumped: false });
    await expect(panel).toBeHidden();
    await expect(page.locator('#app-title')).toBeInViewport({ ratio: 1 });
    await expect(page.locator('#app .story-button')).toBeFocused();
  });
}

test('the address of an open story opens it again', async ({ page }) => {
  await page.goto('/');
  await part(page).getByRole('button', { name: 'See how it works' }).click();
  const address = page.url();
  await page.goto('about:blank');
  await page.goto(address);
  await expect(story(page)).toBeVisible();
  await expect(part(page).getByRole('heading', { name: 'Publishing' })).toBeInViewport({ ratio: 1 });
});

test('no two things on the page share an address', async ({ page }) => {
  await page.goto('/');
  const ids = await page.locator('[id]').evaluateAll((all) => all.map((e) => e.id));
  expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
});

test('opening a second story closes the first and scrolls to the second', async ({ page }) => {
  await page.goto('/#app');
  const button = part(page).locator('.story-button');
  await button.scrollIntoViewIfNeeded();
  await button.click();
  await expect(story(page)).toBeVisible();
  await expect(page.locator('#app-story')).toBeHidden();
  await expect(story(page).locator('.played')).toBeInViewport({ ratio: 1 });
  expect(new URL(page.url()).hash).toBe('#publishing');
});

test('pressing the button again while a story is still opening or closing leaves the last choice', async ({ page }) => {
  await page.goto('/');
  const button = part(page).locator('.story-button');
  await button.scrollIntoViewIfNeeded();
  const press = (times: number) => button.evaluate((b: HTMLElement, n) => { for (let i = 0; i < n; i++) b.click(); }, times);
  await press(2);
  await expect(story(page)).toBeHidden();
  await press(3);
  await expect.poll(async () => (await story(page).boundingBox())?.height).toBeGreaterThan(600);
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
  expect(await height()).toBeGreaterThan(600);
});
