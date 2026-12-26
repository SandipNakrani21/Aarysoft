"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { portfolio, portfolioGroups, portfolioImage, type PortfolioGroup } from "@/data/portfolio";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/** The client portfolio with type filters. Every card is in the server HTML. */
export function PortfolioBrowser() {
  const [active, setActive] = useState<PortfolioGroup | "All">("All");
  const list = useRef<HTMLUListElement>(null);
  const changed = useRef(false);
  const shown = portfolio.filter((project) => active === "All" || project.group === active);

  useLayoutEffect(() => {
    if (!changed.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    list.current?.querySelectorAll<HTMLElement>("li[data-project]").forEach((card, i) =>
      card.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 450, delay: i * 50, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" }));
  }, [active]);

  return (
    <div>
      <ul role="list" aria-label="Filter projects by type" className="flex flex-wrap gap-1.5 border-y border-ink-200 py-5">
        {(["All", ...portfolioGroups] as const).map((group) => (
          <li key={group}>
            <button
              type="button"
              aria-pressed={active === group}
              onClick={() => { changed.current = true; setActive(group); }}
              className={cn(
                "btn-gradient relative isolate min-h-11 whitespace-nowrap btn-shape px-4 py-2 text-[0.9375rem] transition-colors duration-300",
                active === group ? "text-white" : "text-ink-500 hover:text-ink-900",
              )}
            >
              {active === group && <span aria-hidden="true" className="absolute inset-0 rounded-full bg-ink-900" />}
              <span className="relative">{group}</span>
            </button>
          </li>
        ))}
      </ul>

      <p role="status" className="mt-6 text-[0.875rem] text-ink-500">
        {shown.length} {shown.length === 1 ? "project" : "projects"}{active !== "All" && ` in ${active}`}
      </p>

      <ul ref={list} role="list" aria-label="Client projects" className="mt-8 grid gap-6 md:grid-cols-2">
        {shown.map((project) => (
          <li key={project.slug} data-project={project.slug}>
            <article className="card-box group flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden border-b border-ink-200">
                <Image
                  src={portfolioImage(project.slug)}
                  alt={project.image === "screenshot" ? `Home page of the ${project.client} website` : ""}
                  fill
                  sizes="(min-width: 1600px) 700px, (min-width: 768px) 46vw, 95vw"
                  className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <p className="text-[0.8125rem] uppercase tracking-[0.14em] text-ink-500">
                  {project.group} · {project.category}
                </p>
                <h3 className="mt-3 font-display text-2xl leading-tight tracking-[-0.025em] text-ink-900">
                  {project.detail ? <Link href={`/work/${project.slug}`}>{project.title}</Link> : project.title}
                </h3>
                <p className="mt-3 text-[1.125rem] leading-relaxed text-ink-500">{project.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {project.features.map((feature) => (
                    <li key={feature} className="hairline rounded-full px-2.5 py-1 text-[0.8125rem] text-ink-700">{feature}</li>
                  ))}
                </ul>
                {project.image === "graphic" && (
                  <p className="mt-4 text-[0.875rem] text-ink-500">Private system. The image is an illustration, not a screenshot.</p>
                )}
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  {project.detail && (
                    <ButtonLink href={`/work/${project.slug}`} variant="secondary" aria-label={`View case study: ${project.client}`}>
                      View Case Study
                      <ArrowIcon />
                    </ButtonLink>
                  )}
                  {project.url && (
                    <ButtonLink href={project.url} variant={project.detail ? "ghost" : "secondary"} aria-label={`Visit website: ${project.client} (opens in a new tab)`}>
                      Visit Website
                    </ButtonLink>
                  )}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
