"use client";

import { useEffect } from "react";

type ModelContext = {
  registerTool(tool: { name: string; description: string; inputSchema: { type: "object"; properties: object }; annotations: { readOnlyHint: boolean }; execute: () => Promise<string> }, options?: { signal: AbortSignal }): unknown;
  unregisterTool?: (name: string) => void;
};

export function AgentTools() {
  useEffect(() => {
    const context = (document as Document & { modelContext?: ModelContext }).modelContext ?? (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!context) return;
    const controller = new AbortController();
    const tools = [
      { name: "read_aarysoft_homepage", description: "Read the public company overview and contact details in Markdown.", path: "/index.md" },
      { name: "discover_aarysoft_resources", description: "Discover public service pages and agent resources.", path: "/llms.txt" },
    ];
    for (const { name, description, path } of tools) {
      try {
        const registration = context.registerTool({ name, description, inputSchema: { type: "object", properties: {} }, annotations: { readOnlyHint: true }, execute: async () => {
          const response = await fetch(path);
          if (!response.ok) throw new Error("Public resource unavailable");
          return response.text();
        } }, { signal: controller.signal });
        void Promise.resolve(registration).catch(() => {});
      } catch { /* Browsers without the matching experimental API remain usable. */ }
    }
    return () => {
      controller.abort();
      for (const { name } of tools) { try { context.unregisterTool?.(name); } catch { /* Already removed by the abort signal. */ } }
    };
  }, []);
  return null;
}
