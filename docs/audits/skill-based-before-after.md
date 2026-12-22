# Installed-skill follow-up: before and after

Historical checkpoint. The later complete seven-category audit, final build validation and current measured speed results are in [the full local report](./full-local-2026-12-20/FULL-AUDIT-REPORT.md). Figures below are retained as prior observations, not current results.

Latest subsequent comparison: [mobile follow-up](./mobile-followup-2026-12-21/REPORT.md).

Status: local functional and dependency checks passed; **the all-category 99 target is not established**. Changes are on `Dev` in the isolated checkout, based on `a2dd07a8cb8e7596bab50ea24f309d97a1bb53e3`. The remote Dev revision was rechecked and is unchanged. Nothing has been pushed or deployed; the original dirty main checkout is preserved.

The owner confirmed that the earlier seven category estimates came from the installed SEO skills and excluded Hostinger access. No hosting sign-in or original-rubric question remains pending. Organization `sameAs` remains deferred by the owner.

## Method and score limits

Criteria come from the installed `seo`, `seo-technical`, `seo-geo`, `seo-agentic` and on-page guidance. Direct HTTP, rendered-browser and dependency checks supply the evidence; no SEO vendor score or authority data was used. The skill launcher is absent, so these are direct implementations of checks, not claimed runs of an unavailable launcher.

The installed [seo-technical skill](C:/Users/sandi/.codex/skills/seo-technical/SKILL.md) requires: “Score only what was measured.” It also says an unmeasured category is reported as not measured, never given a number. That is why unknown authority, field metrics and hosting results do not receive invented 99s here. Exact pass counts below cover only the named checks. They do not establish an overall SEO score. The original historical estimates do not have a preserved calculation, so an exact same-method rescore is unavailable. They remain visible instead of being replaced with invented baselines.

The E-E-A-T framework weights Experience 20%, Expertise 25%, Authority 25%, Trust 30%. Its full assessment needs genuine evidence of people, outcomes and reputation. GEO weights Citability 25%, Structure 20%, Multimedia 15%, Authority 20%, Technical accessibility 20%; these are skill heuristics, not a measured probability of AI citations. Unmeasured authority/visibility cannot be silently treated as passing. `llms.txt` has zero ranking weight in this GEO rubric.

## All seven requested categories

| Category | Historical estimate /100 | Verified local after scope | Overall after /100 |
|---|---:|---|---|
| Technical SEO | 87.0 | Crawl/indexing 18/18; schema 14/14; response security headers 14/14; HTTP suite covers 32 content URLs, canonicalization, exclusions and content negotiation | Not established: field CWV and deployed configuration unverified |
| On-page SEO | 96.7 | Metadata 43/43, single H1 14/14, image alt presence 14/14; rendered content and internal links checked | Not established: this mechanical subset is 100%, not full topical/ranking quality |
| Content / E-E-A-T | 67.5 | Eight distinct service guides and illustrative examples; 852–947 approximate main words per service page; primary references and editorial disclosures | Not measured in full: approved expert bios, client proof and independent reputation missing |
| AEO | 91.7 | All eight service pages expose fit, alternative, discovery inputs, acceptance checks and worked planning examples in the initial HTML; HTML answers remain available without JS | Not measured in full: assistant selection/citations and answer accuracy across real user queries not tested |
| GEO | 56.7 | Organization/WebSite schema 14/14, linked AboutPage/ContactPage entities; primary source references; public representation/discovery checks; local robots allow crawlers | Not measured in full: verified profiles deferred, external grounding and actual assistant visibility unmeasured |
| Performance / UX | 70.5 | Direct mobile/desktop lab runs and six-viewport functional suite reported separately below | No invented aggregate: field INP and real-user experience unmeasured |
| Local / International SEO | 87.5 | Existing Surat address, phone/email, remote international delivery and enquiry availability clarified; no invented overseas offices or language URLs | Not measured in full: business-profile ownership, local search visibility and real language-market demand unverified |

“Not measured” is not a zero or a pass. A 99 in every row would require evidence that this work does not possess. It would be misleading to substitute the scores from the limited technical checks.

## Reproducible mechanical criteria

Same `scripts/audit-site.mjs`, same 14 approved search routes. Live recheck still matches the blocking before state. These are explicit unweighted pass ratios, not Hostinger AI Readiness or comprehensive category scores.

| Check group | Live before | Local after |
|---|---:|---:|
| Crawl and indexing | 0/18 (0%) | 18/18 (100%) |
| On-page metadata | 43/43 (100%) | 43/43 (100%) |
| Single server-rendered H1 | 14/14 (100%) | 14/14 (100%) |
| Mobile language/viewport foundations | 14/14 (100%) | 14/14 (100%) |
| Parseable Organization and WebSite | 14/14 (100%) | 14/14 (100%) |
| Image alt attributes present | 14/14 (100%) | 14/14 (100%) |
| Security response headers present | 14/14 (100%) | 14/14 (100%) |
| Agent/discovery checks | 5/7 (71%) | 6/7 (86%) |
| Verified external Organization profiles | 0/1 (0%) | 0/1 (0%, owner-deferred) |

The homepage HTML is now **234,855 bytes**, reduced from the preceding local build's 243,457 bytes by moving repeated icon paths into a shared SVG sprite. It remains above the explicit 100 KB raw-HTML audit budget. Its approximate characters/4 token count is 58,708; tokenizer results differ. The separate small Markdown representation is useful but does not pass the HTML budget check. This is an unresolved finding, not a reason to change the threshold to manufacture 99.

## Performance and functional QA

Final performance measurements are recorded below after the completed regression run. Do not use the intermediate prototype's favorable 97 mobile / 99 desktop medians: that prototype failed navigation/hydration QA and those values are rejected.

Lighthouse methodology: three sequential fresh sessions per device, Lighthouse 13.9.1 with default mobile/desktop presets and Chromium 1248, after functional QA. Report all samples and the median, not the best sample. The earlier public-before sample was a single run on HTTPS; local HTTP after measurements cannot establish production uplift or field Core Web Vitals. CPU benchmark variation is preserved in the JSON evidence.

| Direct lab measurement | Historical live before, one run | Current local after, all three runs | After median |
|---|---:|---|---:|
| Mobile performance | 85 | 97, 91, 90 | **91** |
| Desktop performance | 91 | 92, 95, 96 | **95** |
| Lighthouse technical SEO | 69 | 100 in all six runs | **100** |
| Accessibility | 100 | 100 in all six runs | **100** |
| Best practices | 100 | 100 in all six runs | **100** |

The 99 speed target **fails**. Mobile total blocking time is 206–388 ms; desktop is 156–226 ms. LCP is approximately 1.2 seconds mobile and 0.3 seconds desktop, so remaining main-thread work is the more relevant measured issue in these runs. The benchmark index spans 1821–2433.5, making this an uncontrolled comparison with the public before and the preceding local build. These higher local scores do not prove a production uplift or isolate a causal code improvement. Earlier local single-run 95/94 results and the rejected prototype's 97/99 medians must not be presented as the current after scores.

The preceding accepted, pre-sprite build scored mobile 84/83/92 (median 84), desktop 89/90/91 (median 90), with benchmark indices 1348–2247. Its complete measurements are retained as `previousAcceptedBuild` in the JSON evidence. They are not discarded in favor of the newer, better results; the current build changed before the new trial set.

Homepage first-load JavaScript is **167 KB**, down from 190 KB at the earlier starting point. This byte reduction is real; it does not prove a 99 performance score. A further reduction in DOM/rendering and hydration work, with the same complete functional checks, remains necessary. The raw HTML budget also remains open.

Functional verification on the final build:

- `npm run build:production`: passed, including online dependency gate, indexing validation and standalone packaging. `npm run start` served that build.
- Lint and TypeScript: passed. Unit/security tests: **12 passed**. HTTP tests: **12 passed**, covering all 32 content URLs and the explicit 14-page indexing policy.
- Full browser suite: **93 passed, 3 not applicable** at 320, 390, 768, 1024, 1440 and 1920 pixels, including checks that external icon geometry actually renders. The three skips concern a mobile-only menu on desktop viewports.
- Additional intermittent anchor regression before the sprite-only change: **18/18 passed**, three repeats per viewport. The final full suite also passes anchor navigation at all six viewports. Earlier failures were corrected before accepting performance measurements.
- Fresh online dependency scan at **2026-12-20 19:23:02 UTC**: **0 vulnerabilities** at every severity, with installed/locked version matching and vendor patch floors. This is local dependency evidence, not a production security attestation.

## Changes and security

- Split the optional animated hero and desktop cursor into interaction-triggered imports; preserve static artwork and meaningful initial HTML.
- Generate a shared, content-hashed, same-origin SVG sprite with the Lucide license retained. Card/section icons use shared geometry instead of repeating paths in every page. Dimensions and inherited colors stay intact; browser tests verify loaded geometry rather than merely the presence of an SVG element.
- Keep below-fold homepage sections server-rendered while hydrating their behavior near the viewport, with independent Suspense boundaries. Flush pending imports on navigation so returning home does not stall.
- Resolve all homepage sections immediately for fragment/deep-link URLs, so native anchor navigation has stable page geometry. Preserve anchor focus across deferred DOM commits until the visitor takes control. Menu/project controls wait for their own handlers before accepting the first click.
- Add eight distinct service decision guides and eight explicitly illustrative planning examples with relevant primary technical references. No client outcomes, reviews, identities or social profiles were fabricated.
- Link AboutPage/ContactPage structured data to the existing organization and clarify remote delivery, enquiry availability and content limitations. Update only materially changed sitemap dates.
- Strengthen the dependency gate against malformed audit responses and installed/locked package drift, retain vendor-patched Next/semver floors, and run the guarded production build in CI. Local pre-push hooks are installed. Online failures block release; an offline guard is not an online clean result.

The screenshot's old Next 15.5.29 and vulnerable semver versions are absent from the audited local dependency tree. Local Next and `@next/env` are both 15.5.31, with patched nested semver versions. This says nothing about an already-running public deployment's packages.

## Remaining work

- Public indexing remains blocked: live robots disallows `/`, all 14 eligible pages carry `noindex`, and the public sitemap is empty. Deployment/CDN verification is outside this follow-up because the owner excluded hosting access. The validated local configuration is not a live fix.
- Actual hPanel AI Readiness, deployed dependency tree/revision and public after-deployment speed remain unmeasured. No request for hosting login is pending.
- Raw homepage HTML budget and repeatable 99 mobile/desktop performance remain open. The current accepted build scores median 91 mobile / 95 desktop; it is not approved as meeting the owner's 99 target.
- Verified `sameAs` remains deferred. Approved named expertise, publishable real client evidence and backing for company figures remain owner inputs; hypothetical examples do not replace them.

See [compact evidence and all measured trials](./skill-based-before-after.json). Raw HTML and Lighthouse artifacts remain under ignored `reports/skill-followup/`; the source audit and regression tests are checked in with the changes.
