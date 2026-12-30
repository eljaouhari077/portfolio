import { expect, test } from '@playwright/test';

test('a shared link shows the preview image from the live site at its stated size', async ({ page, request }) => {
  await page.goto('/');
  const meta = (name: string) => page.locator(`meta[property="og:${name}"]`).getAttribute('content');
  const address = new URL((await meta('image'))!);
  expect(address.origin).toBe('https://eljaouhari.dev');
  const image = await request.get(address.pathname);
  expect(image.headers()['content-type']).toBe('image/png');
  const png = await image.body();
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
  expect([await meta('image:width'), await meta('image:height')]).toEqual(['1200', '630']);
});

test('search engines get one address for the site, and the 404 page has none', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://eljaouhari.dev/');
  const person = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(person.mainEntity).toMatchObject({ '@type': 'Person', name: 'El Mahdi El Jaouhari' });
  await page.goto('/no-such-page');
  await expect(page.locator('link[rel=canonical]')).toHaveCount(0);
});
