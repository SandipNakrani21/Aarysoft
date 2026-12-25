import { test, expect, type Locator } from '@playwright/test';

const transform = (locator: Locator) => locator.evaluate(el => (el as HTMLElement).style.transform);

test('closing panel keeps its scroll and pointer effects on desktop only', async ({ page }) => {
  const desktop = (page.viewportSize()?.width ?? 0) >= 1024;
  await page.goto('/insights/where-to-start-with-ai');
  const grid = page.locator('main .brand-grid-dark.h-full');
  const primary = page.locator('main span:has(> a[href="/contact"])').last();
  await primary.scrollIntoViewIfNeeded();
  if (!desktop) {
    await page.waitForTimeout(300);
    expect(await transform(grid)).toBe('');
    return;
  }
  await expect.poll(() => transform(grid)).toMatch(/^translate3d\(0px, -?[\d.]+px, 0px\)$/);
  const settled = await transform(grid);
  await page.mouse.wheel(0, -260);
  await expect.poll(() => transform(grid)).not.toBe(settled);
  await primary.scrollIntoViewIfNeeded();
  const box = (await primary.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.9, box.y + box.height * 0.5);
  await page.mouse.move(box.x + box.width * 0.92, box.y + box.height * 0.5);
  await expect.poll(async () => Number((await transform(primary)).match(/translate3d\(([-\d.]+)px/)?.[1] ?? 0)).toBeGreaterThan(2);
  await page.mouse.move(2, 200);
  await expect.poll(async () => Math.abs(Number((await transform(primary)).match(/translate3d\(([-\d.]+)px/)?.[1] ?? 9))).toBeLessThan(0.1);
});

test('article filters animate and leave only the matching articles', async ({ page }) => {
  // Count started animations; a short one can finish before it is inspected.
  await page.addInitScript(() => {
    const animate = Element.prototype.animate;
    const started = window as unknown as { started: number };
    started.started = 0;
    Element.prototype.animate = function (...args) { started.started++; return animate.apply(this, args); };
  });
  await page.goto('/insights');
  const cards = page.locator('[data-card]');
  await expect(cards).toHaveCount(7);
  await page.getByRole('button', { name: 'Cloud', exact: true }).click();
  await expect(cards).toHaveCount(1);
  expect(await page.evaluate(() => (window as unknown as { started: number }).started)).toBeGreaterThan(0);
  await expect(page.locator('div[inert]')).toHaveCount(0);
  await expect(page.getByRole('status')).toContainText('1 article in Cloud');
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(cards).toHaveCount(7);
});

test('article filters respect reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/insights');
  await page.getByRole('button', { name: 'Cloud', exact: true }).click();
  await expect(page.locator('[data-card]')).toHaveCount(1);
  await expect(page.locator('div[inert]')).toHaveCount(0);
});

test('homepage entrances play on scroll and never leave content hidden', async ({ page }) => {
  await page.addInitScript(() => {
    const animate = Element.prototype.animate;
    const log = window as unknown as { played: string[] };
    log.played = [];
    Element.prototype.animate = function (...args) {
      const data = (this as HTMLElement).dataset;
      log.played.push(data.riseLine !== undefined ? 'line' : data.riseRule !== undefined ? 'rule' : data.riseItem !== undefined ? 'item' : data.rise !== undefined ? 'rise' : 'other');
      return animate.apply(this, args);
    };
  });
  await page.goto('/');
  await expect(page.locator('h1')).toBeInViewport();
  await expect.poll(() => page.locator('[data-wait]').count()).toBeGreaterThan(10);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height + 3000; y += 450) {
    await page.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), y);
    await page.waitForTimeout(60);
  }
  await expect.poll(() => page.locator('[data-wait], [data-reveal="waiting"]').count()).toBe(0);
  const played = await page.evaluate(() => (window as unknown as { played: string[] }).played);
  for (const kind of ['line', 'rule', 'item', 'rise']) expect(played).toContain(kind);
  await expect.poll(() => page.locator('#who-we-are [data-count]').allTextContents()).toEqual(['278+', '860+', '50+']);
});

test('homepage shows everything at once under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForTimeout(1000);
  await expect(page.locator('[data-wait], [data-reveal="waiting"]')).toHaveCount(0);
  await expect(page.locator('main [data-count]').first()).toHaveText('278+');
});

test('capability circle steps through with the scroll on desktop', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) < 1024);
  await page.goto('/');
  await page.locator('#why-us h2').scrollIntoViewIfNeeded();
  await expect(page.locator('.why-circle')).toHaveAttribute('data-shown', '');
  const tick = page.locator('.why-tick');
  const seen = new Set<string>();
  for (let i = 0; i < 40; i++) {
    seen.add(await tick.innerText());
    await page.mouse.wheel(0, 60);
    await page.waitForTimeout(40);
  }
  expect(seen.size).toBeGreaterThan(3);
  expect([...seen]).toContain('06 / 06');
});
