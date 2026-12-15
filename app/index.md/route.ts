import { homepageMarkdown } from "@/lib/agent-content";
import { site } from "@/lib/site-config";

export const dynamic = "force-static";

export function GET() {
  return new Response(homepageMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      ...(site.indexable && { "X-Robots-Tag": "noindex" }),
    },
  });
}
