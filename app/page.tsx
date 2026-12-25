import { HomeContent } from "@/components/sections/HomeContent";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { homepageContent } from "@/data/homepage-content";
import { site } from "@/lib/site-config";
import { services } from "@/data/services";

export const metadata = buildMetadata({
  title: `Software Development Company in Surat, India | ${site.shortName}`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return <>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${site.name} - Services`,
      "@id": `${site.url}/#webpage`,
      url: site.url,
      inLanguage: "en",
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        // Detail pages carry the full Service description and delivery scope.
        // The homepage directory identifies those same services without
        // repeating their complete schema in both HTML and the RSC payload.
        itemListElement: services.slice(0, 8).map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@type": "Service", name: service.title, url: new URL(`/services/${service.slug}`, site.url).href },
        })),
      },
    }} />
    <JsonLd data={faqSchema(homepageContent.faqs)} />
    <HomeContent />
  </>;
}
