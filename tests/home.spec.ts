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

test('the navigation reaches every section it names, and the CV opens', async ({ page, request }) => {
  await page.goto('/');
  const links = page.getByRole('navigation', { name: 'On this page' }).getByRole('link');
  await expect(links).toHaveCount(3);
  for (const link of await links.all()) {
    await link.click();
    await expect(page.locator((await link.getAttribute('href'))!)).toBeInViewport();
  }
  const cv = await request.get((await page.getByRole('link', { name: 'CV (PDF)' }).getAttribute('href'))!);
  expect(cv.headers()['content-type']).toContain('application/pdf');
});
