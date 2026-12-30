import { expect, test } from '@playwright/test';

for (const width of [320, 390, 1280]) {
  test(`the new post first runs out of its frame, and fits once it is shortened, at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/#ai');
    await page.locator('#ai-story').getByRole('button', { name: 'New post', exact: true }).click();
    const post = page.locator('#ai-story .ai-post').filter({ visible: true });
    const edges = await post.evaluate((p) => {
      const box = (selector: string) => p.querySelector(selector)!.getBoundingClientRect();
      return {
        frame: p.getBoundingClientRect().bottom,
        window: p.closest('.played-window')!.getBoundingClientRect().bottom,
        long: box('[data-pushed]'),
        short: box('[data-to]:last-child'),
      };
    });
    expect(edges.long.top).toBeGreaterThanOrEqual(edges.frame);
    expect(edges.long.bottom).toBeLessThan(edges.window);
    expect(edges.short.bottom).toBeLessThan(edges.frame);
  });
}
