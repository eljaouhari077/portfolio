import { expect, test } from '@playwright/test';

for (const width of [390, 1440]) {
  test(`the project buttons follow the scroll and open the other project from its start at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const seera = page.getByRole('tab', { name: 'Seera' });
    await expect(page.getByRole('tabpanel')).toContainText('scheduling social media posts');

    await page.getByRole('heading', { name: 'Keeping it running' }).evaluate((h) => h.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect(seera).toBeInViewport({ ratio: 1 });
    await seera.click();

    await expect(page.getByRole('tabpanel')).toHaveCount(1);
    await expect(page.getByRole('tabpanel').getByText('A resume and cover letter builder')).toBeInViewport({ ratio: 1 });
    await expect(seera).toBeInViewport({ ratio: 1 });
  });
}

test('arrow keys switch between projects', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('tab', { name: 'Hypefury' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Seera' })).toBeFocused();
  await expect(page.getByRole('tabpanel')).toContainText('A resume and cover letter builder');
});

test('the address follows the project on screen', async ({ page }) => {
  await page.goto('/#publishing');
  await page.getByRole('tab', { name: 'Seera' }).click();
  expect(new URL(page.url()).hash).toBe('');
  await page.evaluate(() => (location.hash = '#publishing'));
  await expect(page.locator('#publishing-story')).toBeInViewport();
  await expect(page.getByRole('tab', { name: 'Hypefury' })).toHaveAttribute('aria-selected', 'true');
});
