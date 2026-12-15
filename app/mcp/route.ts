import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { agentServices, companyInfo, homepageMarkdown } from "@/lib/agent-content";
import { site } from "@/lib/site-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== site.url && origin !== new URL(request.url).origin) {
    return new Response("Forbidden origin", { status: 403 });
  }
  const server = new McpServer({ name: "aarysoft-public-information", version: "1.0.0" });
  const annotations = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };
  server.registerTool("get_company_info", { description: "Read Aarysoft's public business and contact information.", inputSchema: {}, annotations }, async () => ({ content: [{ type: "text", text: JSON.stringify(companyInfo()) }] }));
  server.registerTool("list_services", { description: "List Aarysoft services with summaries and links.", inputSchema: {}, annotations }, async () => ({ content: [{ type: "text", text: JSON.stringify(agentServices()) }] }));
  server.registerTool("read_homepage", { description: "Read the concise Markdown homepage representation.", inputSchema: {}, annotations }, async () => ({ content: [{ type: "text", text: homepageMarkdown() }] }));
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true, maxRequestBodySize: 16_384 });
  try {
    await server.connect(transport);
    return await transport.handleRequest(request);
  } finally {
    await server.close();
  }
}

export function GET() {
  return new Response(null, { status: 405, headers: { Allow: "POST" } });
}
