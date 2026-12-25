import Link from "next/link";
import { services } from "@/data/services";
import { buildMetadata, breadcrumbSchema, listPageSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup, RevealItem } from "@/components/ui/RevealGroup";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { CardHead } from "@/components/ui/CardHead";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TechStack } from "@/components/sections/TechStack";
import { CtaSection } from "@/components/sections/CtaSection";
import { ProjectFitGuide } from "@/components/sections/ProjectFitGuide";

export const metadata = buildMetadata({
  title: "Software Development Services in Surat, India | Aarysoft",
  absoluteTitle: true,
  description:
    "Custom software, web and mobile development, AI and automation, UI/UX design, cloud and DevOps, ERP and CRM, and system integration from Aarysoft Technologies.",
  path: "/services",
  keywords: [
    "software development services",
    "web development",
    "mobile app development",
    "AI automation",
    "cloud DevOps",
    "ERP CRM development",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Services", path: "/services" }])} />
      <JsonLd data={listPageSchema("Software development services", "/services", services.map(({ title, slug }) => ({ name: title, path: `/services/${slug}` })))} />

      <PageHero
        eyebrow="Services"
        lines={["Software Development", "and Engineering Services"]}
        description="Aarysoft builds custom software, web and mobile apps, AI workflows and cloud infrastructure. Choose a service for the outcome you need, from a focused integration to a complete platform."
        breadcrumb={[{ name: "Services", href: "/services" }]}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" variant="onDark" size="lg">
            Start a Project
            <ArrowIcon />
          </ButtonLink>
          <ButtonLink href="#all-services" variant="onDarkGhost" size="lg">
            Browse services
          </ButtonLink>
        </div>
      </PageHero>

      {/*
       * The practice index.
       *
       * Written as a card mosaic rather than rows: laid out as a table it
       * read like a CRM listing, because every entry shared the same
       * columns and rules. Here each practice is its own tile, with the
       * number set oversized behind the content so the eye moves down the
       * grid instead of across a ledger.
       */}
      <Section id="all-services" compact>
        <div className="container-x">
          <SectionHeading
            eyebrow="Practice areas"
            lines={["Eight Practices,", "One Delivery Standard."]}
            description="Each one is a team we staff and a standard we hold, not a line on a capability list."
            className="max-w-3xl"
          />

          <RevealGroup
            as="ul"
            stagger={0.06}
            className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {services.map((service) => {
              return (
                <RevealItem as="li" key={service.slug} className="h-full">
                  <Link
                    href={`/services/${service.slug}`}
                    className="card-box corner-card group flex h-full flex-col"
                  >
                    {/*
                      Oversized numeral, set back so it reads as texture. It is
                      clipped by its own layer, so the card needs no overflow
                      clipping and the corner tab can sit over the border.
                    */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden [border-radius:inherit]"
                    >
                      <span className="pointer-events-none absolute -right-2 -top-6 font-display text-[7rem] font-semibold leading-none tracking-[-0.05em] text-ink-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:text-ink-200">
                        {service.number}
                      </span>
                    </span>

                    <CardHead
                      icon={service.icon}
                      title={service.title}
                      as="h2"
                      className="relative"
                      titleClassName="text-2xl leading-tight text-ink-900"
                    />

                    <p className="relative mt-3 text-[1.125rem] leading-relaxed text-ink-500">
                      {service.excerpt}
                    </p>

                    <span className="relative mt-7 inline-flex items-center gap-1.5 text-[1.0625rem] font-medium text-ink-900">
                      View service
                      <ArrowIcon className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </Section>

      <Section tone="surface">
        <div className="container-x">
          <SectionHeading
            eyebrow="Engagement models"
            lines={["Three Ways to", "Work With Us."]}
            description="Scope and commercial structure follow the problem, not a fixed template."
            className="max-w-3xl"
          />

          <RevealGroup as="ul" stagger={0.08} className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Fixed-scope project",
                body: "A defined outcome, an agreed price and a clear delivery date. Best when requirements are well understood.",
                fit: "Best for: a first release or a bounded rebuild",
              },
              {
                title: "Dedicated team",
                body: "An engineering team working to your roadmap, with your ceremonies, on a monthly basis.",
                fit: "Best for: continuous product development",
              },
              {
                title: "Advisory & audit",
                body: "An architecture, performance or security review with a prioritised, costed remediation plan.",
                fit: "Best for: assessing an existing system",
              },
            ].map((model) => (
              <RevealItem as="li" key={model.title}>
                <article className="card-box flex flex-col p-8">
                  <h3 className="fluid-h3 text-ink-900">{model.title}</h3>
                  <p className="mt-4 flex-1 text-[1.125rem] leading-relaxed text-ink-500">
                    {model.body}
                  </p>
                  <p className="mt-6 border-t border-ink-100 pt-5 text-[0.875rem] text-ink-500">
                    {model.fit}
                  </p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.15}>
            <p className="mt-8 max-w-[62ch] text-[1.125rem] text-ink-500">
              Not sure which fits? Describe the problem and we will tell you which
              model we would recommend, including when that is the smallest one.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section compact id="choosing-a-service">
        <div className="container-x max-w-4xl">
          <h2 className="fluid-h3 text-ink-900">How do I choose a software development service?</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-700">
            Start with one business workflow, the people who use it, and a result you can measure.
            The starting service depends on what prevents that result today.
          </p>
          <ProjectFitGuide />
          <div className="mt-6 overflow-x-auto rounded-xl border border-ink-200">
            <table className="w-full min-w-[36rem] border-collapse text-left text-base leading-relaxed text-ink-700">
              <caption className="p-4 text-left font-semibold text-ink-900">Compare the starting approaches before choosing a custom build</caption>
              <thead className="bg-surface"><tr>
                <th scope="col" className="border-t border-ink-200 p-4">Approach</th>
                <th scope="col" className="border-t border-ink-200 p-4">When to consider it</th>
                <th scope="col" className="border-t border-ink-200 p-4">What to check first</th>
              </tr></thead>
              <tbody>
                <tr><th scope="row" className="border-t border-ink-200 p-4 align-top font-semibold">Configure an existing product</th><td className="border-t border-ink-200 p-4 align-top">An available product already covers the important workflow.</td><td className="border-t border-ink-200 p-4 align-top">Compare configuration, licensing, integration and support before replacing it.</td></tr>
                <tr><th scope="row" className="border-t border-ink-200 p-4 align-top">Integrate existing systems</th><td className="border-t border-ink-200 p-4 align-top">The applications work, but teams re-enter data between them.</td><td className="border-t border-ink-200 p-4 align-top">Agree on record ownership, permissions, retries and reconciliation.</td></tr>
                <tr><th scope="row" className="border-t border-ink-200 p-4 align-top">Build a custom application</th><td className="border-t border-ink-200 p-4 align-top">An important workflow cannot be adequately supported by existing products.</td><td className="border-t border-ink-200 p-4 align-top">Define a bounded first release, acceptance tasks and a support owner.</td></tr>
              </tbody>
            </table>
          </div>
          <dl className="mt-6 space-y-5 text-lg text-ink-700">
            <div>
              <dt className="font-semibold text-ink-900">Existing systems need to share data</dt>
              <dd className="mt-1">Start with <Link className="underline underline-offset-4" href="/services/api-and-system-integration">API and system integration</Link>. Identify which system owns each record, then define how failed transfers will be retried or reconciled.</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink-900">Your workflow needs a dedicated application</dt>
              <dd className="mt-1">Start with <Link className="underline underline-offset-4" href="/services/custom-software-development">custom software development</Link>. Agree on the smallest workflow you can release and the criteria for accepting it.</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink-900">A repetitive process is slowing the team down</dt>
              <dd className="mt-1">Start with <Link className="underline underline-offset-4" href="/services/ai-and-automation">AI and automation</Link>. Measure the current manual effort and define where a person needs to review exceptions.</dd>
            </div>
          </dl>
        </div>
      </Section>

      <ProcessSection />
      <TechStack directory />

      <CtaSection
        eyebrow="Next step"
        lines={["Tell Us What", "You Need to Build."]}
        description="Send a short brief and we will come back with an honest view of scope, approach and where the risks are."
        primary={{ label: "Start a Project", href: "/contact" }}
        secondary={{ label: "See Our Work", href: "/work" }}
      />
    </>
  );
}
