# Local cache/indexing fixes and fresh live comparison

Recorded 2026-12-22T17:35:53.774Z. Dev base b67cbe90ea43b2a57fbabf271b451c7a079cdd93; local build cXNJDQgh0ki5U1fy3w2Py. **No push or deployment.**

The owner chose local fixes/report after the tool refused access to the open Opera Hostinger dashboard. The public site changed during this audit: the compact homepage, native sections, service planning examples and visible source attribution are now live. This rollout was not performed by this agent. Exact public source revision remains unverified.

## Seven-category comparison

Scores use the same installed-skill-derived evidence weights, not Google ratings, citation probabilities or Hostinger scores. Technical points do not override crawl exclusion. The previous-live column is the preceding saved public audit; these are not a controlled before/after deployment experiment.

| Category /100 | Previous live | Current live | Fixed local |
|---|---:|---:|---:|
| Technical SEO | 68 | **74** | **100** |
| On-page SEO | 70.71 | **100** | **100** |
| Content / E-E-A-T evidence | 36.67 | **44.58** | **44.58** |
| AEO readiness | 41.43 | **95** | **95** |
| GEO readiness | 56 | **85** | **90** |
| Performance / UX | 85.10 | **99.30** | **99.30** |
| Local / International readiness | 70 | **85** | **85** |

Live Technical has 74 confirmed points plus 6 unverified points (server dependencies and verified search-bot parity). GEO loses5 robots-access points relative to local. Current public content, source references, first-party local dataset and diagrams were actually checked; no client outcome or named expert was invented.

## Indexing and cache outcome

| Check | Current live | Fixed local |
|---|---|---|
| Approved search pages |14/14 noindex,nofollow|14/14 index,follow|
| robots.txt |Disallow:/; no Sitemap directive|Public crawler Allow:/; canonical Sitemap directive|
| Sitemap URLs / lastmod |0 /0|14 /14 maintained revision dates|
| Homepage/robots/sitemap cache |no-store already observed in new rollout|no-store|
| Service/other content HTML |s-maxage=31536000 still observed|public,max-age=0,must-revalidate; CDN no-cache|
| Fingerprinted JS/CSS |not mutated by this task|immutable caching preserved|

Public Google indexed-URL coverage was not measured. Robots blocking does not prove zero indexed URLs. [Google documents the robots/noindex distinction](https://developers.google.com/search/docs/crawling-indexing/block-indexing). Spoofed Googlebot/Bingbot UA requests return403 from this runner; this is not proof that verified crawler IPs are blocked, and bot protection should not be disabled to satisfy a spoof test.

## Fresh performance and regression evidence

Lighthouse13.9.1; default simulated mobile/desktop presets; same Chromium1248; three sequential runs per origin/device. No preset tuning, selected best score or concurrent build/browser test suite. All twelve raw results and traces are retained. These lab values are not fieldINP/CrUX.

| Origin/device | All runs | Median | TBT median |
|---|---|---:|---:|
| local mobile |97/98/98|**98**|164ms|
| local desktop |100/100/100|**100**|0ms|
| live mobile |98/98/98|**98**|171ms|
| live desktop |100/100/100|**100**|0ms|

**Mobile99 remains unverified.** Previous accepted local99/desktop100 belongs to an earlier measurement window; current medians are not relabelled99. Homepage main HTML and all10 initial JS/CSS assets are byte-identical to that accepted code; no frontend payload was added. Local raw HTML remains92,650bytes, current live89,903bytes (different indexing/analytics configuration). Current mobile TBT median is below200ms, but the first local sample is exactly200ms; not every sample is strictly below200ms. CPU benchmarks and all trials are in audit-data.json.

## Shipped local safeguards

- Production packaging validates generated robots, sitemap route set/dates, all14 page canonicals and indexable metadata before producing the standalone bundle. An excluded public production build fails. Intentional staging stays excluded.
- Content HTML revalidates instead of advertising a one-year shared-cache lifetime. Existing homepage/discovery no-store behavior and immutable hashed assets are preserved.
- Standalone /release.json exposes build ID, source base revision/dirty status and lockfile fingerprint with noindex/no-store. It contains no credentials and is rollout evidence, not a production scan.
- npm run verify:live compares the exact tested artifact and fails on unknown build, crawl block, noindex, missing sitemap URLs/dates or stale shared caching. Local passes; current live correctly fails.

## Security and QA

Fresh npm run security:check passes at 2026-12-22T17:35:53.581Z:0 at every severity, installed/locked dependencies match and patched vendor floors pass. Next/@next/env15.5.31 and nested semver policy are preserved. This certifies this local dependency snapshot only. **Production dependency vulnerability count remains unverified.**

Lint, typecheck, guarded production build,15 unit tests,15 HTTP tests and111 responsive browser cases pass;3 cases are not applicable,0 failures/flakes. Six widths320–1920px. Live safe browser journeys pass72/72 with no page JavaScript errors. No enquiry or write request was sent. Final anchor checks wait for smooth scrolling to reach the target; both widths focus the destination and land within220px. Empty contact fields show4 readable errors. The earlier400ms intermediate-scroll observation is retained rather than discarded.

Live public Next indicator15.5.31; trusted TLS1.3 certificate covers apex/www and expires8March2027. CSP/frame/nosniff/referrer/permissions headers are present. HSTS remains opt-in/unobserved live; inline CSP allowances remain hardening observations. No exploit, fuzzing or intrusive probing was performed.

## Pending and deployment instructions

All sameAs and proof-dependent P1–P8 items stay in Pending_Task.md. AEO lacks named substantiated expertise; GEO also lacks verified profiles; Local lacks verified complete address, original photos and business-profile evidence; E-E-A-T needs real projects, credentials, supported company figures, reviews and independent recognition. Generic code/schema cannot supply these facts. [Google helpful-content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) emphasizes sourcing and demonstrable expertise. **Actual hPanel AI Readiness is unmeasured.**

When hosting work is resumed, deploy the intended Dev revision with NEXT_PUBLIC_SITE_URL=https://aarysoft.com and SITE_INDEXABLE=true at build AND runtime; remove stale exclusion overrides. Use npm ci, npm run security:check, npm run build:production and npm run start. Verify the correct origin build before purging Hostinger/CDN output. Run the security gate inside the actual deployed checkout and npm run verify:live against the matching artifact, then repeat public QA. A separate hosting rebuild has a different build ID and must be compared to its own artifact.

## Evidence

[Every criterion, weight and measurement](audit-data.json); [raw live/local corpus, browser, Lighthouse and security references](../../../reports/live-remediation/); [pending owner evidence](../../../Pending_Task.md). Raw full-corpus checks, local/live deployment verifier receipts, semantic comparisons and asset hashes are retained in the workspace.
