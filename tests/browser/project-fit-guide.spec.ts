import { test, expect } from '@playwright/test';

test('project planning guide supports keyboard decisions and correct next steps', async ({ page }) => {
  await page.goto('/services');
  const choice = page.getByLabel('Which situation best describes your workflow?');
  const show = page.getByRole('button', { name: 'Show starting approach' });
  const result = page.getByRole('status');
  await expect(show).toBeEnabled();
  for (const [value, heading, href] of [
    ['configure', 'Compare configuration before a custom build', '/services/erp-and-crm'],
    ['integrate', 'Start by assessing system integration', '/services/api-and-system-integration'],
    ['build', 'Assess a bounded custom application', '/services/custom-software-development'],
  ]) {
    await choice.focus();
    await choice.selectOption(value);
    await expect(result).toContainText('Choose a situation, then show its starting approach.');
    await page.keyboard.press('Tab');
    await expect(show).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(result.getByRole('heading')).toHaveText(heading);
    await expect(result).toContainText('Prepare for discovery:');
    await expect(result.getByRole('link')).toHaveAttribute('href', href);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  }
});

test('project approach comparison remains available without JavaScript', async ({ browser, viewport }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport, baseURL: process.env.TEST_BASE_URL || 'http://localhost:3004' });
  const page = await context.newPage();
  await page.goto('/services');
  const comparison = page.getByRole('table');
  await expect(comparison).toContainText('Configure an existing product');
  await expect(comparison).toContainText('Integrate existing systems');
  await expect(comparison).toContainText('Build a custom application');
  const fallback = page.locator('noscript p');
  await expect(fallback).toBeVisible();
  await expect(fallback).toContainText('Use the comparison table below to choose an approach');
  await expect(page.getByRole('link', { name: 'API and system integration', exact: true }).last()).toHaveAttribute('href', '/services/api-and-system-integration');
  await context.close();
});
