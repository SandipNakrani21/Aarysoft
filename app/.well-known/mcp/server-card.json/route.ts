import { site } from "@/lib/site-config";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    name: "aarysoft-public-information",
    version: "1.0.0",
    description: "Read-only public company information, services and homepage content.",
    protocolVersion: "2025-11-25",
    serverInfo: { name: "aarysoft-public-information", version: "1.0.0" },
    transport: { type: "streamable-http", endpoint: `${site.url}/mcp` },
    capabilities: { tools: {} },
  });
}
