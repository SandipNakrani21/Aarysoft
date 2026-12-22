import { Hero } from "./Hero";
import { ButtonLink } from "@/components/ui/Button";
import { homepageOverviewHtml } from "@/data/homepage-overview";

/** The build generates this trusted, React-escaped static overview. Keeping it
 * opaque avoids re-creating hundreds of static RSC elements during startup. */
export function HomeContent() {
  return <>
    <Hero />
    <div dangerouslySetInnerHTML={{ __html: homepageOverviewHtml }} />
    <section className="home-band bg-surface"><div className="container-x"><h2 className="home-title">Ready to discuss your project?</h2><p className="home-lead">Tell us which workflow needs to change, who uses it and which systems are already involved. We can discuss the next discovery step and whether a custom build is appropriate.</p><div className="home-actions"><ButtonLink href="/contact">Discuss your requirements</ButtonLink><ButtonLink href="/services" variant="secondary">Browse service guides</ButtonLink></div></div></section>
  </>;
}
