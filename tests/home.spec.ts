import { expect, test, type Page } from '@playwright/test';

const lit = (page: Page) => page.locator('#tools [data-place].lit');

test('picking a tool lights up only the places that used it and says so', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Node.js' }).click();
  await expect(lit(page)).toHaveText(['Publishing', 'Billing', 'Integrations']);
  await expect(page.getByRole('button', { pressed: true })).toHaveText(['Node.js']);
  await expect(page.locator('#tools [data-about]:not([hidden])')).toContainText('Paddle backend');
  await expect(page.locator('#tools [data-about]:not([hidden])')).toContainText('Publishing, Billing, Integrations');
});

test('the navigation reaches every section it names, and the CV opens', async ({ page, request }) => {
  await page.goto('/');
  const links = page.getByRole('navigation', { name: 'On this page' }).getByRole('link');
  await expect(links).toHaveCount(4);
  for (const link of await links.all()) {
    await link.click();
    await expect(page.locator((await link.getAttribute('href'))!)).toBeInViewport();
  }
  const cvLinks = await page.getByRole('link', { name: 'CV (PDF)' }).all();
  expect(cvLinks).toHaveLength(2);
  for (const link of cvLinks) {
    const cv = await request.get((await link.getAttribute('href'))!);
    expect(cv.headers()['content-type']).toContain('application/pdf');
  }
});

test('the text about a tool is written out, and picking another one starts over', async ({ page }) => {
  await page.goto('/');
  const written = page.locator('#tool-text > :first-child');
  await page.getByRole('button', { name: 'Docker' }).click();
  await page.getByRole('button', { name: 'Google Cloud' }).click();
  expect((await written.textContent())!.length).toBeLessThan(40);
  await expect(written).toHaveText('I used Google Cloud and Firebase for live updates, access control and production monitoring.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: 'Docker' }).click();
  expect(await written.textContent()).toBe('I ran browser tests in Docker.');
});
