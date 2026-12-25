import type { MetadataRoute } from "next";
import { canonicalUrl, indexablePaths, isIndexablePath } from "@/lib/indexing";
import { contentRevisions } from "@/data/content-revisions";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.filter(isIndexablePath).map((path) => {
    const lastModified = contentRevisions[path];
    if (!lastModified) throw new Error(`Missing content revision for sitemap URL: ${path}`);
    return { url: canonicalUrl(path), lastModified };
  });
}
