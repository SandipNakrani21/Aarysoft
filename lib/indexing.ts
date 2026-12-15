import { site } from "@/lib/site-config";

export const indexableStaticPaths = ["/", "/about", "/contact", "/industries", "/services", "/solutions"] as const;

// Add a route here after its content is approved for public search.
const indexablePaths = new Set<string>([
  ...indexableStaticPaths,
  "/services/custom-software-development",
  "/services/web-development",
  "/services/mobile-app-development",
  "/services/ai-and-automation",
  "/services/ui-ux-design",
  "/services/cloud-and-devops",
  "/services/erp-and-crm",
  "/services/api-and-system-integration",
]);

export function isIndexablePath(path: string) {
  return site.indexable && indexablePaths.has(path);
}

export function canonicalUrl(path: string) {
  return new URL(path, site.url).href;
}
