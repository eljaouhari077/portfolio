import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test('home page loads under 500 KB and each machine stays under 60 KB', async ({ page }) => {
  const bodies: Promise<Buffer>[] = [];
  page.on('response', (r) => bodies.push(r.body()));
  await page.goto('/', { waitUntil: 'networkidle' });
  const total = (await Promise.all(bodies)).reduce((sum, body) => sum + body.length, 0);
  expect(total).toBeGreaterThan(50_000);
  expect(total).toBeLessThan(500_000);
  const sizes = await page
    .locator('[data-machine]')
    .evaluateAll((all) => all.map((m) => m.outerHTML.length));
  expect(Math.max(...sizes)).toBeLessThan(60_000);
});

for (const path of ['/', '/#app', '/#publishing', '/#ai']) {
  for (const width of [320, 390, 768, 1440]) {
    test(`nothing sticks out sideways on ${path} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    });
  }
}

test('the only contact details in the built site are the public ones', () => {
  const files = readdirSync('dist', { recursive: true, encoding: 'utf8' }).filter((f) => /\.(html|js|css|svg|xml|txt)$/.test(f));
  const text = files.map((f) => readFileSync(`dist/${f}`, 'utf8')).join('\n');
  const emails = new Set(text.match(/[\w.+-]+@[\w-]+\.[a-z]{2,}\b/gi));
  expect([...emails]).toEqual(['elmahdi@eljaouhari.dev']);
  expect(text).not.toMatch(/tel:|\+212|\b0[67](?:[ .-]?\d\d){4}\b/);
});

test('steps on a phone do not overlap when the text is twice as large', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/');
  await page.addStyleTag({ content: 'html { font-size: 32px }' });
  const over = await page.locator('#working-with-ai ol > li').evaluateAll((steps) =>
    steps.map((step) => step.lastElementChild!.getBoundingClientRect().bottom - step.getBoundingClientRect().bottom),
  );
  expect(Math.max(...over)).toBeLessThan(1);
});
