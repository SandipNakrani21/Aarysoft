import { test, expect } from '@playwright/test';

test('shared card icons load their external geometry on every viewport', async ({ page }) => {
  await page.goto('/services');
  await expect.poll(() => page.locator('header img').evaluateAll(images =>
    images.length === 2 && images.every(image => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0)
  )).toBeTruthy();
  const icon = page.locator('.corner-tab-icon').first();
  await icon.scrollIntoViewIfNeeded();
  const reference = await icon.locator('use').getAttribute('href');
  expect(reference).toMatch(/^\/icons\/ui-[a-f0-9]+\.svg#[A-Za-z0-9]+$/);
  const asset = await page.request.get(reference!.split('#')[0]);
  expect(asset.status()).toBe(200);
  expect(asset.headers()['content-type']).toContain('image/svg+xml');
  await expect.poll(() => icon.evaluate(el => (el as SVGGraphicsElement).getBBox().width)).toBeGreaterThan(0);
  await expect(icon).toHaveAttribute('aria-hidden', 'true');
  let menuIcon;
  if ((page.viewportSize()?.width ?? 1920) < 1024) {
    await page.getByRole('button', { name: 'Open menu', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'Main navigation' });
    await dialog.getByRole('button', { name: 'Show Services links', exact: true }).click();
    menuIcon = dialog.locator('svg:has(use)').first();
  } else {
    const trigger = page.getByRole('button', { name: /^(Show|Hide) Services menu$/ });
    const panel = page.locator('#nav-mega');
    // Hover opens before a pointer click can toggle closed. Exercise the
    // keyboard and pointer paths separately, preserving the geometry check.
    await expect(trigger).toBeEnabled();
    await trigger.focus();
    await trigger.press('Enter');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await page.locator('header a[href="/services"]').hover();
    await expect(panel).toBeVisible();
    menuIcon = panel.locator('svg:has(use)').first();
  }
  await expect.poll(() => menuIcon.evaluate(el => (el as SVGGraphicsElement).getBBox().width)).toBeGreaterThan(0);
  await expect(menuIcon).toHaveAttribute('aria-hidden', 'true');
  if ((page.viewportSize()?.width ?? 1920) >= 1024) {
    await page.getByRole('button', { name: 'Hide Services menu', exact: true }).click();
    await expect(page.locator('#nav-mega')).toBeHidden();
  }
});

test('homepage sections work after leaving and returning through client navigation', async ({ page }) => {
  await page.goto('/');
  const initialProject = page.locator('#work details').nth(1);
  await initialProject.locator('summary').scrollIntoViewIfNeeded();
  await initialProject.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(initialProject).toHaveAttribute('open', '');
  await page.evaluate(() => { (window as Window & { navigationAudit?: string }).navigationAudit = 'kept'; });
  await page.getByRole('link', { name: /^discuss your project$/i }).click();
  await expect(page).toHaveURL('/contact');
  expect(await page.evaluate(() => (window as Window & { navigationAudit?: string }).navigationAudit)).toBe('kept');
  await page.getByRole('banner').getByRole('link', { name: 'Aarysoft Technologies — home' }).click();
  await expect(page).toHaveURL('/');
  expect(await page.evaluate(() => (window as Window & { navigationAudit?: string }).navigationAudit)).toBe('kept');
  const technology = page.locator('#technology');
  await technology.getByRole('heading', { level: 2 }).scrollIntoViewIfNeeded();
  await expect(technology.getByText('React', { exact: true })).toBeVisible();
  const project = page.locator('#work details').nth(1);
  await project.locator('summary').click();
  await expect(project).toHaveAttribute('open', '');
});

test('service decision guidance remains readable on each viewport', async ({ page }) => {
  for (const slug of ['custom-software-development', 'ai-and-automation', 'api-and-system-integration']) {
    await page.goto(`/services/${slug}`);
    await page.getByRole('link', { name: 'Sources and scope', exact: true }).click();
    const sources = page.getByRole('complementary', { name: 'Who publishes this guidance, and what supports it?' });
    await expect(sources.getByRole('heading', { level: 2 })).toBeInViewport();
    await expect(sources.getByRole('link', { name: 'Aarysoft Technologies', exact: true })).toHaveAttribute('href', '/about#editorial-approach');
    await expect(sources.locator('a[href^="https://"]')).toHaveCount(1);
    const guide = page.locator('#project-fit');
    await guide.getByRole('heading', { level: 2 }).scrollIntoViewIfNeeded();
    await expect(guide.getByText('Consider an alternative when', { exact: true })).toBeVisible();
    await expect(guide.getByRole('link', { name: 'How we describe our work' })).toHaveAttribute('href', '/about#editorial-approach');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  }
});

test('offscreen homepage sections render and remain reachable', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error' && /hydration|server rendered HTML|didn't match|did not match/i.test(message.text())) errors.push(message.text());
  });
  await page.goto('/');
  for (const id of ['technology', 'services', 'work', 'process']) {
    const section = page.locator(`main section#${id}`);
    const heading = section.getByRole('heading', { level: 2 }).first();
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeInViewport();
    await expect.poll(() => section.evaluate(el => el.getBoundingClientRect().height)).toBeGreaterThan(100);
    const link = section.getByRole('link').first();
    await link.focus();
    await expect(link).toBeFocused();
  }
  expect(errors).toEqual([]);
});

test('shared pages and long CTAs fit the viewport', async ({ page }) => {
  for (const route of ['/contact', '/careers', '/industries', '/solutions', '/about']) {
    await page.goto(route);
    await expect(page.locator('h1')).toBeVisible();
    const dimensions = await page.evaluate(() => ({ content: document.documentElement.scrollWidth, viewport: innerWidth }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
    for (const button of await page.locator('.btn-cut').all()) {
      if (!await button.isVisible()) continue;
      expect(await button.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBeTruthy();
    }
  }
});

test('mobile menu contains focus and releases the lock on resize', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 1920) >= 1024);
  await page.goto('/');
  const trigger = page.getByRole('button', { name: 'Open menu', exact: true });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Main navigation' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Close menu', exact: true }).focus();
  await page.keyboard.press('Shift+Tab');
  expect(await dialog.evaluate(el => el.contains(document.activeElement))).toBeTruthy();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('button', { name: 'Close menu', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(dialog).not.toBeVisible();
  await expect.poll(() => page.evaluate(() => document.body.style.overflow)).not.toBe('hidden');
});

test('cross-page technology anchors reach the destination and focus it', async ({ page }) => {
  await page.goto('/services');
  await page.getByRole('link', { name: 'React & Angular', exact: true }).click();
  await expect(page).toHaveURL(/\/#technology$/);
  await expect(page.locator('#technology')).toBeFocused();
  await expect(page.locator('#technology')).toHaveCSS('outline-style', 'none');
  await expect.poll(() => page.locator('#technology').evaluate(el => Math.abs(el.getBoundingClientRect().top))).toBeLessThan(220);
});

test('search deep links and reset keep URL and results aligned', async ({ page }) => {
  await page.goto('/insights?q=automation');
  await expect(page.getByRole('searchbox', { name: 'Search articles' })).toHaveValue('automation');
  await page.getByRole('button', { name: 'Clear search' }).click();
  await expect(page).not.toHaveURL(/q=automation/);
  await expect(page.getByRole('searchbox', { name: 'Search articles' })).toHaveValue('');
});

test('contact rejects a punctuation-only phone and focuses its error target', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('textbox', { name: 'Name', exact: true }).fill('Audit Example');
  await page.getByRole('textbox', { name: 'Work Email', exact: true }).fill('audit@example.com');
  await page.getByRole('textbox', { name: 'Phone optional', exact: true }).fill('-------');
  await page.getByRole('combobox', { name: 'Service', exact: true }).selectOption({ label: 'Web Development' });
  await page.getByRole('textbox', { name: 'Project Details', exact: true }).fill('A synthetic validation check that must not send an email.');
  await page.getByRole('button', { name: 'Prepare Email Enquiry' }).click();
  const error = page.getByRole('link', { name: 'Please enter a valid phone number, or leave this blank.' });
  await expect(error).toBeVisible();
  await error.click();
  await expect(page.locator('#field-phone')).toBeFocused();
  await expect(page.getByText('your enquiry is in', { exact: false })).toHaveCount(0);
});

test('server content survives blocked JavaScript and IDs are unique', async ({ browser, viewport }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport, baseURL: process.env.TEST_BASE_URL || "http://localhost:3004" });
  const page = await context.newPage();
  // This verifies SSR content, not completion of every decorative image.
  // Browsers eagerly fetch lazy images when JavaScript is disabled.
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Navigation without JavaScript' })).toBeVisible();
  await expect(page.locator('section#technology')).toContainText('React');
  await expect(page.locator('section#services')).toContainText('Custom Software');
  await expect(page.locator('section#work')).toContainText(/demonstration/i);
  // Text inside a hidden streamed segment is insufficient: the complete
  // overview must be reachable inside main without React moving it there.
  for (const id of ['technology', 'services', 'solutions', 'industries', 'work', 'process', 'ai']) {
    const heading = page.locator(`main section#${id}`).getByRole('heading', { level: 2 }).first();
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeVisible();
    await expect(heading).toBeInViewport();
  }
  const example = page.locator('main #work details').first();
  await example.locator('summary').click();
  await expect(example).toHaveAttribute('open', '');
  await expect(example.getByRole('link')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  const ids = await page.locator('[id]').evaluateAll(nodes => nodes.map(el => el.id));
  expect(new Set(ids).size).toBe(ids.length);
  await context.close();
});

test('solution photography is responsive and breadcrumb links have room to tap', async ({ page }) => {
  await page.goto('/solutions');
  const image = page.locator('img[srcset*="photography"]').first();
  await expect(image).toHaveAttribute('loading', 'lazy');
  await expect(image).toHaveAttribute('sizes', /50vw/);
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  const home = page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Home' });
  expect((await home.boundingBox())?.height).toBeGreaterThanOrEqual(24);
});
