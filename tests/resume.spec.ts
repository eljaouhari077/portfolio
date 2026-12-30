import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByRole('tab', { name: 'Seera' }).click();
});

test('fixing every weak spot takes the score to 100, and undoing one lowers it', async ({ page }) => {
  const score = page.locator('.resume-demo output');
  await expect(score).toHaveText('40');
  for (const name of ['Add a summary', 'Give details', 'Fix the spelling']) await page.getByRole('button', { name }).click();
  await expect(score).toHaveText('100');
  await expect(page.getByText('Project management', { exact: true })).toBeInViewport();
  await page.getByRole('button', { name: 'Fix the spelling' }).click();
  await expect(score).toHaveText('80');
});

test('a section moves in the resume with the keyboard, and stops at the top', async ({ page }) => {
  const top = async (name: string) => (await page.locator('.resume').getByRole('heading', { name }).boundingBox())!.y;
  const up = page.getByRole('button', { name: 'Move Skills up' });
  await up.focus();
  for (let i = 0; i < 3; i++) await page.keyboard.press('Enter');
  await expect(up).toBeFocused();
  await expect(up).toHaveAttribute('aria-disabled', 'true');
  await expect.poll(async () => (await top('Skills')) < (await top('Summary'))).toBe(true);
  await expect(page.locator('.resume h5')).toHaveText(['Skills', 'Summary', 'Experience']);
});

test('the resume fits a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('nothing around the resume moves when a weak spot is fixed', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const places = () => page.locator('.resume-demo h4, #tools').evaluateAll((all) => all.map((e) => Math.round(e.getBoundingClientRect().top + scrollY)));
  const before = await places();
  for (const name of ['Add a summary', 'Give details', 'Fix the spelling']) {
    await page.getByRole('button', { name }).click();
    expect(await places()).toEqual(before);
  }
});
