# Dev release scope and primary-source review

The owner authorized pushing the accumulated local fixes to `Dev` after fresh security and QA pass. Proof/details will be provided later. `Pending_Task.md` now contains every remaining proof-dependent criterion, its evidence requirement and its P1–P8 input mapping. Organization `sameAs` remains deferred. This authorization is for the Dev push; production revision, Hostinger configuration, CDN state and actual hPanel readiness require separate verification.

## Research findings

Checked directly against primary guidance, without SEO vendor score data:

- [Google: helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) emphasizes original information, clear sources, first-hand experience, author background and demonstrated expertise. More generic copy or a named placeholder would not establish these facts.
- [Google: optimizing for generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) applies core SEO and quality principles to AI features. The existing code provides server-rendered answers, descriptive headings, native tables, visible sources, organization attribution and crawlable discovery. Additional AI markup does not establish an individual's credentials or independently proven business outcomes.
- [Google Business Profile: local visibility](https://support.google.com/business/answer/7091) calls for complete accurate information, verified representation, relevant photographs and real review/reputation signals. The unprovided region/PIN, office photographs and verified listing cannot be responsibly inferred from the existing partial address.

These sources inform the implementation review, not a prediction that any checklist percentage guarantees rankings or assistant citations. Internal category percentages remain fixed evidence heuristics. Research did not establish a new code-only fix for the currently failed evidence criteria. No scoring weights, criterion definitions or baseline results were changed to reach99.

## Included implementation

- Public indexing/sitemap/agent discovery policy and security release gates retained from the existing Dev base; strengthened vendor/installed-tree checks fail closed at every severity.
- Compact initial HTML, static build-rendered summaries/directories, responsive artwork prepared at build time, simpler mobile decorative rendering and first-paint consent preserve the tested content and privacy behavior.
- Eight services have direct definitions, buyer questions, scoped worked examples, primary references, visible publisher/date/source scope and matching WebPage/Service identity links.
-37 unsupported or unbounded service claims were corrected. Benefits are scoped acceptance goals; provider-dependent retries, offline boundaries, operational risk and company ownership claims no longer imply unsupported universal outcomes.
- Owner facts remain unapplied: no fabricated experts, certifications, testimonials, client results, postal data, coordinates or office images. No new social profiles or sameAs were added.

## Scores and remaining target

| Fixed local evidence category | Latest accepted score /100 |
|---|---:|
| Content / E-E-A-T |44.58|
| AEO |95|
| GEO |90|
| Local / International |85|

The modest earlier Content change42.5→44.58 was the documented qualitative technical-understanding reassessment after substantive accuracy corrections. It was not a new credential, recognition or client-proof claim. The remaining four99 targets are evidence-blocked and are not claimed complete by this release.

The last measured homepage speed window remains mobile99 median (99/97/99), with116/183/142ms TBT, and desktop100/100/100. Subsequent service work preserved all10 initial homepage JS/CSS assets and primary content; those results are not relabelled as a fresh speed test. Full metrics, slower trials and scope limits remain in the historical audit directories.

## Release checks

Fresh checks are required on the final working tree: `npm run security:check`, lint, typecheck,12 unit tests, `npm run build:production`, guarded startup,13 HTTP checks and the114-case responsive suite across six widths (111 applicable,3 not applicable). Install/retain `.githooks/pre-push`; its live scan must pass against the pushed manifest and lockfile. Do not bypass hooks or failed validation.

The final verification receipt is recorded separately from historical scoring snapshots. A successful Dev push alone does not certify the already-running production site or resolve its previously observed indexing block.
