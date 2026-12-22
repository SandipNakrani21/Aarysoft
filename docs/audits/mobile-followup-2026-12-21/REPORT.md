# Mobile performance and full local audit follow-up

Historical comparison. The subsequent [TBT and full audit follow-up](../tbt-followup-2026-12-21/REPORT.md) records the newer mobile99 median and all mobile TBT trials below200ms. The measurements below remain unchanged as the earlier accepted state.

Recorded 2026-12-21T16:43:00.315Z. Branch **Dev**, before build **1S7uUPzb8qxQmowXQAf_O**, after build **KyBHVMfaweYCSevB8kxb7**. No push or deployment.

Mobile 99 target: **NOT passed**. The values below are current measured results; the original older historical estimates are not substituted for the preserved before state.

| Criterion /100 | Before this follow-up | After |
|---|---:|---:|
| Technical SEO | 97 | **97** |
| On-page SEO | 100 | **100** |
| Content / E-E-A-T evidence | 42.50 | **42.50** |
| AEO readiness | 95 | **95** |
| GEO readiness | 90 | **90** |
| Performance / UX | 96.85 | **98.60** |
| Local / International readiness | 85 | **85** |
| Mobile speed, three-run median | 91 | **96** |
| Desktop speed, three-run median | 100 | **100** |
| Expanded local AI readiness | 95 | **95** |

Local dependency vulnerabilities: **0 → 0**, every severity checked. Fresh check: 2026-12-21T16:42:01.779Z. Installed/locked versions and vendor patch floors pass. No application-wide or deployed security guarantee follows from a dependency scan.

## Code changes and remaining implementation findings

- Static homepage content now stays in a server component; directory/footer links use native anchors. Real content and destinations remain available in initial HTML and without JavaScript.
- Removed the global animation provider. Route entries use the native Web Animations API after navigation; the first render remains visible and reduced motion is respected. Optional desktop animation components include their own features when loaded.
- Strengthened the no-JavaScript regression case: every primary section must be visible inside main and native demonstration disclosures must open. An attempted explicit hydration-boundary change failed the HTTP parity gate and was reverted; no hidden streamed content or weaker acceptance threshold remains.
- Consent privacy navigation no longer prefetches an entire unused route on initial load. Opt-in, withdrawal and viewport visibility retain their full browser checks.
- Navigation icons use build-validated names in the licensed shared SVG sprite, avoiding the full menu icon component mapping in the initial client bundle. Browser checks verify loaded menu geometry on both mobile and desktop.
- Homepage structured data lists all eight services with valid names, types, positions and URLs; complete service descriptions and scope remain on detail pages, avoiding repeated full schemas.

Raw HTML tradeoff: **71,647 → 93,733 bytes**. Moving static copy out of JavaScript increases server-component serialization; the unchanged100KB budget still passes. This is reported alongside actual speed, not described as a raw-HTML reduction for this follow-up.

Observed mobile script resource bytes, median across each three-run window: **496,164 → 421,739 bytes**. This includes requested external scripts in the audit window; inline RSC remains part of HTML, so this is not a total-transfer saving claim.

The frozen on-site non-performance implementation checks pass. Remaining E-E-A-T/AEO/GEO/local gaps require genuine owner or independent evidence: named credentials, consented client results, substantiated business figures, independent recognition, verified address details/photographs and GBP. They cannot be completed with invented code content. sameAs remains explicitly pending. Actual Hostinger AI Readiness is unmeasured.

## Speed and test conditions

- mobile: **96, 96, 90**, median **96**, median TBT **246ms**; benchmark indices 1472, 1734.5, 1569.5.
- desktop: **100, 98, 100**, median **100**, median TBT **22ms**; benchmark indices 1204, 1271, 1333.5.
- Default Lighthouse13.9.1 presets, same Chromium and URL; three sequential trials per device after the completed responsive suite. No throttling changes, score exclusions or best-run substitutions.
- Remaining measured mobile diagnostic: median TBT **246ms**, against the frozen200ms technical budget. Mobile99 remains open when the actual performance median is below99; further startup/main-thread profiling needs a stable runner before attributing differences to code.
- Owner confirmed the machine cannot be made idle. CPU benchmarks vary; the earlier separate static control also showed resource limitations. No causal before/after performance conclusion or real-user CWV claim is established from this uncontrolled runner. The exploratory candidate profile is retained separately and is not a final score.
- [Intermediate fully functional build](./intermediate-build.json) retains all six additional valid trials, including mobile68/67/67 and desktop71/78/100. They are not rejected for being low. After reverting the failed hydration-boundary experiment, the final source also adds navigation sprites and stronger no-JavaScript checks; fresh final trials follow the required rebuild/QA. This uncontrolled runner does not establish which differences are caused by code.

Production build, lint, typecheck and 12 unit tests passed. HTTP tests: **13**. Responsive suite: **105 passed, 3 not applicable, 0 failures**, six widths320–1920px. All14 approved routes pass strict30–60title and120–160description display heuristics, one main H1; all eight service details retain depth, buyer questions, examples and references.

## Reproducible evidence

- [Frozen before state](./before.json), [final calculated evidence and every run](./after.json). Adjacent before/after rubric files retain all seven category weights and criteria. Full source corpus and raw browser/Lighthouse files are under reports/skill-followup/.
- The before-* rubric files preserve the previous complete audit snapshot: their after pass values form this follow-up’s before state. Their older original-baseline fields remain unchanged for traceability.
- [Cumulative audit and remaining evidence gaps](../full-local-2026-12-20/FULL-AUDIT-REPORT.md). Its original baseline is explicitly different from this follow-up comparison.
- Installed [seo-technical](C:/Users/sandi/.codex/skills/seo-technical/SKILL.md) requires “Score only what was measured.” Seven-category and expanded AI percentages are local evidence heuristics, not official Google or Hostinger scores. Unavailable Python skill launchers and field measurements were not claimed to have run.
- [Next.js patched-version advisory](https://github.com/vercel/next.js/security/advisories/GHSA-v3w4-h9c5-whmh), [semver patched-version advisory](https://github.com/npm/node-semver/security/advisories/GHSA-rfgr-cjwv-66j6), rechecked21December2026. Local zero comes from the fresh registry scan, not from these links alone.

The local preview does not patch the public deployment. Hosting access remains outside this task; no sign-in request is pending.
