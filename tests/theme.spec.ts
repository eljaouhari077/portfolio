import { expect, test, type Page } from '@playwright/test';

const paper = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
const light = 'rgb(255, 255, 255)';
const dark = 'rgb(19, 17, 16)';

test('the theme follows the system until the visitor picks one, and the choice is kept', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  expect(await paper(page)).toBe(dark);
  await page.emulateMedia({ colorScheme: 'light' });
  await expect.poll(() => paper(page)).toBe(light);
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  expect(await paper(page)).toBe(dark);
  await page.reload();
  expect(await paper(page)).toBe(dark);
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  expect(await paper(page)).toBe(light);
});

test('without JavaScript the theme follows the system and has no button', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('body')).toHaveCSS('background-color', dark);
  await expect(page.locator('.theme-button')).toBeHidden();
  await page.close();
});
