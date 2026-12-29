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
