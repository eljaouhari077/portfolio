import { expect, test, type Page } from '@playwright/test';

const site = 'https://eljaouhari.dev';

async function visit(page: Page, path: string) {
  const events: unknown[] = [];
  await page.exposeFunction('record', (...event: unknown[]) => events.push(event));
  await page.route(`${site}/**`, async (route) => {
    const { pathname } = new URL(route.request().url());
    await route.fulfill({ response: await page.request.get(pathname) });
  });
  await page.route('https://cloud.umami.is/script.js', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: 'window.umami = { track: (...event) => window.record(...event) };' }),
  );
  await page.goto(site + path);
  return events;
}

test('what a visitor does is recorded, each action once', async ({ page }) => {
  const events = await visit(page, '/');
  const tool = page.locator('[data-tool]').nth(1);
  await tool.click();
  await tool.click();
  await page.locator('#contact').getByRole('link', { name: /CV/ }).click();
  await page.locator('nav').getByRole('link', { name: 'Contact' }).click();
  await expect.poll(() => events).toContainEqual(['Section seen', { section: 'contact' }]);
  await page.getByRole('tab', { name: 'Seera' }).click();
  await page.locator('.resume-demo [data-fix]').first().click();
  await expect.poll(() => events).toContainEqual(['Seera demo used', undefined]);
  expect(events).toContainEqual(['CV clicked', { place: 'contact' }]);
  expect(events.filter((event) => (event as string[])[0] === 'Tool picked')).toEqual([['Tool picked', { tool: (await tool.textContent())!.trim() }]]);
});

test('a story opened from a link is recorded, and again when it ends, and closing it keeps the source in the address', async ({ page }) => {
  test.setTimeout(45_000);
  const events = await visit(page, '/?utm_source=cv#ai');
  await page.locator('#ai-story .played-window').evaluate((w) => w.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect.poll(() => events).toContainEqual(['Story opened', { story: 'ai' }]);
  expect(events).not.toContainEqual(['Story watched to the end', { story: 'ai' }]);
  await expect.poll(() => events, { timeout: 25_000 }).toContainEqual(['Story watched to the end', { story: 'ai' }]);
  await page.locator('#ai-story [data-close]').click();
  await expect(page).toHaveURL(`${site}/?utm_source=cv`);
});

test('visits to a copy of the site on another address are not counted', async ({ page }) => {
  const asked: string[] = [];
  page.on('request', (request) => asked.push(request.url()));
  await page.goto('/', { waitUntil: 'networkidle' });
  expect(asked.filter((url) => url.includes('umami'))).toEqual([]);
});
