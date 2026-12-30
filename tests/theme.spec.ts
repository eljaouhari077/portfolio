import { expect, test, type Page } from '@playwright/test';

const paper = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
const light = 'rgb(255, 255, 255)';
const dark = 'rgb(20, 33, 61)';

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

test('a picked color shows everywhere and is kept', async ({ page, request }) => {
  const icon = async () => (await request.get((await page.locator('link[rel=icon]').getAttribute('href'))!)).text();
  await page.goto('/');
  const tab = page.getByRole('tab', { selected: true });
  const button = page.getByRole('button', { name: 'Change the main color' });
  await expect(tab).toHaveCSS('background-color', 'rgb(255, 145, 0)');
  await button.click();
  await page.getByTitle('Green').click();
  await expect(tab).toHaveCSS('background-color', 'rgb(47, 196, 108)');
  expect(await icon()).toContain('#2fc46c');
  await page.keyboard.press('Escape');
  await expect(page.getByTitle('Green')).toBeHidden();
  await expect(button).toBeFocused();
  await page.reload();
  await expect(tab).toHaveCSS('background-color', 'rgb(47, 196, 108)');
  expect(await icon()).toContain('#2fc46c');
  await button.click();
  await expect(page.getByRole('radio', { name: 'Green' })).toBeChecked();
  await page.getByRole('heading', { level: 1 }).click();
  await expect(page.getByTitle('Green')).toBeHidden();
});
