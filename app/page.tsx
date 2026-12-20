import { HomeContent } from "@/components/sections/HomeContent";
import { JsonLd } from "@/components/ui/JsonLd";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { site } from "@/lib/site-config";
import { services } from "@/data/services";

export const metadata = buildMetadata({
  title: `${site.name} | Custom Software Development`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: `${site.name} - Services`, url: site.url, mainEntity: { "@type": "ItemList", itemListElement: services.slice(0, 8).map((service, index) => ({ "@type": "ListItem", position: index + 1, item: serviceSchema(service.title, service.excerpt, `/services/${service.slug}`) })) } }} />
    <HomeContent />
  </>;
}
