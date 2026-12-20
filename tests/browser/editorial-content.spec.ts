import { expect, test } from '@playwright/test';

test('article answers, worked examples and references fit the viewport', async ({ page }) => {
  for (const slug of ['choosing-build-versus-buy', 'where-to-start-with-ai', 'core-web-vitals-are-an-engineering-problem', 'design-systems-that-survive', 'modernising-legacy-without-a-rewrite', 'cloud-cost-is-an-architecture-decision', 'integration-failures-should-be-loud']) {
    await page.goto(`/insights/${slug}`);
    await expect(page.getByRole('heading', { name: 'In brief', exact: true })).toBeVisible();
    await expect(page.getByRole('img', { name: /^Illustrative workflow/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'References and further reading', exact: true })).toBeVisible();
    await expect(page.locator('article section[aria-labelledby="article-references"] a[href^="https://"]')).toHaveCount(1);
    const dimensions = await page.evaluate(() => ({ content: document.documentElement.scrollWidth, viewport: innerWidth }));
    expect(dimensions.content, slug).toBeLessThanOrEqual(dimensions.viewport + 1);
    const ids = await page.locator('[id]').evaluateAll(nodes => nodes.map(element => element.id));
    expect(new Set(ids).size, slug).toBe(ids.length);
  }
});
