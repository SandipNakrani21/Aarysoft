# Dependency patches and agent-readiness verification

Verified 2026-12-22T17:51:38.877Z; branch Dev, base b67cbe90ea43b2a57fbabf271b451c7a079cdd93, local production build xuWpz52IMK2gpXmf95Abc. Local changes only; not committed, pushed or deployed. Original dirty D:\Aarysoft checkout remains untouched.

## Dependency findings

| Reported package | Before | Installed/locked after | Finding scope |
|---|---|---|---|
| hono |4.13.27|**4.13.28**|Three reported advisories fixed by the official security release|
| flatted |3.5.0|**3.6.1**|Official Go-port patch; JavaScript entry points unchanged; distribution updated as requested|

[Hono4.13.28 security release](https://github.com/honojs/hono/releases/tag/v4.13.28) identifies GHSA-mw99-gmf7-9h45, GHSA-c3fr-c59r-vjqg and GHSA-fp85-3h2p-83r3. [flatted3.6.1 release](https://github.com/WebReflection/flatted/releases/tag/v3.6.1) identifies GHSA-w3xw-5r53-33f3 and explicitly limits the fix to Go; this Next.js site uses the JavaScript tooling, not that port. This is not evidence of four exploitable Node.js paths.

Only two locked dependency versions changed. Patched transitive overrides preserve the compatible Hono4.x line and flatted3.x line. Next/@next/env15.5.31 and nested semver floors remain unchanged.

The baseline public npm audit returned0 despite the newly confirmed vendor releases. The security policy now independently rejects older Hono/flatted versions at any nesting level, including installed/locked drift on offline startup. A regression test proves a clean registry response cannot override these floors. No audit finding was suppressed or ignored.

Final npm run security:check: **0 at every severity**, 2026-12-22T17:51:38.421Z, lockfile SHA256 4928d47b3ff918f7c908fe07342d594daf840a9ff7b2f74d414b520a114bdbe3. Actual production dependency count and the Hostinger scanner result remain unverified; the local scan does not patch an already running deployment.

## Agent-readiness checks

| Requested finding | Rebuilt local production | Public site recheck |
|---|---|---|
| GPTBot/ClaudeBot/ChatGPT-User/Google-Extended/PerplexityBot fetch rules |Explicit public Allow rules pass|Global Disallow:/ remains|
| Sitemap lists pages |14 approved canonical URLs|Empty sitemap remains|
| Sitemap declared in robots |Sitemap:https://aarysoft.com/sitemap.xml|Directive absent|
| Every sitemap URL has lastmod |14 maintained real content-revision dates|No URLs/dates|
| Organization sameAs |Pending verified official profile URLs|Pending; no invented profile added|

Existing production-indexing fixes and guards are preserved and retested. Staging remains excluded. Do not remove staging protections or manufacture fresh lastmod dates on every dependency build. Actual hPanel AI Readiness was not measured, and no99/100 guarantee is claimed.

## Validation

- Lint, typecheck,16 unit tests and guarded production build pass.
-15 HTTP tests pass, including MCP initialization/read-only calls, all32 content routes, approved indexing policy, canonical host redirects, cache headers and agent discovery.
- Responsive suite:111 passed,3 not applicable,0 failures/flakes across320/390/768/1024/1440/1920px.
- Local release verification passes for this exact rebuilt artifact.
- Homepage raw HTML remains92,650bytes; main HTML and all10 initial JS/CSS assets are byte-identical. Speed was not retested in this dependency-only follow-up; the preceding measured mobile98/desktop100 results are not relabelled as new measurements.

## Production follow-up and deferred proof

The owner previously selected local fixes/report after Hostinger/Opera access was refused; no new hosting access or deployment was attempted. To clear the public findings, publish these Dev changes, install the exact lockfile with npm ci, run npm run security:check, build using npm run build:production, and start with npm run start. Align NEXT_PUBLIC_SITE_URL=https://aarysoft.com and SITE_INDEXABLE=true at build and runtime; remove any stale hosting exclusion override. Verify the correct origin before purging CDN output. Scan the actual deployed checkout, check release identity and rerun the real Hostinger findings.

All P1–P8 proof-dependent items and Organization sameAs remain pending in [Pending_Task.md](../../../Pending_Task.md). No namesake profiles, expert identities, credentials, client outcomes or address facts were invented.

[Full verification receipt](verification.json); raw local corpus, browser report, dependency before/after evidence and initial-asset hashes remain in reports/dependency-followup/.
