# Follow-up towards the 99 target

> Historical checkpoint, superseded by [the skill-based follow-up](./skill-based-before-after.md). The owner subsequently confirmed the installed SEO skills as the rubric source and excluded Hostinger access. Requests for a scoring source or hosting sign-in below are historical, not pending actions. The scores here describe the earlier build, not the latest build.

Status: **functional QA passed; release and the all-category 99 target remain blocked.**

Work continues on the isolated `Dev` checkout. Earlier changes and the original dirty main checkout are preserved. No push or deployment has been performed.

## Before scores and comparability

| Category | Owner-provided before | After status |
|---|---:|---|
| Technical SEO | 87.0 | Original scoring criteria/weights needed for comparable rescoring; public indexing still requires deployment |
| On-page SEO | 96.7 | Same-method rescore pending |
| Content / E-E-A-T | 67.5 | Decision guidance and disclosure improved; verified expertise and client evidence cannot be invented |
| AEO | 91.7 | Eight service pages now expose explicit fit, alternative, discovery and acceptance guidance in HTML |
| GEO | 56.7 | About/Contact pages identify the existing organization; external profile linkage remains owner-deferred |
| Performance / UX | 70.5 | Original aggregate rubric unknown; direct mobile/desktop measurements are recorded separately |
| Local / International SEO | 87.5 | Surat address, remote delivery, enquiry hours and international scheduling clarified |

These supplied category values have not been independently reproduced. Their audit/report and scoring checklist were requested. Replacing the methodology to manufacture 99 would not establish a valid before/after result.

The last measured local build before this follow-up scored **95 mobile / 94 desktop** in single Lighthouse runs. Original live measurements were **85 mobile / 91 desktop**. The historical reports and the new runs use different deployment environments; local results do not prove the public site's performance.

## Changes in this follow-up

- Extract the optional animated hero into a separate module, loaded after desktop interaction. Initial HTML retains the static artwork and all meaningful copy; phones do not download the animation merely to show a static background.
- Give menu readiness its own small button component so enabling controls does not rerender the whole navbar. Controls still wait for their handlers before accepting a first click.
- Replace the unsubstantiated 24-hour response/free-estimation CTA with “Discuss your project / Request an estimate”.
- Add distinct decision guidance to all eight service pages: suitable use cases, existing-product alternatives, discovery inputs and acceptance checks. These are planning recommendations, not invented client outcomes or quotations.
- Explain the scope of service guidance and first-party company figures in the editorial policy.
- Add linked AboutPage and ContactPage JSON-LD using the existing Organization identity, without invented offices, ratings, people or social profiles.
- Clarify that 24/7 enquiry availability is not a response-time or staffing guarantee. International delivery is described as remote work with agreed meeting times.
- Update only the sitemap dates for the homepage, About/Contact and eight materially changed service pages.
- Extend HTTP checks for server-rendered service guidance and entity linkage, and responsive checks for the new content.

## Remaining evidence and access

- Hostinger browser access now works, but hPanel redirects to its login page. The owner must sign in before the actual AI Readiness score, hosting environment, deployed dependency scan or revision can be inspected.
- Original seven-category scoring criteria/weights are needed to reproduce those before values and produce comparable after values.
- Official profile URLs remain deferred. Approved expert identities, publishable client references and support for business figures remain owner inputs; no namesake profiles or fabricated reviews will be added.
- Actual AI visibility, independent reputation and field Core Web Vitals cannot be certified as 99 by changing source files.
- The raw homepage HTML budget remains a separate finding; the existing small Markdown representation does not make the HTML itself smaller.

## Recorded performance runs

The build reports **175 KB** of homepage first-load JavaScript, compared with 177 KB before this follow-up and 190 KB at the start of the earlier work. That byte reduction does not prove the 99 performance target.

| Local Lighthouse performance | Historical before, one run | New runs | New median |
|---|---:|---|---:|
| Mobile | 95 | 69, 71, 70 | **70** |
| Desktop | 94 | 98, 69, 67 | **69** |

All six new runs score 100 for Lighthouse technical SEO, accessibility and best practices. They do **not** pass the requested performance target. No favorable sample is substituted for the median.

The machine's Lighthouse benchmark index varies from **636.5 to 1637** during the new runs, compared with **2410.5** in the historical mobile sample. This is not a controlled before/after environment. The cause of the variation has not been isolated; these measurements cannot establish a causal code improvement or regression. Stable-runner profiling and a fresh production measurement remain required. Historical 95/94 results must not be presented as the current after scores.

## Functional verification

- `npm run build:production`: passed, including the online security gate and standalone packaging.
- Lint and TypeScript: passed. Unit/security tests: **12 passed**.
- Production HTTP tests: **12 passed**, including all eight service guides and AboutPage/ContactPage entity linkage.
- Responsive browser tests: **81 passed, 3 not applicable**, across 320, 390, 768, 1024, 1440 and 1920 pixels. The suite covers new guide readability, menu readiness and focus, no-JavaScript content, agent tools, analytics consent, forms and editorial pages.
- Fresh final `npm run security:check`: **passed, zero vulnerabilities at every severity**, with installed/locked dependency verification. This covers the local Dev checkout; the deployed dependency tree remains unverified. No push or deployment has occurred.

The public site must be verified separately after deployment. The live recheck still returns blocking robots/noindex directives and an empty sitemap.

See [all measured samples and validation evidence](./99-target-measurements.json). Production work is waiting for owner sign-in at the prepared Hostinger login tab. The original seven-category scoring rubric is also still pending.
