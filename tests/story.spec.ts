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

const breaks = [
  { id: 'publishing', button: 'Make a network fail', last: 'This time it works' },
  { id: 'billing', button: 'Send the payment message twice', last: 'nothing changes' },
  { id: 'integrations', button: 'Let a login run out', last: 'posts keep going out' },
  { id: 'access', button: 'Let the writer approve', last: 'no longer edit' },
  { id: 'production', button: 'Release a bug', last: 'customer is told' },
];
for (const { id, button, last } of breaks) {
  test(`on a phone, each message of ${id} is on screen with the step it is about`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 664 });
    await page.goto(`/#${id}`);
    const open = page.locator(`#${id}-story`);
    const message = open.locator('[aria-live]');
    let text = await message.innerText();
    await open.getByRole('button', { name: button }).click();
    while (!text.includes(last)) {
      await expect(message).not.toHaveText(text);
      text = await message.innerText();
      await expect(async () => {
        await expect(message).toBeInViewport({ ratio: 1, timeout: 100 });
        const step = (await open.locator('[aria-current=step] h4').boundingBox())!;
        const bar = (await open.locator('.break-bar').boundingBox())!;
        expect(step.y).toBeGreaterThanOrEqual(bar.y + bar.height);
        expect(step.y + step.height).toBeLessThanOrEqual(664);
      }).toPass({ timeout: 1500 });
    }
  });
}

test('a visitor who scrolls during a simulation is not pulled back', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto('/#publishing');
  await fail(page).click();
  await expect(says(page)).toContainText('no clear answer');
  await page.mouse.move(200, 500);
  await page.mouse.wheel(0, -250);
  await page.waitForTimeout(400);
  const top = await page.evaluate(() => scrollY);
  await expect(says(page)).toContainText('This time it works', { timeout: 10_000 });
  expect(await page.evaluate(() => scrollY)).toBe(top);
});

test('opening a second story closes the first and keeps the pressed button in place', async ({ page }) => {
  await page.goto('/#billing');
  const button = part(page).locator('.story-button');
  await button.scrollIntoViewIfNeeded();
  const before = (await button.boundingBox())!.y;
  await button.click();
  await expect(story(page)).toBeVisible();
  await expect(page.locator('#billing-story')).toBeHidden();
  expect(Math.abs((await button.boundingBox())!.y - before)).toBeLessThan(2);
  expect(new URL(page.url()).hash).toBe('#publishing');
});

test('a story closed halfway shows the post at its last step when opened again', async ({ page }) => {
  await page.goto('/#publishing');
  await fail(page).click();
  await part(page).getByRole('button', { name: 'Close' }).first().click();
  await expect(story(page)).toBeHidden();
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
