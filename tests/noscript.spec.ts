import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('without JavaScript, every project and story can be read and no button is dead', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('A resume and cover letter builder')).toBeVisible();
  await expect(page.getByRole('heading', { level: 3, name: /^(Hypefury|Seera)$/ })).toHaveCount(2);
  expect((await page.getByRole('heading', { name: 'Seera', exact: true }).boundingBox())!.height).toBeGreaterThan(20);
  const stories = page.locator('.story');
  await expect(stories).toHaveCount(3);
  await expect(stories.filter({ visible: true })).toHaveCount(3);
  await expect(page.locator('#app-story').getByRole('listitem').filter({ visible: true })).toHaveText([/^Plan/, /^Stay in sync/, /^Reply/, /^Measure/]);
  await expect(page.locator('#publishing-story').getByRole('listitem').filter({ visible: true })).toHaveText([/^Prepare/, /^Schedule/, /^Publish/, /^Recover/]);
  await expect(page.locator('#ai-story').getByRole('listitem').filter({ visible: true })).toHaveText([/^Idea/, /^Your style/, /^New post/]);
  await expect(page.locator('button').filter({ visible: true })).toHaveCount(0);
  await expect(page.locator('nav').getByRole('link', { name: 'Tools' })).toBeHidden();
  await expect(page.locator('#panel-seera .curve').filter({ visible: true })).toHaveCount(await page.locator('#panel-seera li .curve').count());
});
