"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { SpriteIcon } from "@/components/ui/SpriteIcon";
import { featuredPortfolio, portfolioImage } from "@/data/portfolio";
import { Section } from "@/components/ui/Section";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { ReadyButton } from "@/components/ui/ReadyButton";
import styles from "./ProjectShowcase.module.css";

export function ProjectShowcase() {
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const firstTrigger = useRef<HTMLButtonElement>(null);
  const hasOpenedProject = useRef(false);

  useEffect(() => {
    const trigger = firstTrigger.current;
    const firstProject = featuredPortfolio[0];
    if (!trigger || !firstProject || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) return;
      observer.disconnect();
      if (hasOpenedProject.current) return;
      hasOpenedProject.current = true;
      setActiveProject(firstProject.slug);
    }, { threshold: 0.5, rootMargin: "-80px 0px 0px" });

    observer.observe(trigger);
    return () => observer.disconnect();
  }, []);

  return (
    <Section id="work" tone="surface">
      <div className="container-x">
        <SplitHeading
          eyebrow="Client work"
          lines={["Products Built for", "Real-World Business."]}
          description="Six client projects: business websites, online stores and the private systems companies use to manage customers, stock and people."
        >
          <ButtonLink href="/work" variant="secondary">
            View all projects
            <ArrowIcon />
          </ButtonLink>
        </SplitHeading>

        <ul role="list" aria-label="Featured client projects" className="mt-8 grid gap-2.5 md:mt-10">
          {featuredPortfolio.map((project, index) => {
            const image = portfolioImage(project.slug);
            const isOpen = activeProject === project.slug;
            const panelId = `home-project-${project.slug}`;

            return (
              <li key={project.slug} className={styles.project} data-open={isOpen}>
                <h3>
                  <ReadyButton
                    type="button"
                    ref={index === 0 ? firstTrigger : undefined}
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => {
                      hasOpenedProject.current = true;
                      setActiveProject((current) => current === project.slug ? null : project.slug);
                    }}
                  >
                    <span className="min-w-0 text-base font-semibold tracking-[-0.02em] text-ink-900 sm:text-lg md:text-xl">
                      {project.title}
                    </span>
                    <span className={styles.indicator} aria-hidden="true">
                      <SpriteIcon icon={Plus} className={styles.plus} />
                      <SpriteIcon icon={Minus} className={styles.minus} />
                    </span>
                    <Image src={image} alt="" width={56} height={48} className={styles.thumbnail} />
                  </ReadyButton>
                </h3>

                <div id={panelId} className={styles.panel} inert={!isOpen}>
                  <div className={styles.panelBody}>
                    <div className={styles.feature}>
                      <div className={styles.photo}>
                        <Image src={image} alt="" fill sizes="(min-width: 1600px) 1420px, 95vw" className="object-cover object-top" />
                      </div>
                      <div className={styles.caption}>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-700">
                          {project.group} · {project.category}
                        </p>
                        <p className="mt-3 text-base leading-relaxed text-ink-900 md:text-lg">{project.summary}</p>
                        {project.image === "concept" && <p className="mt-3 text-sm text-ink-700">Private system. Concept screen with sample data.</p>}
                        <ButtonLink href={project.detail ? `/work/${project.slug}` : project.url!} variant="secondary" className="mt-5 self-start" aria-label={project.detail ? `View case study: ${project.client}` : `Visit website: ${project.client} (opens in a new tab)`}>
                          {project.detail ? "View case study" : "Visit website"}
                          <ArrowIcon />
                        </ButtonLink>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
