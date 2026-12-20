import { site } from "@/lib/site-config";

export const dynamic = "force-static";

// Search, training and user-triggered fetchers have distinct purposes. All
// listed public crawlers may fetch; the separate training-use signal is kept.
const publicAgents = ["OAI-SearchBot", "GPTBot", "Claude-SearchBot", "ClaudeBot", "Claude-User", "ChatGPT-User", "Google-Extended", "PerplexityBot"];
const publicRules = ["Allow: /", "Disallow: /api/", "Allow: /api/og$", "Allow: /api/og?", "Content-Signal: search=yes, ai-train=no"];

export function GET() {
  const rules = site.indexable
    ? [
        ...publicAgents.map(agent => `User-agent: ${agent}`),
        ...publicRules,
        "",
        "User-agent: *",
        ...publicRules,
        "",
        `Sitemap: ${site.url}/sitemap.xml`,
      ]
    : ["User-agent: *", "Disallow: /", "Content-Signal: search=no, ai-train=no"];
  return new Response([...rules, ""].join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
