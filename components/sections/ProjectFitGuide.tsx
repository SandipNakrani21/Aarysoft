"use client";

import { useState, type FormEvent } from "react";
import { ReadyButton } from "@/components/ui/ReadyButton";

const approaches = {
  configure: {
    title: "Compare configuration before a custom build",
    why: "An existing product already covers the important workflow. First compare its configuration, licensing, integration and support needs with the cost of maintaining a separate application.",
    next: "Bring the product you use and one important requirement it does not yet meet.",
    href: "/services/erp-and-crm",
    link: "Explore ERP and CRM configuration and integration",
  },
  integrate: {
    title: "Start by assessing system integration",
    why: "Your applications already do their individual jobs, but people move information between them. Connecting those systems may address the gap without replacing the applications.",
    next: "Bring one transfer example, the system that owns each record and what happens when a transfer fails.",
    href: "/services/api-and-system-integration",
    link: "Explore API and system integration",
  },
  build: {
    title: "Assess a bounded custom application",
    why: "An important workflow is not adequately supported by the products you have evaluated. A custom application may fit, but agree on a small first release and how users will accept it before committing to a wider build.",
    next: "Bring a representative workflow, its exceptions and the people who approve each step.",
    href: "/services/custom-software-development",
    link: "Explore custom software development",
  },
};
type Approach = keyof typeof approaches;

/** A local decision aid. The full comparison remains server-rendered below. */
export function ProjectFitGuide() {
  const [result, setResult] = useState<Approach | null>(null);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const choice = new FormData(event.currentTarget).get("situation");
    if (typeof choice === "string" && Object.hasOwn(approaches, choice)) setResult(choice as Approach);
  };
  const recommendation = result ? approaches[result] : null;
  return <div className="mt-8 rounded-xl border border-ink-200 bg-surface p-5 sm:p-8">
    <h3 className="text-2xl font-semibold text-ink-900">Find a starting approach</h3>
    <p className="mt-3 text-base leading-relaxed text-ink-700">Choose the closest situation to see why an approach may fit and what to bring to discovery. This is planning guidance; the final scope depends on your requirements.</p>
    <form onSubmit={submit} className="mt-5 space-y-4">
      <label htmlFor="project-fit-situation" className="block font-semibold text-ink-900">Which situation best describes your workflow?</label>
      <select id="project-fit-situation" name="situation" required defaultValue="" onChange={() => setResult(null)} className="block min-h-12 w-full max-w-full rounded-lg border border-ink-300 bg-white px-3 py-3 text-base text-ink-900">
        <option value="" disabled>Choose a situation</option>
        <option value="configure">An existing ERP or CRM mostly fits</option>
        <option value="integrate">People copy data between working systems</option>
        <option value="build">Existing products cannot support the workflow</option>
      </select>
      <ReadyButton type="submit" className="min-h-12 max-w-full rounded-lg bg-ink-900 px-5 py-3 text-base font-semibold text-white disabled:opacity-60">Show starting approach</ReadyButton>
    </form>
    <div role="status" aria-live="polite" aria-atomic="true" className="mt-6 border-t border-ink-200 pt-5">
      {recommendation ? <>
        <h4 className="text-xl font-semibold text-ink-900">{recommendation.title}</h4>
        <p className="mt-3 leading-relaxed text-ink-700">{recommendation.why}</p>
        <p className="mt-3 leading-relaxed text-ink-700"><strong>Prepare for discovery:</strong> {recommendation.next}</p>
        <a href={recommendation.href} className="mt-4 inline-block py-2 font-semibold text-ink-900 underline underline-offset-4">{recommendation.link}</a>
      </> : <p className="text-ink-700">Choose a situation, then show its starting approach. You can also compare all three approaches in the table below.</p>}
    </div>
    <noscript><p className="mt-4 text-ink-700">Use the comparison table below to choose an approach and the service links after it to explore the next step.</p></noscript>
  </div>;
}
