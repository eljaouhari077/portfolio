import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('the menu opens over the page, and a link in it closes it and goes to the section', async ({ page }) => {
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Menu' });
  const link = page.getByRole('navigation').getByRole('link', { name: 'Contact' });
  await expect(link).toBeHidden();
  await button.click();
  await expect(page.getByRole('button', { name: 'Switch to dark theme' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(link).toBeHidden();
  await button.click();
  await link.click();
  await expect(link).toBeHidden();
  await expect(page.getByRole('heading', { name: 'Talk to me' })).toBeInViewport();
});

test('leaving the menu with the keyboard closes it', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).press('Enter');
  await page.getByRole('link', { name: 'CV (PDF)', exact: true }).focus();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('navigation')).toBeHidden();
});

test('without JavaScript the links are on the page itself', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();
  await page.close();
});

test('a tool used in many parts shows one drawing and names them all', async ({ page }) => {
  await page.goto('/');
  const places = page.locator('[data-place]');
  const google = page.getByRole('button', { name: 'Google Cloud' });
  await expect(google).toBeHidden();
  await page.getByRole('button', { name: '8 more tools' }).click();
  await expect(page.getByRole('button', { name: 'Stripe and Paddle' })).toBeFocused();
  await google.click();
  await expect(places.locator('.drawing').filter({ visible: true })).toHaveCount(1);
  await expect(places.filter({ visible: true })).toHaveText(['User interface', 'Team access', 'Keeping it running']);
});
