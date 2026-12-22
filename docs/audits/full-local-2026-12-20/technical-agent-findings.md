# Technical SEO and agent readiness: fixed local baseline

For the latest build, speed medians and completed validation use the [mobile follow-up](../mobile-followup-2026-12-21/REPORT.md). The numeric acceptance checkpoint below is historical.

Final acceptance, 21 December: [FULL-AUDIT-REPORT.md](./FULL-AUDIT-REPORT.md) supersedes the intermediate corpus figures and pending status below. Final HTML is **71,647 bytes**, Technical **97/100**, expanded local AI **95/100**. Final mobile median TBT **381.33 ms** retains the 3-point diagnostic gap; desktop median **35.48 ms** passes. Production build, lint, types, 12 unit tests, 13 HTTP tests and 105 browser cases pass (3 not applicable); final fresh dependency scan reports zero. No deployment occurred. The following checkpoint is preserved for traceability.

## Verified after-corpus update

Evidence captured **2026-12-20 19:44:45 UTC** in `reports/skill-followup/full-audit-after-criteria.json`:

- Initial homepage HTML is **76,191 bytes**, passing the unchanged100,000byte raw-HTML budget. Before was234,855bytes.
- Homepage Markdown is **10,818 bytes**. All **68 meaningful shared homepage-copy strings** (at least25characters; URL/slug fields excluded) occur in both normalized initial `<main>` HTML and Markdown. No missing strings in either representation. This verifies meaningful content parity across the complete shared overview, not byte-identical formatting.
- The owner-expanded local AI heuristic is now **95/100 — 19/20**, up from85. Fixed: Markdown parity and raw HTML budget. Remaining failure: owner-deferred verified `sameAs`. This is **not actual hPanel AI Readiness**, and it is not Google's Lighthouse Agentic Browsing fraction.
- The older narrow mechanical discovery checklist is separately **7/7 (100%)**. It omits the broader sameAs criterion and must not replace95with100in the expanded checklist.
- Rebuilt Organization/ContactPoint JSON-LD contains Country entities for India, Canada, United Kingdom and Germany. Source Service schema uses the same delivery scope. No foreign offices added.
- Technical final score remains pending root's final mobile/desktop TBT trials. Other on-site source/HTTP checks pass; external field INP/TLS/indexation/WAF observations remain unmeasured.

The following sections preserve the baseline and original findings. Final complete responsive QA and a fresh security gate are still required after the combined changes; the root agent owns those checks.

Installed `seo-technical`, `seo-agentic` and `seo-schema` skills supplied the criteria. This is an explicit on-site heuristic, **not** a complete search-engine assessment, Lighthouse Agentic Browsing fraction, or Hostinger score. Before/after must retain exactly these criteria and weights. See `technical-agent-rubric.json` for evidence behind every item.

- Technical on-site baseline: **97/100** (100 allocated points, 3 lost to measured mobile main-thread blocking). Lab TBT is a diagnostic budget, **not field INP**. External transport, index coverage and field CWV remain unmeasured, so this must not be labelled a complete production Technical SEO certification.
- Owner's expanded local agent-readiness baseline: **85/100**, 17 of 20 equal-weight checks passed. Three gaps: incomplete Markdown parity, homepage raw HTML over the explicit100KBbudget, and deferred verified sameAs. Core seo-agentic excludes brand signals; sameAs is included here only because the owner specifically requested that additional AI finding. Keep this distinction in the final report.
- Actual Hostinger AI Readiness: **not measured**, no access request pending. Actual Lighthouse Agentic Browsing X/N: **not measured**. Never substitute this local heuristic for either.

## Concrete findings

1. **Markdown parity (medium, code fix available):** `homepageMarkdown()` returns 2462characters of directory/contact information while the visible homepage contains differentiators, technology, process and AI sections. The installed discovery guidance asks for content-equivalent Markdown. Root owns this fix. Verify meaningful section coverage and accurate links/contacts; do not add text only for score points.
2. **Raw HTML/token budget (medium, still open):** actual homepage234855bytes; the prior sprite change reduced243457bytes but does not meet100000. The separate Markdown response does not change this finding. Reduce duplicated decorative markup and hydration work while preserving SSR copy and all tested behavior. Googlebot's2MB fetch cap is a separate criterion and already passes.
3. **Measured mobile blocking (medium):** accepted baseline mobile trials97/91/90, medianTBT360.5ms; fixed diagnostic threshold200ms. DesktopmedianTBT176ms passes. LCP/CLS lab checks pass. Root owns profiling; real-user INP remains unknown.
4. **Entity service scope (low, implemented in lib/seo.ts):** replace unbounded Service areaServed Worldwide with explicit Country entities for India and the already-disclosed Canada/United Kingdom/Germany delivery markets; add the same scope to Organization/ContactPoint. These are delivery areas, not new offices. Rendered schema/visible delivery text must agree after rebuild. This improves accuracy, not missing social proof or real rankings.
5. **Verified sameAs (known absence, owner-deferred):** do not invent profiles or silently mark it passing. This is a GEO/entity and owner-requested AI gap, not a requirement for browser agents to operate.

## Additional coverage

Reviewed semantic JSON-LD beyond JSON syntax: consistent absolute Organization/WebSite IDs, service provider references, self URLs, breadcrumb positions, AboutPage/ContactPage linkage and FAQ content in initial HTML. No fabricated ratings/reviews found in the sampled14approvedpages. FAQPage is informational; no rich-result/citation benefit was used in scoring.

Robots correctly separates purpose-specific fetch access from training-use signals. All listed public crawlers may fetch; `ai-train=no` is a use policy rather than a Disallow rule. Do not change the training policy for a score. `Google-Extended` access is not a Google Search indexing signal.

Missing ARD catalog returns404 rather than a soft404. Because catalog discovery is optional and not advertised, it is not a failing protocol implementation. MCP server-card path is a custom discovery endpoint; do not call it a standardized well-known location or add A2A/UCP/OAuth metadata for services the site does not operate.

Security evidence is prior local online dependency scan0 and configured headers, not a blanket vulnerability guarantee. Root must run a fresh passing `npm run security:check` plus required build/lint/type/unit/HTTP/responsive checks after final changes; deployed dependencies remain separately unverified.
