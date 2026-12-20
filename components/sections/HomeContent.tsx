"use client";

import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhyAarsoft } from "@/components/sections/WhyAarsoft";
import { TechStack } from "@/components/sections/TechStack";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { AiSection } from "@/components/sections/AiSection";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { CtaSection } from "@/components/sections/CtaSection";
import { ScrollScene } from "@/components/ui/ScrollScene";
import { ScrollSceneObserver } from "@/components/ui/ScrollSceneObserver";
// Still prerendered to complete HTML. One hydration boundary avoids repeating
// the entire static section tree inside the React Server Component payload.
export function HomeContent() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ScrollScene variant="left">
        <WhoWeAre />
      </ScrollScene>
      <ScrollScene variant="zoom-out">
        <WhyAarsoft />
      </ScrollScene>
      <ScrollScene variant="right">
        <TechStack />
      </ScrollScene>
      <ScrollScene variant="split">
        <ServicesGrid limit={8} />
      </ScrollScene>
      <ScrollScene variant="rise">
        <SolutionsSection limit={6} />
      </ScrollScene>
      <ScrollScene variant="pop">
        <IndustriesSection />
      </ScrollScene>
      <ScrollScene variant="split">
        <ProjectShowcase />
      </ScrollScene>
      <ScrollScene variant="left">
        <ProcessSection />
      </ScrollScene>
      <ScrollScene variant="right">
        <AiSection />
      </ScrollScene>
      <ScrollScene variant="rise">
        <Section compact tone="surface">
          <div className="container-x">
            <h2 className="fluid-h2 text-ink-900">How we verify a release</h2>
            <p className="mt-4 max-w-2xl text-lg text-ink-700">
              This website is a working example of our approach. We test that public pages are
              available as HTML, preview builds stay out of search, and the sitemap lists only
              approved pages.
            </p>
            <ButtonLink href="/about#release-verification" variant="secondary" className="mt-6">
              See the release checks
            </ButtonLink>
          </div>
        </Section>
      </ScrollScene>
      <ScrollScene variant="zoom-out">
        <CtaSection />
      </ScrollScene>
      <ScrollSceneObserver />
    </>
  );
}
