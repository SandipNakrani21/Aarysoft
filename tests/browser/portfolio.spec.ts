import { test, expect } from '@playwright/test';

test('portfolio filters show matching projects and keep links usable', async ({ page }) => {
  await page.goto('/work');
  const cards = page.locator('[data-project]');
  await expect(cards).toHaveCount(8);
  const filters = page.getByRole('list', { name: 'Filter projects by type' });
  for (const [name, count] of [['Websites', 3], ['E-commerce', 3], ['Business software', 2]] as const) {
    const button = filters.getByRole('button', { name, exact: true });
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(cards).toHaveCount(count);
    await expect(page.getByRole('status')).toContainText(`${count} projects in ${name}`);
  }
  await filters.getByRole('button', { name: 'All', exact: true }).press('Enter');
  await expect(cards).toHaveCount(8);
  await expect(page.getByRole('link', { name: 'Visit website: Vaegi Nutra (opens in a new tab)' })).toHaveAttribute('rel', /noopener/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  await page.getByRole('link', { name: 'View case study: Vrinda Fabrics' }).click();
  await expect(page).toHaveURL('/work/vrinda-fabrics');
  await expect(page.locator('h1')).toHaveCount(1);
});

test('client project pages and images fit the viewport', async ({ page }) => {
  for (const slug of ['vaegi-nutra', 'jackconstructions']) {
    await page.goto(`/work/${slug}`);
    const image = page.locator('figure img');
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((el) => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0)).toBeTruthy();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  }
});
