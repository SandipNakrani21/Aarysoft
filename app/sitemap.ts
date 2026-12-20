import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { canonicalUrl, indexableStaticPaths, isIndexablePath } from "@/lib/indexing";
import { contentRevisions } from "@/data/content-revisions";

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePaths = services.map(({ slug }) => `/services/${slug}`);
  return [...indexableStaticPaths, ...servicePaths]
    .filter(isIndexablePath)
    .map((path) => {
      const lastModified = contentRevisions[path];
      if (!lastModified) throw new Error(`Missing content revision for sitemap URL: ${path}`);
      return { url: canonicalUrl(path), lastModified };
    });
}
