import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { TextReveal } from "@/components/ui/TextReveal";
import { HeroBackground } from "@/components/visuals/HeroBackground";
import { homepageContent } from "@/data/homepage-content";

const labels = ["Clients Served", "Projects Delivered", "Engineering Experts"];

/** The primary answer, actions and company totals are stable from the first paint. */
export function Hero() {
  return <section className="dark-section relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-16 pt-[calc(var(--nav-h)+3rem)] md:pb-20 md:pt-[calc(var(--nav-h)+4rem)]">
    <HeroBackground />
    <div className="container-x relative">
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <span className="inline-flex items-center gap-3 rounded-full border border-[rgba(193,184,255,0.28)] bg-[rgba(13,12,21,0.5)] px-5 py-2.5 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-ink-200 sm:text-[0.875rem] sm:tracking-[0.18em]">
          Digital Engineering &amp; Product Development Partner
        </span>
        <TextReveal as="h1" lines={["Custom Software Development", "for Growing Businesses"]} gradientLines={[1]} fill className="hero-display mx-auto mt-8 text-center font-semibold text-white" />
        <p className="mt-8 max-w-[54ch] text-xl leading-relaxed text-ink-200 md:text-2xl">{homepageContent.introduction}</p>
        <div className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
          <ButtonLink href="/contact" prefetch={false} variant="onDark" size="lg" className="w-full text-[0.875rem] sm:w-auto sm:text-[1.125rem] lg:text-[1.25rem]">
            <span className="uppercase">Discuss your project</span><ArrowIcon />
          </ButtonLink>
          <ButtonLink href="/work" prefetch={false} variant="onDarkGhost" size="lg" className="w-full sm:w-auto">Explore Our Work</ButtonLink>
        </div>
        <dl className="mt-12 grid w-full max-w-2xl grid-cols-3 gap-6 border-t border-[rgba(193,184,255,0.18)] pt-8">
          {homepageContent.stats.slice(0, 3).map((item, index) => <div key={item.label}>
            <dt className="text-[0.9375rem] text-ink-300">{labels[index]}</dt>
            <dd className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-white md:text-5xl">{item.value}</dd>
          </div>)}
        </dl>
        <p className="mt-4 text-sm text-ink-300">Company-reported figures. <a className="underline underline-offset-4" href="/about#editorial-approach">How we describe our work</a>.</p>
      </div>
    </div>
  </section>;
}
