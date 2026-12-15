import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { canonicalUrl, indexableStaticPaths, isIndexablePath } from "@/lib/indexing";

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePaths = services.map(({ slug }) => `/services/${slug}`);
  return [...indexableStaticPaths, ...servicePaths]
    .filter(isIndexablePath)
    .map((path) => ({ url: canonicalUrl(path) }));
}
