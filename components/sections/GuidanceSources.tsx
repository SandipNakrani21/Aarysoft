import { site } from "@/lib/site-config";

/** Server-rendered attribution; organizational authorship is not expert review. */
export function GuidanceSources({ updated, reference }: {
  updated: string;
  reference: { title: string; href: string };
}) {
  return <aside id="guidance-sources" aria-labelledby="guidance-sources-title" className="border-b border-ink-200 bg-white py-8">
    <div className="container-x max-w-5xl">
      <h2 id="guidance-sources-title" className="text-2xl font-semibold text-ink-900">Who publishes this guidance, and what supports it?</h2>
      <dl className="mt-5 grid gap-5 text-base md:grid-cols-3">
        <div><dt className="font-semibold text-ink-900">Publisher and organizational author</dt><dd className="mt-2 text-ink-700"><a href="/about#editorial-approach" className="underline underline-offset-4">{site.name}</a></dd></div>
        <div><dt className="font-semibold text-ink-900">Content updated</dt><dd className="mt-2 text-ink-700"><time dateTime={updated}>{updated}</time></dd></div>
        <div className="min-w-0"><dt className="font-semibold text-ink-900">Primary technical source</dt><dd className="mt-2 text-ink-700"><a href={reference.href} className="underline underline-offset-4">{reference.title}</a></dd></div>
      </dl>
      <p className="mt-5 max-w-4xl text-base leading-relaxed text-ink-700">This is organizational planning guidance. The source explains the engineering principles used in the worked example; it does not verify our company figures or endorse our services. Examples are illustrative, and project decisions require your requirements and acceptance checks.</p>
      <p className="mt-3 text-base text-ink-700">For a correction or a source question, email <a href={`mailto:${site.contact.email}`} className="break-words underline underline-offset-4">{site.contact.email}</a> and include this page’s URL and the statement you want us to check.</p>
    </div>
  </aside>;
}
