import { expect, test } from "@playwright/test";
import { productionOrigin } from "../../config/production-origin.mjs";

test("consent is visible before hydration and saved choices never flash", async ({ browser, viewport }) => {
  for (const saved of [null, "declined", "accepted"]) {
    const context = await browser.newContext({ viewport, baseURL: process.env.TEST_BASE_URL || "http://localhost:3004" });
    try {
      if (saved) await context.addInitScript(value => localStorage.setItem("aarysoft-analytics-consent-v1", value), saved);
      // Prove the head/SSR behavior without relying on React mounting it later.
      await context.route("**/_next/static/chunks/**", route => route.abort());
      const analyticsRequests: string[] = [];
      await context.route("https://**/*", route => { analyticsRequests.push(route.request().url()); return route.abort(); });
      const page = await context.newPage();
      await page.goto("/contact", { waitUntil: "domcontentloaded" });
      const settings = page.getByRole("button", { name: "Cookie settings" });
      test.skip(await settings.count() === 0, "This build has no analytics configuration");
      const notice = page.locator("#cookie-notice");
      await expect(notice).toHaveCount(1);
      if (saved) {
        await expect(notice).toBeHidden();
      } else {
        await expect(notice).toBeVisible();
        await expect(notice).toBeInViewport();
        await expect(notice.getByRole("button", { name: "Allow analytics" })).toBeDisabled();
        await expect(notice.getByRole("button", { name: "Decline", exact: true })).toBeDisabled();
      }
      await expect(page.locator("#aarysoft-ga4")).toHaveCount(0);
      expect(analyticsRequests).toEqual([]);
    } finally {
      await context.close();
    }
  }
});

test("GA4 loads after opt-in and stops when consent is withdrawn", async ({ page }) => {
  const tagRequests: string[] = [];
  const base = process.env.TEST_BASE_URL || "http://localhost:3004";
  await page.route("https://**/*", async (route) => {
    const url = new URL(route.request().url());
    // Analytics runs only on the public origin, so serve this build from it.
    if (url.origin === productionOrigin) {
      if (new URL(base).origin === productionOrigin) await route.continue();
      else await route.fulfill({ response: await route.fetch({ url: base + url.pathname + url.search }) });
      return;
    }
    if (url.origin !== "https://www.googletagmanager.com" || url.pathname !== "/gtag/js") {
      await route.abort();
      return;
    }
    tagRequests.push(url.searchParams.get("id") ?? "");
    await route.fulfill({ contentType: "text/javascript", body: "window.__analyticsTestLoaded = true;" });
  });

  await page.goto(productionOrigin + "/contact");
  const settings = page.getByRole("button", { name: "Cookie settings" });
  test.skip(await settings.count() === 0, "This build has no analytics configuration");
  const notice = page.getByRole("region", { name: "Analytics cookies" });
  await expect(notice).toBeVisible();
  await expect(notice).toBeInViewport();
  expect(await page.evaluate(() => scrollY)).toBe(0);
  expect(tagRequests).toEqual([]);

  await notice.getByRole("button", { name: "Decline" }).click();
  await page.reload();
  await settings.click();
  expect(tagRequests).toEqual([]);
  await expect(page.locator("#aarysoft-ga4")).toHaveCount(0);

  await notice.getByRole("button", { name: "Allow analytics" }).click();
  await expect.poll(() => tagRequests.length).toBe(1);
  const [measurementId] = tagRequests;
  expect(measurementId).toMatch(/^G-[A-Z0-9]+$/);
  const queue = await page.evaluate(() => window.dataLayer?.map(entry => Array.from(entry as ArrayLike<unknown>)));
  expect(queue?.[0]).toEqual(["consent", "default", {
    analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  }]);
  expect(queue?.[1]).toEqual(["consent", "update", { analytics_storage: "granted" }]);
  expect(queue?.[3]).toEqual(["config", measurementId, {
    allow_google_signals: false, allow_ad_personalization_signals: false,
  }]);

  await settings.click();
  await notice.getByRole("button", { name: "Decline" }).click();
  expect(await page.evaluate(id => window[`ga-disable-${id}`], measurementId)).toBe(true);
  await page.reload();
  await expect(page.locator("#aarysoft-ga4")).toHaveCount(0);
  expect(tagRequests).toEqual([measurementId]);
  // Background page files may still be loading through the route.
  await page.unrouteAll({ behavior: "ignoreErrors" });
});

test("accepting analytics away from the public site sends nothing to Google", async ({ page, baseURL }) => {
  test.skip(new URL(baseURL!).origin === productionOrigin, "This is the public site");
  const external: string[] = [];
  await page.route("https://**/*", route => { external.push(route.request().url()); return route.abort(); });
  await page.goto("/contact");
  const settings = page.getByRole("button", { name: "Cookie settings" });
  test.skip(await settings.count() === 0, "This build has no analytics configuration");
  const notice = page.getByRole("region", { name: "Analytics cookies" });
  await notice.getByRole("button", { name: "Allow analytics" }).click();
  await expect(notice).toHaveCount(0);
  await page.reload();
  await expect(settings).toBeEnabled();
  await expect(page.locator("#aarysoft-ga4")).toHaveCount(0);
  expect(await page.evaluate(() => window.dataLayer)).toBeUndefined();
  expect(external).toEqual([]);
});
