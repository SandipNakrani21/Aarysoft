# Remaining work after the local fixes

The complete measurements and acceptance status are in [FULL-AUDIT-REPORT.md](./FULL-AUDIT-REPORT.md). The all-category99 target must stay open where a measured check fails or genuine evidence is unavailable.

| Priority | Item | Dependency / next action | Verification / failure condition | Leading indicator |
|---|---|---|---|---|
| High | Reproducible mobile/desktop99 | Restore an idle, stable test runner; do not close unrelated user apps without authorization. Current runner benchmark also falls on a separate static control page. | Three sequential default Lighthouse trials per device, all retained; median99+ is required to claim the target. Keep the low-score sets, too. | Benchmark distribution, TBT, main-thread tasks and every device trial |
| High | Named answer ownership and expertise | Owner-approved real names, roles, experience and relevant credentials | Match the biography and credentials to the actual author/reviewer; no invented person, endorsement or review date | The existing AEO/E-E-A-T/GEO evidence checks change only when verified content is published |
| High | Genuine client and business evidence | Approved project names, client consent, source records for outcomes/company figures and genuine testimonials | Clear provenance, dates, scope and permission; demonstrations and the site's own local dataset cannot substitute for client results | Fewer unsupported scale/outcome statements; published consented case evidence |
| High | Public indexing and production security | Future hosting deployment is separate; owner excluded Hostinger access in this work | Fresh public robots/sitemap/canonical/CDN checks, deployed revision and dependency scan; a local0 scan never establishes deployed security | Public approved routes become indexable, sitemap contains14 URLs, actual deployed scan/revision recorded |
| Medium, owner-deferred | Official profiles / sameAs | Verified official profile URLs from the owner | Open the actual profile and confirm same entity; no namesakes, invented URLs or a messaging URL used to fill the field | Expanded local AI checklist's remaining5points; GEO entity check |
| Medium | Complete local-business evidence | Verified region/postal address, authentic attributable office/team photographs, verified Google Business Profile link | Confirm ownership/location/provenance; the existing Google Maps link is an address search, not a verified pin | The three remaining5-point local checks become evidenced |
| Informative | Real AI visibility and field experience | Actual public deployment, real crawlers/assistant responses, field measurements | Repeat genuine queries and label the provider, date and geography; fieldINP is not replaced by labTBT | Search/entity proxy recheck on2027-01-19; real citation and field data when available |

Every future push/publish requires a new passing `npm run security:check` on that exact manifest/lockfile. Runtime/dependency changes also require lint, TypeScript, unit tests, `npm run build:production`, guarded production startup, HTTP and responsive checks. Any vulnerability, invalid audit response, network failure or installed/locked drift blocks release.

Do not alter the frozen weights or omit missing evidence merely to reach99. Regenerate the numeric summary only after current QA and all six speed reports exist:

```powershell
npm.cmd run security:check
node scripts/summarize-local-audit.mjs
```

The summary validates rubric arithmetic, current lockfile identity, scan freshness, the actual audited origin and that speed trials were captured after functional QA. It does not run the unavailable installed-skill Python launcher or claim its report-schema validation.
