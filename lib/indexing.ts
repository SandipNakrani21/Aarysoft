import { site } from "@/lib/site-config";

// Add a route here after its content is approved for public search.
export const indexablePaths = [
  "/", "/about", "/contact", "/industries", "/services", "/solutions", "/insights",
  "/services/custom-software-development",
  "/services/web-development",
  "/services/mobile-app-development",
  "/services/ai-and-automation",
  "/services/ui-ux-design",
  "/services/cloud-and-devops",
  "/services/erp-and-crm",
  "/services/api-and-system-integration",
  "/insights/choosing-build-versus-buy",
  "/insights/where-to-start-with-ai",
  "/insights/core-web-vitals-are-an-engineering-problem",
  "/insights/design-systems-that-survive",
  "/insights/modernising-legacy-without-a-rewrite",
  "/insights/cloud-cost-is-an-architecture-decision",
  "/insights/integration-failures-should-be-loud",
  "/work", "/work/vaegi-nutra", "/work/92five-jewels", "/work/earthvya",
];
const indexable = new Set(indexablePaths);

export function isIndexablePath(path: string) {
  return site.indexable && indexable.has(path);
}

export function canonicalUrl(path: string) {
  return new URL(path, site.url).href;
}
