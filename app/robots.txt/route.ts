import { site } from "@/lib/site-config";

export const dynamic = "force-static";

export function GET() {
  const rules = site.indexable
    ? [
        "User-agent: *",
        "Allow: /",
        "Disallow: /api/",
        "Allow: /api/og$",
        "Allow: /api/og?",
        "Content-Signal: search=yes, ai-train=no",
        "",
        `Sitemap: ${site.url}/sitemap.xml`,
      ]
    : ["User-agent: *", "Disallow: /", "Content-Signal: search=no, ai-train=no"];
  return new Response([...rules, ""].join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
