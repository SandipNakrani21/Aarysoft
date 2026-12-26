import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { portfolio, portfolioImage, portfolioImageAlt, type PortfolioProject } from "@/data/portfolio";
import { getService } from "@/data/services";
import { breadcrumbSchema, projectSchema } from "@/lib/seo";
import { formatDate, splitIntoTwoLines } from "@/lib/utils";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { RevealGroup, RevealItem } from "@/components/ui/RevealGroup";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";

const label = "text-[0.8125rem] uppercase tracking-[0.16em] text-ink-500";

/** A client project page: need, confirmed contribution and what was delivered. */
export function PortfolioDetail({ project }: { project: PortfolioProject & { detail: NonNullable<PortfolioProject["detail"]> } }) {
  const { detail } = project;
  const path = `/work/${project.slug}`;
  const service = getService(detail.service);
  const pages = portfolio.filter((item) => item.detail);
  const next = pages[(pages.findIndex((item) => item.slug === project.slug) + 1) % pages.length];
  const isPublic = Boolean(project.url);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Work", path: "/work" }, { name: project.client, path }])} />
      <JsonLd data={projectSchema({ name: project.title, description: detail.description, path, client: project.client, url: project.url, image: project.image === "screenshot" ? portfolioImage(project.slug) : undefined })} />

      <PageHero
        eyebrow={`Client work · ${project.category}`}
        lines={splitIntoTwoLines(project.title)}
        description={project.summary}
        breadcrumb={[{ name: "Work", href: "/work" }, { name: project.client, href: path }]}
      >
        {project.url && (
          <div className="mt-8">
            <ButtonLink href={project.url} variant="onDark" size="lg" aria-label={`Visit website: ${project.client} (opens in a new tab)`}>
              Visit Website
              <ArrowIcon />
            </ButtonLink>
          </div>
        )}
      </PageHero>

      <Section compact>
        <div className="container-x">
          <Reveal>
            <figure>
              <div className="relative aspect-[16/10] overflow-hidden border border-ink-200 card-shape md:aspect-[21/9]">
                <Image
                  src={portfolioImage(project.slug)}
                  alt={portfolioImageAlt(project)}
                  fill
                  priority
                  sizes="(min-width: 1600px) 1420px, 95vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="mt-4 text-[1rem] text-ink-500">
                {isPublic && project.checkedOn
                  ? <>The public home page, captured on <time dateTime={project.checkedOn}>{formatDate(project.checkedOn)}</time>.</>
                  : "Concept screen with sample data, not the client's actual screen. This is a private system, so its real screens and data are not shown."}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-9 grid gap-8 border-y border-ink-200 py-8 sm:grid-cols-3">
              <div>
                <dt className={label}>Client</dt>
                <dd className="mt-2.5 text-[1.125rem] text-ink-900">{project.client}</dd>
              </div>
              <div>
                <dt className={label}>Type</dt>
                <dd className="mt-2.5 text-[1.125rem] text-ink-900">{project.group}</dd>
              </div>
              <div>
                <dt className={label}>Related service</dt>
                <dd className="mt-2.5 text-[1.125rem] text-ink-900">
                  {service && <Link className="underline underline-offset-4" href={`/services/${service.slug}`}>{service.title}</Link>}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </Section>

      <Section tone="surface">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="fluid-h3 text-ink-900">Business need</h2>
            <p className="mt-5 max-w-[56ch] text-[1.125rem] leading-relaxed text-ink-700">{detail.need}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="fluid-h3 text-ink-900">What Aarysoft did</h2>
            <p className="mt-5 max-w-[56ch] text-[1.125rem] leading-relaxed text-ink-700">{detail.contribution}</p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="container-x">
          <SectionHeading
            eyebrow="Delivered"
            lines={isPublic ? ["What Visitors", "Can Use."] : ["What the System", "Covers."]}
            description={isPublic
              ? "These features were visible on the public website when we checked it. They are not measured business results."
              : "This is the confirmed scope. It is not a full list of screens, and it makes no claim about business results."}
            className="max-w-3xl"
          />
          <RevealGroup as="ul" stagger={0.08} className="mt-10 grid gap-5 md:grid-cols-2">
            {detail.delivered.map((item) => (
              <RevealItem as="li" key={item.title}>
                <div className="card-box flex h-full gap-4 p-7">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full" style={{ background: "var(--color-lavender-soft)" }}>
                    <Check className="h-4 w-4 text-ink-900" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-ink-900">{item.title}</h3>
                    <p className="mt-2 text-[1.125rem] leading-relaxed text-ink-700">{item.description}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Section tone="surface" compact>
        <div className="container-x">
          <Reveal>
            <Link
              href={`/work/${next.slug}`}
              className="group grid items-center gap-8 card-shape border border-ink-200 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ink-900 hover:shadow-lg md:grid-cols-12 md:p-8"
            >
              <span className="relative block aspect-[16/10] overflow-hidden card-shape md:col-span-4">
                <Image src={portfolioImage(next.slug)} alt="" fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover object-top" />
              </span>
              <span className="block md:col-span-7">
                <span className={label}>Next project — {next.category}</span>
                <span className="fluid-h3 mt-3 block text-ink-900">{next.title}</span>
                <span className="mt-3 block max-w-[52ch] text-[1.125rem] leading-relaxed text-ink-500">{next.summary}</span>
              </span>
              <span className="md:col-span-1 md:justify-self-end">
                <ArrowRight className="h-6 w-6 text-ink-900 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        </div>
      </Section>

      <CtaSection
        eyebrow="Your project"
        lines={["Have Something", "Like This in Mind?"]}
        description="Tell us what the system needs to change about your business, and we will tell you how we would approach it."
        primary={{ label: "Start a Conversation", href: "/contact" }}
        secondary={{ label: "View All Work", href: "/work" }}
      />
    </>
  );
}
