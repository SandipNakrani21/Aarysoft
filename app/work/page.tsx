import { buildMetadata, breadcrumbSchema, listPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioBrowser } from "@/components/sections/PortfolioBrowser";
import { Section } from "@/components/ui/Section";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { portfolio } from "@/data/portfolio";
import { WorkSection } from "@/components/sections/WorkSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaSection } from "@/components/sections/CtaSection";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";

export const metadata = buildMetadata({
  title: "Our Work: Websites, Stores and Software",
  description:
    "See client websites, online stores, and CRM, inventory and HR systems from Aarysoft, a software company in Surat, with labelled demonstration platforms.",
  path: "/work",
  keywords: ["software portfolio", "website development projects", "e-commerce websites", "CRM and inventory software"],
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Work", path: "/work" }])} />
      <JsonLd data={listPageSchema("Client Work", "/work", portfolio.filter((project) => project.detail).map((project) => ({ name: project.title, path: `/work/${project.slug}` })))} />

      <PageHero
        eyebrow="Work"
        lines={["Websites, Stores", "and Business Software"]}
        description="Client projects from manufacturing, jewellery, wellness, textiles, construction and creative services, followed by clearly labelled demonstration platforms."
        breadcrumb={[{ name: "Work", href: "/work" }]}
      >
        <div className="mt-8">
          <ButtonLink href="/contact" variant="onDark" size="lg">
            Start Your Project
            <ArrowIcon />
          </ButtonLink>
        </div>
      </PageHero>

      <Section id="work">
        <div className="container-x">
          <SplitHeading
            eyebrow="Client work"
            lines={["Projects for", "Real Businesses."]}
            description="Filter by type, open a case study, or visit the live website. Private systems are described without showing the client's screens or data."
          />
          <div className="mt-10"><PortfolioBrowser /></div>
        </div>
      </Section>
      <WorkSection />
      <ProcessSection />
      <Testimonials />

      <CtaSection
        eyebrow="Your project"
        lines={["Yours Could Be", "the Next One."]}
        description="Bring us the problem before you have decided the solution. That is when we can help most."
        primary={{ label: "Start a Conversation", href: "/contact" }}
        secondary={{ label: "Explore Services", href: "/services" }}
      />
    </>
  );
}
