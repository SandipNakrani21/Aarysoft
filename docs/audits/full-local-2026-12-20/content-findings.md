# Full local content, on-page and AEO audit

Component audit checkpoint. The latest complete validation and current route-by-route word counts are in the [mobile follow-up](../mobile-followup-2026-12-21/REPORT.md) and its after.json. Retained descriptive counts below predate that final corpus.

This is a fixed **onsite evidence rubric**, derived from the installed `seo` E-E-A-T framework, quality gates and `on-page` skill. It is not Google's score, measured AI citation probability or a replacement for independent credential/reputation checks. No SEO vendor data was used. External facts not proved by this site remain unknown, rather than being declared false.

## Baseline and scores

The baseline is the existing local build captured at `reports/skill-followup/content-before.json`, before this follow-up's content edits. It already contains the preceding fixes. The owner's historical 96.7/67.5/91.7 estimates cannot be reproduced from a preserved calculation and must not be used as same-method baselines for this rubric.

| Category | New fixed-rubric local before | Final rendered after | Confidence / remaining verification |
|---|---:|---:|---|
| On-page | 76.43 | 100.00 | High for explicit metadata/structure checks, moderate for editorial fit; not a full search-ranking score |
| Content / E-E-A-T evidence completeness | 36.67 | 42.50 | Visible publisher-evidence only; outside authority and credentials unmeasured |
| AEO content readiness | 61.43 | 95.00 | Final production HTTP corpus confirmed; assistant selection/citations remain unmeasured |

The JSON lists every criterion, weight, baseline fraction and evidence. On-page weights sum to 100; AEO weights sum to 100. Values are rounded only after computing totals. Partial points are explicitly editorial judgments, not a statistically validated model. No scoring rule changes merely to obtain 99 are permitted between before and after.

## Main observations

- Previous permissive metadata checks concealed stricter skill findings: only **12/14 titles** meet the 30–60 character display heuristic and **8/14 descriptions** meet 120–160. These are editorial display heuristics, not hard Google limits. Unique, descriptive metadata matters more than exact character counts.
- Eight service introductions used positioning slogans instead of defining the service. Each now starts with a self-contained, plain-language definition of the engineering service and its decision boundaries.
- The service template had generic capability, tool and benefit H2s. Each now asks three buyer questions; existing fit guidance, alternatives, detailed content and FAQ answers remain intact.
- None of the 14 approved pages had a semantic comparison table. The services hub now compares configuring an existing product, integrating systems and building a custom application. It uses a caption, column/row headers and a local horizontal scrolling wrapper. No fabricated price, timing or client result was added.
- Service pages now show the real content revision date labelled **Updated**, with organizational attribution. This is not a claim that a named expert reviewed the page.
- Work and Insights are legitimate user-navigation destinations returning HTTP 200, with demonstration/editorial scope disclosed on their landing pages. Intentional noindex alone is not a navigation defect and is not penalized here.

### Methodology correction before final scoring

The installed `on-page` skill says to “strip off-topic or `noindex` URLs from `<nav>`”. Applying this as an automatic 10-point penalty was too broad: no site-specific evidence established a quality problem merely because valid user-facing demonstrations are intentionally excluded from search. The original 10-point criterion is replaced with accurate, usable navigation destinations and disclosed content scope. It **passes both before and after**, increasing the baseline from 66.43 to **76.43**, and contributes the same 10 points to after. No navigation improvement is claimed. All other weights and criteria remain unchanged; the JSON logs this correction. Business navigation need not be removed to manufacture a higher score.

## E-E-A-T evidence rubric

Installed framework weights remain **Experience 20%, Expertise 25%, Authoritativeness 25%, Trust 30%**. Each group uses the listed observable publisher-proof checks; partial credit is explicit in JSON.

| Group | Before weighted points | Source after points | Evidence and shortfall |
|---|---:|---:|---|
| Experience /20 | 6.67 | 10.00 | Methodology, the first-party website-release example and a dated original LOCAL response-size dataset exist. The dataset links historical build IDs and its machine-readable record, with limits disclosed. No approved real client case or attributable practitioner narrative is established. Illustrative examples do not qualify as real client proof. |
| Expertise /25 | 12.50 | 12.50 | Technical depth, appropriate vocabulary and official engineering references support some knowledge. Named credentials and credentialled bylines are absent; general company figures lack their supporting records. |
| Authoritativeness /25 | 0.00 | 0.00 | No verifiable independent recognition, award, affiliation, inbound citation or approved publication history is displayed as publisher evidence. This is zero **onsite evidence completeness**, not a finding that real-world authority does not exist. |
| Trust /30 | 17.50 | 20.00 | Clear contact details, privacy/terms, organizational authorship and example disclosures. Corrections contact plus visible genuine update dates now complete one more check. Approved real reviews and substantiation for scale/outcome figures remain missing. |

HTTPS is a technical deployment check, not an invented passing check on local HTTP. Ecommerce payment/refund checks do not apply. They were not removed between before and after. Offsite authority, business authenticity, actual client consent and individual credential validation remain separately unmeasured. A 99 here would need real publisher evidence, not more generic paragraphs.

## Changes and validation handoff

Owned application edits: `app/services/page.tsx`, `app/services/[slug]/page.tsx`, `app/industries/page.tsx`, `app/solutions/page.tsx`, new `data/service-summaries.ts`, and three hub dates in `data/content-revisions.ts`. About/Contact metadata is coordinated with the GEO/local auditor. Existing service copy remains in its data source; no invented identities, profiles, case results or prices were introduced.

Lint and TypeScript passed after these edits. Full security, production build, HTTP and responsive validation are root's release gate; this audit does **not** independently declare the code task or production deployment complete.

## Final rendered evidence

Verified `reports/skill-followup/full-audit-after-criteria.json` without running additional heavy browser work during root's responsive suite. All **14/14 titles** satisfy 30–60 character display heuristics and all **14/14 descriptions** satisfy 120–160. Every approved page has one main-content H1 and descriptive unique metadata. The services hub has a real captioned comparison table with scoped headers.

All eight detailed services contain the direct definition, at least three buyer-question H2s, native disclosure FAQ answers, labelled illustrative examples, primary references and visible true update dates in initial HTML. Approximate main-content word counts in route order: **978, 926, 914, 974, 926, 883, 937, 924**. Homepage main content remains **1,170 words**; About **917**; services hub **710**; Industries **484**; Solutions **525**. Applicable installed depth heuristics still pass after root's homepage compaction. Contact has **504** main words and is not artificially padded to another page type's threshold.

With the same corrected rubric applied before and after: **On-page 76.43 → 100.00, AEO 61.43 → 95.00, onsite E-E-A-T evidence completeness 36.67 → 42.50**. The final original-data increment is 3.33 points for the published local dataset, with no client-proof increment. These are skill-derived audit heuristics with the scope and evidence limitations above, not validated ranking/citation predictions. AEO's remaining five points require named, credentialled answer ownership; adding a fictional reviewer would not close that gap. E-E-A-T continues to lack genuine credential, client outcome and external recognition evidence.

Root retains final mobile containment/link/focus checks, full responsive suite and fresh mandatory dependency security gate. This corpus audit does not declare those results passed or claim a live deployment.
