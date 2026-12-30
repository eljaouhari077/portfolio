import { expect, test } from '@playwright/test';

for (const width of [320, 390, 1280]) {
  test(`every new post first runs out of its frame, and fits once it is shortened, at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/#ai');
    const button = (name: string) => page.locator('#ai-story').getByRole('button', { name, exact: true });
    for (const idea of ['Fresh bread', 'A burnt batch', 'A day off']) {
      await button('Idea').click();
      await button(idea).click();
      await button('New post').click();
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
    }
  });
}

test('the idea the visitor picks is used in the next steps, and playing again goes back to the example', async ({ page }) => {
  await page.goto('/#ai');
  const story = page.locator('#ai-story');
  const button = (name: string) => story.getByRole('button', { name, exact: true });
  await story.locator('.played-window').evaluate((w) => w.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await button('A burnt batch').click();
  await expect(story.locator('[aria-current=step]')).toHaveText('Your style', { timeout: 4000 });
  await expect(story.locator('.ai-examples')).toContainText('A burnt batch');
  await expect(story.locator('.ai-old').filter({ visible: true })).toContainText('Me against the oven.');
  await button('New post').click();
  await expect(story.locator('.ai-new').filter({ visible: true })).toContainText('Dark buns.');
  await button('Play again').click({ timeout: 8000 });
  await expect(button('Fresh bread')).toHaveAttribute('aria-pressed', 'true');
});
