import { expect, test, type Page } from '@playwright/test';

const lit = (page: Page) => page.locator('#tools [data-place].lit');

test('picking a tool lights up only the places that used it and says so', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Node.js' }).click();
  await expect(lit(page)).toHaveText(['Billing', 'Publishing', 'Integrations']);
  await expect(page.getByRole('button', { pressed: true })).toHaveText(['Node.js']);
  await expect(page.locator('#tools [aria-live]')).toContainText('Paddle backend');
  await expect(page.locator('#tools [aria-live]')).toContainText('Billing, Publishing, Integrations');
});
