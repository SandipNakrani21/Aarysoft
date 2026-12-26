import type { Metadata } from "next";
import { site } from "@/data/site";
import { brandLogo } from "@/lib/brand-logo";
import { serviceNames } from "@/data/service-options";
import { canonicalUrl, isIndexablePath } from "@/lib/indexing";

const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;
// Delivery markets, not claims of offices or local registration abroad.
const deliveryAreas = ["India", ...site.internationalTeams].map(name => ({ "@type": "Country", name }));

const shareImage = `${site.url}/aarysoft-social-preview.png`;
const shareImageAlt = `${site.name} — Digital Engineering & Product Development`;

type SeoInput = {
  title: string;
  description: string;
  /** Path beginning with a slash, e.g. "/services". */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
  /** Skip the site-name suffix for titles that already include it. */
  absoluteTitle?: boolean;
};

/**
 * Builds a complete metadata object: canonical URL, Open Graph and Twitter
 * cards. Every page composes its metadata through this helper so the shape
 * stays consistent.
 */
export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  keywords,
  absoluteTitle = false,
}: SeoInput): Metadata {
  const url = canonicalUrl(path);
  const indexable = isIndexablePath(path);
  const ogTitle = absoluteTitle ? title : `${title} | ${site.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url },
    robots: {
      index: indexable,
      follow: site.indexable,
      ...(indexable && {
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      }),
    },
    openGraph: {
      title: ogTitle,
      description,
      url,
      siteName: site.name,
      locale: site.locale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [{ url: shareImage, width: 1200, height: 630, alt: shareImageAlt, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [{ url: shareImage, alt: shareImageAlt }],
    },
  };
}

/* ------------------------------------------------------------------ */
/* Structured data                                                     */
/* ------------------------------------------------------------------ */

export function organizationSchema() {
  const directoryProfiles = (process.env.NEXT_PUBLIC_DIRECTORY_PROFILE_URLS || "").split(",").flatMap(value => {
    try { const url = new URL(value.trim()); return url.protocol === "https:" && !url.username && !url.password && url.pathname !== "/" ? [url.href] : []; }
    catch { return []; }
  });
  const profiles = [...new Set([...site.social.filter(({ icon }) => icon !== "whatsapp").map(({ href }) => href), ...directoryProfiles])];
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    slogan: site.tagline,
    description: site.description,
    foundingDate: String(site.founded),
    logo: { "@type": "ImageObject", url: `${site.url}${brandLogo.mark}`, width: 512, height: 512 },
    image: shareImage,
    email: site.contact.email,
    telephone: site.contact.phoneHref,
    areaServed: deliveryAreas,
    knowsAbout: serviceNames,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software development services",
      itemListElement: serviceNames.map(name => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
    publishingPrinciples: `${canonicalUrl("/about")}#editorial-approach`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: site.contact.phoneHref,
      email: site.contact.email,
      url: canonicalUrl("/contact"),
      areaServed: deliveryAreas,
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        ...site.contact.enquirySchedule,
      },
    },
    address: {
      "@type": "PostalAddress",
      ...site.contact.address,
    },
    ...(profiles.length > 0 && { sameAs: profiles }),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    publisher: { "@id": organizationId },
    inLanguage: "en",
  };
}

export function organizationPageSchema(type: "AboutPage" | "ContactPage", name: string, path: string) {
  const url = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    name,
    url,
    inLanguage: "en",
    mainEntity: { "@id": organizationId },
    isPartOf: { "@id": websiteId },
  };
}

/** A directory page and the pages it lists, in their visible order. */
export function listPageSchema(name: string, path: string, items: { name: string; path: string }[]) {
  const url = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    name,
    url,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, url: canonicalUrl(item.path) })),
    },
  };
}

/** A client project page. States only the project, its client and its publisher. */
export function projectSchema({ name, description, path, client, url, image }: { name: string; description: string; path: string; client: string; url?: string; image?: string }) {
  const page = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${page}#webpage`,
    name,
    description,
    url: page,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
    ...(image && { primaryImageOfPage: { "@type": "ImageObject", url: canonicalUrl(image) } }),
    mainEntity: {
      "@type": "CreativeWork",
      name,
      creator: { "@id": organizationId },
      about: { "@type": "Organization", name: client, ...(url && { url }) },
    },
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl(path)}#service`,
    name,
    description,
    url: canonicalUrl(path),
    mainEntityOfPage: { "@id": `${canonicalUrl(path)}#webpage` },
    provider: { "@id": organizationId },
    areaServed: deliveryAreas,
  };
}

/** Attribute guidance to its actual organizational publisher, without a Person
 * or expert-review claim. Citations mirror the source visible on the page. */
export function serviceGuidancePageSchema(name: string, path: string, modified: string, reference: { title: string; href: string }) {
  const url = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    name,
    url,
    inLanguage: "en",
    dateModified: modified,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": `${url}#service` },
    citation: [{ "@type": "CreativeWork", name: reference.title, url: reference.href }],
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function articleSchema(post: {
  title: string;
  excerpt: string;
  date: string;
  author: string;
  slug: string;
  category: string;
  wordCount: number;
  readingTime: number;
  references?: { label: string; href: string }[];
  updated?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${site.url}/insights/${post.slug}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    ...(post.updated ? { dateModified: post.updated } : {}),
    image: [shareImage],
    inLanguage: "en",
    articleSection: post.category,
    keywords: [post.category],
    wordCount: post.wordCount,
    timeRequired: `PT${post.readingTime}M`,
    author: { "@type": "Organization", "@id": `${site.url}/#editorial`, name: post.author, url: `${site.url}/about#editorial-approach`, parentOrganization: { "@id": organizationId } },
    publisher: { "@id": organizationId },
    mainEntityOfPage: `${site.url}/insights/${post.slug}`,
    isPartOf: { "@id": websiteId },
    ...(post.references?.length ? { citation: post.references.map(reference => reference.href) } : {}),
  };
}
