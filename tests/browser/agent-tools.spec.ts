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
