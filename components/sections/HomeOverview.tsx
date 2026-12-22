import type { ReactNode } from "react";
import type { homepageContent } from "@/data/homepage-content";

function Band({ id, title, children, dark = false, surface = false }: { id: string; title: string; children: ReactNode; dark?: boolean; surface?: boolean }) {
  return <section id={id} tabIndex={-1} className={`home-band${dark ? " home-dark dark-section" : surface ? " bg-surface" : ""}`}>
    <div className="container-x"><h2 className="home-title">{title}</h2>{children}</div>
  </section>;
}
const linkClass = "home-link";

/** Build-time, script-free overview. Use native HTML interactions only. */
export function HomeOverview({ content }: { content: typeof homepageContent }) {
  return <>
    <Band id="why-us" title={content.headings.why}>
      <p className="home-lead">{content.overview}</p>
      <dl className="home-grid">{content.differentiators.map(item => <div className="home-item" key={item.title}><dt>{item.title}</dt><dd>{item.description}</dd></div>)}</dl>
      <div className="home-actions"><a className={linkClass} href="/about">About Aarysoft</a><a className={linkClass} href="/about#release-verification">How we verify a release</a><a className={linkClass} href="/about#editorial-approach">Editorial approach and first-party figures</a></div>
    </Band>
    <Band id="technology" title={content.headings.technology} surface>
      <p className="home-lead">Choose tools for the workflow, accessibility, operating constraints and the people who will maintain the application.</p>
      <dl className="home-grid">{content.technology.map(group => <div className="home-item" key={group.category}><dt>{group.category}</dt><dd><p>{group.summary}</p><ul className="home-index">{group.items.map(name => <li key={name}>{name}</li>)}</ul></dd></div>)}</dl>
      <a className={linkClass} href="/services">Explore services and technology</a>
    </Band>
    <Band id="services" title={content.headings.services}>
      <div className="home-grid">{content.services.map(service => <article className="home-item" key={service.slug}><h3><a className={linkClass} href={`/services/${service.slug}`}>{service.title}</a></h3><p>{service.description}</p></article>)}</div>
      <div className="home-actions"><a className={linkClass} href="/services#choosing-a-service">Compare a custom build, an existing product and an integration</a></div>
    </Band>
    <Band id="solutions" title={content.headings.solutions} dark>
      <p className="home-lead">Start with the records and decisions your team needs to connect. Configure an existing product where it fits; build or integrate where the workflow needs it.</p>
      <dl className="home-grid">{content.solutions.map(item => <div className="home-item" key={item.title}><dt>{item.title}</dt><dd>{item.description}</dd></div>)}</dl>
      <a className={linkClass} href="/solutions">Explore business solutions</a>
    </Band>
    <Band id="industries" title={content.headings.industries}>
      <dl className="home-grid">{content.industries.map(item => <div className="home-item" key={item.name}><dt>{item.name}</dt><dd>{item.description}</dd></div>)}</dl>
      <a className={linkClass} href="/industries">Explore industry requirements</a>
    </Band>
    <Band id="work" title={content.headings.work} surface>
      <p className="home-lead">These are illustrative platform demonstrations, not named client case studies or measured client outcomes. Open an example to see the workflow it illustrates.</p>
      <div className="home-projects">{content.projects.map(project => <details key={project.slug}><summary>{project.title}</summary><p>{project.description}</p><a className={linkClass} href={`/work/${project.slug}`}>Explore this demonstration</a></details>)}</div>
      <a className={linkClass} href="/work">View all six demonstration platforms</a>
    </Band>
    <Band id="process" title={content.headings.process}>
      <ol className="home-grid home-process">{content.process.map(step => <li className="home-item" key={step.title}><h3>{step.title}</h3><p>{step.description} {step.detail}</p></li>)}</ol>
      <a className={linkClass} href="/contact">Discuss scope and acceptance checks</a>
    </Band>
    <Band id="ai" title={content.headings.ai} dark>
      <p className="home-lead">{content.aiIntroduction}</p>
      <ul className="home-index">{content.aiCapabilities.map(item => <li key={item}>{item}</li>)}</ul>
      <div className="home-actions"><a className={linkClass} href="/services/ai-and-automation">Read AI and automation planning guidance</a></div>
    </Band>
  </>;
}
