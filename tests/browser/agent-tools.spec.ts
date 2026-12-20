import { expect, test } from "@playwright/test";

test("registers read-only WebMCP tools on supported browsers", async ({ page }) => {
  await page.addInitScript(() => {
    const registered = new Map<string, { name: string; execute: () => Promise<string> }>();
    Object.defineProperty(document, "modelContext", { configurable: true, value: {
      registerTool(tool: { name: string; execute: () => Promise<string> }) { registered.set(tool.name, tool); },
      unregisterTool(name: string) { registered.delete(name); },
      registered,
    } });
  });
  await page.goto("/");
  const tools = () => page.evaluate(() => {
    const documentWithTools = document as Document & { modelContext: { registered: Map<string, unknown> } };
    return [...documentWithTools.modelContext.registered.keys()];
  });
  await expect.poll(tools).toEqual(["read_aarysoft_homepage", "discover_aarysoft_resources"]);
  const result = await page.evaluate(async () => {
    const context = (document as Document & { modelContext: { registered: Map<string, { execute: () => Promise<string> }> } }).modelContext;
    return context.registered.get("read_aarysoft_homepage")!.execute();
  });
  expect(result).toContain("# Aarysoft Technologies");
});

test("registers tools on the legacy navigator surface even when Next hydration cannot load", async ({ page }) => {
  await page.route('**/_next/static/**/*.js*', route => route.abort());
  await page.addInitScript(() => {
    const registered = new Map<string, { execute: () => Promise<string> }>();
    Object.defineProperty(document, 'modelContext', { configurable: true, value: undefined });
    Object.defineProperty(navigator, 'modelContext', { configurable: true, value: {
      registerTool(tool: { name: string; execute: () => Promise<string> }) { registered.set(tool.name, tool); return Promise.resolve(); },
      registered,
    } });
  });
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await expect.poll(() => page.evaluate(() => [...(navigator as Navigator & { modelContext: { registered: Map<string, unknown> } }).modelContext.registered.keys()])).toEqual(['read_aarysoft_homepage', 'discover_aarysoft_resources']);
  const result = await page.evaluate(async () => (navigator as Navigator & { modelContext: { registered: Map<string, { execute: () => Promise<string> }> } }).modelContext.registered.get('discover_aarysoft_resources')!.execute());
  expect(result).toContain('/services');
});

test('tool execution honors cancellation and returns actionable HTTP errors', async ({ page }) => {
  await page.addInitScript(() => {
    const registered = new Map<string, unknown>();
    Object.defineProperty(document, 'modelContext', { configurable: true, value: {
      registerTool(tool: { name: string }, options: { signal: AbortSignal }) {
        registered.set(tool.name, tool);
        options.signal.addEventListener('abort', () => registered.delete(tool.name));
        return Promise.resolve();
      }, registered,
    } });
  });
  await page.goto('/');
  await expect.poll(() => page.evaluate(() => (document as Document & { modelContext: { registered: Map<string, unknown> } }).modelContext.registered.size)).toBe(2);
  const cancelled = await page.evaluate(async () => {
    const context = (document as Document & { modelContext: { registered: Map<string, { execute: (input: object, options: { signal: AbortSignal }) => Promise<unknown> }> } }).modelContext;
    const controller = new AbortController(); controller.abort();
    try { await context.registered.get('read_aarysoft_homepage')!.execute({}, { signal: controller.signal }); return false; }
    catch (error) { return (error as Error).name === 'AbortError'; }
  });
  expect(cancelled).toBe(true);
  await page.route('**/index.md', route => route.fulfill({ status: 503, body: 'Unavailable' }));
  const result = await page.evaluate(async () => {
    const context = (document as Document & { modelContext: { registered: Map<string, { execute: () => Promise<unknown> }> } }).modelContext;
    return context.registered.get('read_aarysoft_homepage')!.execute();
  });
  expect(result).toEqual({ error: 'Public resource unavailable', status: 503 });
});
