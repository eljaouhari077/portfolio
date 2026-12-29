import { expect, test } from '@playwright/test';

test('the Publishing part opens its own page, and going back lands on that part', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'See how it works: Publishing' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Publishing');
  await page.getByRole('link', { name: 'Back to all parts' }).first().click();
  await expect(page.getByRole('heading', { name: 'Publishing', level: 3 })).toBeInViewport({ ratio: 1 });
});

test('making a network fail shows the failure, the check, then the post going out', async ({ page }) => {
  await page.goto('/hypefury/publishing');
  const says = page.locator('#break [aria-live]');
  const step = page.locator('#break [aria-current=step]');
  const button = page.getByRole('button', { name: 'Make a network fail' });
  await button.click();
  await expect(says).toContainText('no clear answer');
  await expect(step).toContainText('Publish');
  await expect(says).toContainText("latest posts");
  await expect(step).toContainText('Retry');
  await expect(says).toContainText('This time it works');
  await expect(step).toContainText('Publish');

  await button.click();
  await expect(step).toContainText('Schedule');
});

test('the drawing stays still while the visitor makes a network fail', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1700 });
  await page.goto('/hypefury/publishing');
  const drawing = page.locator('[data-machine=publishing]');
  await page.getByRole('button', { name: 'Make a network fail' }).click();
  await expect(drawing).not.toHaveClass(/go/);
  await drawing.hover();
  await expect(drawing).not.toHaveClass(/go/);
  await expect(page.locator('#break [aria-live]')).toContainText('This time it works', { timeout: 12_000 });
  await expect(async () => {
    await page.mouse.move(0, 0);
    await drawing.hover();
    await expect(drawing).toHaveClass(/go/, { timeout: 200 });
  }).toPass();
});

test('a visitor who scrolls away finds the result, and nothing keeps running', async ({ page }) => {
  await page.goto('/hypefury/publishing');
  await page.getByRole('button', { name: 'Make a network fail' }).click();
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await expect(page.locator('#break [aria-live]')).toContainText('This time it works', { timeout: 1000 });
});

test('on a phone, the step that fails is on screen when it fails', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/hypefury/publishing');
  await page.getByRole('button', { name: 'Make a network fail' }).click();
  await expect(page.locator('#break [aria-live]')).toContainText('no clear answer');
  await expect(page.getByRole('heading', { name: 'Publish', exact: true })).toBeInViewport({ ratio: 1 });
  await expect(page.locator('#break [aria-live]')).toBeInViewport({ ratio: 1 });
});
