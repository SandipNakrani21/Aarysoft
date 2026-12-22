# Repository security and release rules

The owner requires a fresh, passing dependency security check before reporting any code task complete, pushing, or deploying. Resolve every reported vulnerability, rerun the check, and report a blocked status if the scan cannot pass. Verify the deployed revision separately before reporting production security complete.

- Run `npm run security:check` before pushing or publishing. Any severity, invalid audit response, network error, mismatched installed/locked dependencies or vendor-known vulnerable version blocks release. Do not report an unavailable scan as clean.
- Keep Next.js and `@next/env` on the same vendor-patched version. Resolve every nested vulnerable semver occurrence. Retain and update the confirmed minimum safe versions in `scripts/security-policy.mjs` as new advisories require.
- Use `npm run build:production` for the public Hostinger build and `npm run start` for production startup. These commands enforce the security and indexing checks; do not bypass npm lifecycle scripts, hooks or validation to obtain a passing build.
- Install the checked-in pre-push hook with `npm run security:install-hooks` after cloning if npm prepare was skipped. Audit the same package manifest and lockfile as the pushed revision, not a different working copy.
- After dependency or runtime changes, run lint, typecheck, unit tests, production build, HTTP checks and the responsive browser suite. Preserve user changes and never claim a local scan patches an already-running public deployment.
- Do not fabricate a Hostinger AI Readiness score or claim95+ without a fresh measured hPanel result. Public deployment and CDN verification require the actual hosting account.
- Organization `sameAs` is deferred until the owner supplies verified official profile URLs. Keep this in `Pending_Task.md`; do not add invented or namesake profiles.
