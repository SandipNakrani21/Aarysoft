# Mobile TBT optimization and full local audit

Recorded 2026-12-21T18:18:06.457Z. Dev before **KyBHVMfaweYCSevB8kxb7**, final build **H7af2FS6PL3CRZryzpzmd**. No push or deployment.

Mobile99 median: **PASS**. Median TBT below200ms: **PASS**. Every final mobile trial below200ms: **PASS**.

| Criterion /100 | Previous accepted local | Final local |
|---|---:|---:|
| Technical SEO | 97 | **100** |
| On-page SEO | 100 | **100** |
| Content / E-E-A-T evidence | 42.50 | **42.50** |
| AEO readiness | 95 | **95** |
| GEO readiness | 90 | **90** |
| Performance / UX | 98.60 | **99.65** |
| Local / International readiness | 85 | **85** |
| Mobile performance median | 96 | **99** |
| Desktop performance median | 100 | **100** |
| Expanded local AI readiness | 95 | **95** |

Mobile median TBT: **246.49 → 142ms**. Local dependency vulnerabilities: **0 → 0**, all severities. Fresh final scan 2026-12-21T18:18:06.259Z; installed/locked versions and approved vendor patch floors match.

## Implementation and content verification

- Render the static homepage overview at build time with React’s escaped static renderer. Only its existing native links and details disclosures are included; hero, navigation, consent and contact interactions keep their normal runtime behavior.
- The trusted generated HTML is an opaque server-rendered subtree. React no longer reconstructs hundreds of static RSC element records during browser startup. The build rejects script/embed/event markup and unexpected runtime imports in the overview generator.
- Phones use the dark brand ground without the decorative hero bitmap, simpler button outlines without composite masks, and a lighter consent shadow. Desktop retains its artwork and signature button treatment. Content, accessible labels and control sizes are unchanged.
- Removed the obsolete700ms post-loader consent timer. The notice is server-rendered and its visibility is resolved before first paint from the saved choice. Controls enable only after their handlers are ready; opt-in, withdrawal and cross-tab synchronization keep analytics denied until an accepted choice. With JavaScript disabled, analytics remains off and the unused notice is hidden.
- Readiness updates are isolated to the small consent controls. Removed the decorative route-entry template/client animation boundary; normal routing, focus and browser history retain their browser tests.
- The static footer directory is generated from its escaped JSX at build time, preserving link text, targets and the original grid. Fixed logo and hero images use native images with getImageProps attributes generated once at build time, retaining responsive URLs, dimensions and alternative text without image setup or load-state components in the initial runtime.
- On the fixed-image build, Next reports homepage first-load JavaScript110kB, versus115kB on the preceding candidate (formatted build output, not total page transfer). Both responsive header images load successfully in browser tests at every viewport.
- Preloaded Poppins uses font-display: optional to avoid late font replacement and consent layout shifts. A slow connection may keep the system fallback for that visit. Phones use ordinary line wrapping instead of repeated balance/pretty-wrap passes.
- Native content-visibility containment remains limited to technology, services and process. An attempted expansion failed contrast acceptance and was reverted. No-JavaScript scrolling, native disclosures, keyboard focus and cross-page anchor tests verify reachability; the footer stays outside containment because consent is viewport-fixed.
- Exact normalized main text and every main link match the preceding accepted homepage, in the same order. All eight overview sections remain within initial main; no hidden streaming, viewport/timer gate or crawler-specific rendering was introduced. The complete no-JavaScript visibility/disclosure suite passes.

Raw homepage HTML: **93,733 → 92,650 bytes**, unchanged100KB budget. No scoring weights or speed settings changed.

## Final measurements and QA

- mobile: performance **99, 97, 99**, median **99**; TBT **115.99, 183, 142ms**. CPU benchmark indices 2330, 2354, 2438.5.
- desktop: performance **100, 100, 100**, median **100**; TBT **11.50, 2, 0ms**. CPU benchmark indices 2066.5, 2126, 2287.
- Guarded production build, lint, typecheck and 12 unit tests pass. HTTP **13 passed**; browser **111 passed, 3 not applicable, 0 failures**, six widths320–1920px.
- Default Lighthouse13.9.1 and the same browser/presets; three sequential trials per device after completed QA. Every trial is retained; the exploratory99 profile is separate, not substituted for final acceptance.
- The machine is not controlled or idle, as confirmed by the owner. CPU indices vary between windows. These are current local lab results, not a causal code-only comparison, field CWV guarantee or production score. Lighthouse retains the baseline --no-sandbox launch setting for consistency; this report does not attest browser isolation.
- [Valid intermediate measurements and GPU-wait diagnostic](./intermediate-static-overview.json) retain the earlier90/92/86 mobile trials before the mobile paint change. Renderer68.214ms wall time versus0.133ms thread CPU overlapped a122.66ms GPU task; the underlying driver/scheduling cause is unproven. Neither these trials nor the exploratory99 are hidden or selected as final results.
- [Mobile-paint intermediate](./intermediate-mobile-paint.json) retains90/96/90 before removing the delayed consent render. Its trace records the700ms timer firing around965ms and a renderer/GPU wait around1028ms. Final acceptance uses the subsequent first-paint-consent build only.
- [First-paint consent intermediate](./intermediate-ssr-consent.json) retains98/97/97 with157/185/183ms TBT before isolating readiness and removing the route-entry boundary. Every subsequent final trial is also retained.
- Later exploratory profiles are retained separately: tbt-leaf-candidate, tbt-image-candidate, tbt-directory-candidate, tbt-shared-nav-candidate and tbt-font-candidate JSON/trace files. Their scores were98,93,96,94,96. A custom shared-navigation experiment passed routing tests but did not establish a speed improvement and was removed; the standard Next Link remains. Font optional removed the observed0.058 consent shift in the following profile; it did not alone achieve the speed target.
- [Expanded-containment intermediate](./intermediate-expanded-containment.json) retains all97/93/92 mobile trials, including the97 accessibility regression and CPU benchmark variation. It was not accepted as the final source; containment was narrowed again and fixed image attributes moved to build time before the next full QA and speed window.

## Remaining evidence and deployment scope

- sameAs remains owner-deferred. Expanded local AI is a20-check heuristic, not actual Hostinger readiness. Actual hPanel remains unmeasured and hosting access is excluded.
- E-E-A-T/AEO/GEO/local gaps still require real named credentials, consented client proof, substantiated figures, independent recognition and verified business/location/profile evidence. No identities, testimonials or profiles were invented.
- Production has not been patched or deployed. Public indexing, deployed revision/security and CDN behavior require separate verification after a future deployment.
- The read-only public spot check at2026-12-21T18:03:13Z still found homepage noindex/nofollow, robots Disallow:/ and an empty sitemap. The www root returns308 to the apex. Raw evidence: reports/skill-followup/tbt-public-spotcheck.json. No deployed dependency or actual hPanel assessment is claimed.

## Evidence and repeatability

- [Before](./before.json), [after and all measurements](./after.json). Adjacent before-* files preserve the prior audit snapshot; their after pass values are this follow-up’s before state. Frozen weights are unchanged in the after-* rubric snapshots.
- Raw runs: reports/skill-followup/tbt-followup-before-* and tbt-followup-after-*. Full corpus and final browser JSON remain in that directory. The cumulative full audit preserves its older original baseline separately.
- [React static rendering API](https://react.dev/reference/react-dom/server/renderToStaticMarkup): used only for the static native-HTML overview, not React event-driven components. The generated source is derived from the existing authoritative copy and JSX rather than a separately maintained HTML version.
- [Next image getImageProps](https://nextjs.org/docs/app/api-reference/components/image#getimageprops) supports the state-free native images used for fixed artwork. [Optional font preloading](https://web.dev/articles/preload-optional-fonts) describes the layout-stability tradeoff; actual final CLS is retained above.
- Installed [seo-technical](C:/Users/sandi/.codex/skills/seo-technical/SKILL.md) requires “Score only what was measured.” Seven-category scores are fixed local evidence heuristics, not official Google or Hostinger scores; unavailable Python launcher and field measurements are not claimed.

Regenerate only after the full QA and six fresh speed reports: `npm run security:check`, then `node scripts/summarize-tbt-followup.mjs`.
