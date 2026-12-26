import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { getService, services } from "@/data/services";
import { contentLinks } from "@/data/content-links";
import { serviceGuidance } from "@/data/service-guidance";
import { serviceExamples } from "@/data/service-examples";
import { serviceSummaries } from "@/data/service-summaries";
import { contentRevisions } from "@/data/content-revisions";
import { site } from "@/lib/site-config";
import { posts } from "@/data/insights";
import { caseStudies } from "@/data/work";
import { portfolio } from "@/data/portfolio";
import {
  buildMetadata,
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
  serviceGuidancePageSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { splitIntoTwoLines } from "@/lib/utils";
import { techMark } from "@/lib/techIcons";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { CardHead } from "@/components/ui/CardHead";
import { Accordion } from "@/components/ui/Accordion";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CtaSection } from "@/components/sections/CtaSection";
import styles from "./ServiceContent.module.css";
import { GuidanceSources } from "@/components/sections/GuidanceSources";

type Params = { params: Promise<{ slug: string }> };

/** Pre-render every service page at build time. */
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return buildMetadata({
    title: serviceSummaries[slug]?.title ?? service.title,
    absoluteTitle: Boolean(serviceSummaries[slug]?.title),
    description: serviceSummaries[slug]?.description ?? service.hero.intro,
    path: `/services/${service.slug}`,
    keywords: [service.title.toLowerCase(), ...service.technology.map((t) => t.toLowerCase())],
  });
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const index = services.findIndex((s) => s.slug === slug);
  const next = services[(index + 1) % services.length];
  const Icon = service.icon;
  const links = contentLinks.find((item) => item.service === slug);
  const guides = posts.filter((post) => links?.articles?.includes(post.slug));
  const demo = caseStudies.find((project) => project.slug === links?.demo);
  const projects = portfolio.filter((project) => project.detail?.service === slug);
  const guidance = serviceGuidance[slug];
  const example = serviceExamples[slug];

  return (
    <>
      <JsonLd
        data={serviceSchema(service.title, service.hero.intro, `/services/${service.slug}`)}
      />
      <JsonLd data={faqSchema(service.faqs)} />
      {example && <JsonLd data={serviceGuidancePageSchema(service.title, `/services/${slug}`, contentRevisions[`/services/${slug}`], example.reference)} />}
      <JsonLd
        data={breadcrumbSchema([
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />

      <PageHero
        eyebrow="Services"
        lines={splitIntoTwoLines(service.title)}
        description={serviceSummaries[slug]?.definition ?? `${service.hero.headline} ${service.hero.intro}`}
        breadcrumb={[
          { name: "Services", href: "/services" },
          { name: service.title, href: `/services/${service.slug}` },
        ]}
      >
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-300">{service.hero.headline} {service.hero.intro}</p>
        <p className="mt-5 text-sm text-ink-300">Updated <time dateTime={contentRevisions[`/services/${slug}`]}>{contentRevisions[`/services/${slug}`]}</time> · Planning guidance from <a href="/about#editorial-approach" className="underline underline-offset-4">{site.name}</a>. <a href="#guidance-sources" className="underline underline-offset-4">Sources and scope</a></p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" prefetch={false} variant="onDark" size="lg">
            Start a Project
            <ArrowIcon />
          </ButtonLink>
          <ButtonLink href="#capabilities" variant="onDarkGhost" size="lg">
            See capabilities
          </ButtonLink>
        </div>
      </PageHero>
      {example && <GuidanceSources updated={contentRevisions[`/services/${slug}`]} reference={example.reference} />}

      {/* Problem / Solution */}
      <Section tone="surface">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-8">
            <Reveal>
              <article className="hairline h-full card-shape bg-white p-8 md:p-10">
                <span className="text-[0.8125rem] uppercase tracking-[0.16em] text-ink-500">
                  {service.problem.title}
                </span>
                <p className="mt-5 text-2xl leading-relaxed text-ink-900 md:text-3xl">
                  {service.problem.body}
                </p>
                <ul className="mt-8 space-y-3.5 border-t border-ink-100 pt-7">
                  {service.problem.points.map((point) => (
                    <li key={point} className="flex gap-3.5 text-[1.125rem] text-ink-500">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-4 shrink-0 rounded-full bg-ink-300"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>

            <Reveal delay={0.12}>
              <article
                className="dark-section relative h-full overflow-hidden cta-shape cta-shape-sharp p-8 md:p-10"
                style={{ backgroundColor: "var(--color-black)" }}
              >
                <div aria-hidden="true" className="brand-grid-dark absolute inset-0" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 soft-glow"
                  style={{ background: "var(--gradient-primary)" }}
                />

                <div className="relative">
                  <span className="text-[0.8125rem] uppercase tracking-[0.16em] text-lavender">
                    {service.solution.title}
                  </span>
                  <p className="mt-5 text-2xl leading-relaxed text-white md:text-3xl">
                    {service.solution.body}
                  </p>
                  <ul className="mt-8 space-y-3.5 border-t border-[rgba(193,184,255,0.16)] pt-7">
                    {service.solution.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3.5 text-[1.125rem] text-ink-300"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Capabilities */}
      <Section id="capabilities" className={styles.capabilities}>
        <div className="container-x">
          <SectionHeading
            eyebrow="Capabilities"
            lines={[`What does ${service.title}`, "include?"]}
            description="The specific work included, so you can see where this service starts and where it hands over."
            className="max-w-3xl"
          />

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {service.capabilities.map((cap) => (
              <li key={cap.title}>
                <div className="card-box corner-card group">
                  <CardHead
                    icon={Icon}
                    title={cap.title}
                    titleClassName="text-xl leading-tight text-ink-900"
                  />
                  <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-500">
                    {cap.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Technology */}
      <Section tone="surface" compact>
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4">
              <SectionHeading
                eyebrow="Technology"
                lines={["Which technologies", "can support this service?"]}
                as="h2"
                description="Chosen for support horizons and hiring pools, not novelty."
              />
            </div>
            {/* Small logo cards, five to a row beside the heading. */}
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:col-span-8 lg:grid-cols-5"
            >
              {service.technology.map((tech) => {
                const mark = techMark(tech);
                return (
                  <li key={tech}>
                    <div className="card-box flex h-full flex-col items-center justify-center gap-3 px-3 py-5 text-center">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_2px_8px_-2px_rgba(13,12,21,0.12)]">
                        {"logo" in mark ? (
                          <Image src={mark.logo} alt="" width={28} height={28} className="h-7 w-7 object-contain" />
                        ) : (
                          <mark.icon className="h-5 w-5 text-ink-900" strokeWidth={1.6} aria-hidden="true" />
                        )}
                      </span>
                      <span className="text-[0.9375rem] font-medium leading-snug text-ink-900">{tech}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Section>

      <ProcessSection />

      {/* Benefits */}
      <Section className={styles.benefits}>
        <div className="container-x">
          <SectionHeading
            eyebrow="Benefits"
            lines={["What should the", "delivery achieve?"]}
            description="Use these as goals to validate against your requirements, baseline and agreed acceptance checks. They are not guaranteed results or evidence of past client outcomes."
            className="max-w-3xl"
          />

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {service.benefits.map((benefit) => (
              <li key={benefit.title}>
                <div className="card-box p-7">
                  <span
                    aria-hidden="true"
                    className="block h-1 w-10 rounded-full"
                    style={{ background: "var(--gradient-primary)" }}
                  />
                  <h3 className="mt-6 font-display text-xl tracking-[-0.02em] text-ink-900">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-[1.125rem] leading-relaxed text-ink-500">
                    {benefit.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {guidance && <Section id="project-fit" tone="surface" compact>
        <div className="container-x max-w-5xl">
          <h2 className="fluid-h3 text-ink-900">Is {service.title} right for your project?</h2>
          <dl className="mt-6 grid gap-6 md:grid-cols-2">
            {[
              ["A good fit when", guidance.fit],
              ["Consider an alternative when", guidance.alternative],
              ["Bring to discovery", guidance.discovery],
              ["Agree how success will be tested", guidance.acceptance],
            ].map(([label, text]) => <div key={label} className="border-t border-ink-200 pt-4">
              <dt className="text-xl font-semibold text-ink-900">{label}</dt>
              <dd className="mt-3 text-lg leading-relaxed text-ink-700">{text}</dd>
            </div>)}
          </dl>
          <p className="mt-6 text-base leading-relaxed text-ink-500">Planning guidance from {site.name}. Scope, cost and acceptance criteria depend on your requirements; these examples are not measured client outcomes. <Link href="/about#editorial-approach" className="underline underline-offset-4">How we describe our work</Link>.</p>
          {example && <article className="mt-10 border-t border-ink-200 pt-8" aria-label="Illustrative planning example">
            <h3 className="text-2xl font-semibold text-ink-900">{example.title}</h3>
            <p className="mt-3 text-base text-ink-500">Illustrative planning example, not a client case study or a reported outcome.</p>
            <dl className="mt-6 space-y-5">
              {[["Starting point", example.context], ["Proposed approach", example.approach], ["Acceptance checks", example.validation], ["Handover", example.handover]].map(([label, text]) => <div key={label}>
                <dt className="text-lg font-semibold text-ink-900">{label}</dt>
                <dd className="mt-2 text-lg leading-relaxed text-ink-700">{text}</dd>
              </div>)}
            </dl>
            <p className="mt-6 text-base leading-relaxed text-ink-700">Primary technical reference: <a href={example.reference.href} className="underline underline-offset-4">{example.reference.title}</a>. This reference explains relevant engineering principles; it is not an endorsement of {site.shortName}.</p>
          </article>}
        </div>
      </Section>}

      {/* FAQ */}
      <Section tone="surface" id="faq">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <SectionHeading
                  eyebrow="FAQ"
                  lines={["Common", "Questions."]}
                  narrow
                  description="If yours is not here, ask us directly."
                />
                <ButtonLink href="/contact" variant="secondary" className="mt-8">
                  Ask a question
                  <ArrowIcon />
                </ButtonLink>
              </div>
            </div>

            <Reveal delay={0.1} className="lg:col-span-8">
              <Accordion items={service.faqs} />
            </Reveal>
          </div>
        </div>
      </Section>

      <Section compact>
        <div className="container-x">
          <h2 className="fluid-h3 text-ink-900">{projects.length > 0 ? "Client work, guides and demonstrations" : "Guides and demonstrations"}</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-lg text-ink-700">
            {projects.map((project) => (
              <li key={project.slug}><Link className="underline underline-offset-4" href={`/work/${project.slug}`}>{project.title}</Link></li>
            ))}
            {guides.map((guide) => (
              <li key={guide.slug}><Link className="underline underline-offset-4" href={`/insights/${guide.slug}`}>{guide.title}</Link></li>
            ))}
            {demo && (
              <li><Link className="underline underline-offset-4" href={`/work/${demo.slug}`}>{demo.title} demonstration</Link></li>
            )}
            <li><Link className="underline underline-offset-4" href="/solutions">Business software solutions</Link></li>
            <li><Link className="underline underline-offset-4" href="/industries">Software by industry</Link></li>
          </ul>
        </div>
      </Section>

      {/* Next service */}
      <Section compact>
        <div className="container-x">
          <Reveal>
            <Link
              href={`/services/${next.slug}`}
              className="group flex flex-wrap items-center justify-between gap-6 card-shape border border-ink-200 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-ink-900 hover:shadow-lg md:p-10"
            >
              <span>
                <span className="text-[0.8125rem] uppercase tracking-[0.16em] text-ink-500">
                  Next service
                </span>
                <span className="fluid-h3 mt-2.5 block text-ink-900">{next.title}</span>
              </span>
              <ArrowRight
                className="h-6 w-6 text-ink-900 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
      </Section>

      <CtaSection
        eyebrow="Get started"
        lines={["Ready to Talk", "About Your Project?"]}
        description={`Tell us what you are trying to achieve with ${service.title.toLowerCase()} and we will come back with a clear view of scope and approach.`}
        primary={{ label: "Start a Conversation", href: "/contact" }}
        secondary={{ label: "All Services", href: "/services" }}
      />
    </>
  );
}
