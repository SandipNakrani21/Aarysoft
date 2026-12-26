# Aarysoft Technologies — Website

Premium marketing site for Aarysoft Technologies, built with Next.js App Router,
TypeScript and Tailwind CSS v4. Server-rendered and statically prerendered for
SEO, with native scrolling, readable server content and a full set of entrance,
hover and scroll animations.

## Running it

### Security gate before every push and build

Run `npm ci` and `npm run security:check` before publishing. This checks the exact installed/locked Next.js versions, vendor-confirmed patched floors (Next 15.5.31 / 16.5.2 and semver 6.3.2 / 7.8.6), Hono4.13.28+ on the approved4.x line, the flatted3.6.1+ distribution floor on3.x, and all vulnerability severities in the public npm audit. Both floors are verified against official release notes. The flatted advisory concerns its Go port; this Node.js site does not execute that port, and the distribution is still upgraded for scanner consistency. Registry errors, timeouts or any reported vulnerability block the gate. An audit returning zero does not override known vulnerable package floors.

`npm run build` and `npm run build:production` run the online gate first. `npm run start` verifies the installed/locked patched versions offline before listening, so service restarts do not depend on registry availability. `npm install` / `npm ci` installs `.githooks/pre-push` via `prepare` for local checkouts; `npm run security:install-hooks` reinstalls it. The hook audits the exact dependency files in each pushed revision and refuses a mismatch with the checked working tree. Do not bypass the hook with `--no-verify`, `--ignore-scripts` or an alternate build/start command.

GitHub Actions checks security on pushes, PRs and daily scheduled runs. Dependabot checks npm updates daily. Protect the production branch with the required Website quality/verify check and configure Hostinger to build using the npm commands above. Repository code cannot enable remote branch protection or stop an account owner from bypassing controls; confirm those settings in GitHub/hPanel before deployment. The security gate covers known dependency advisories, not a guarantee that no undiscovered vulnerability exists.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 3000 |
| `npm run build` | Production build (prerenders every route) |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript check, no emit |
| `npm run lint` | Noninteractive TypeScript/React hook lint checks |
| `npm test` | Browser regression suite after installing Chromium |
| `npm run test:unit` | Phone validation, indexing, security-policy and build-output tests (Node 24) |
| `npm run test:http` | Route, security, share-image and homepage-design checks against a running production server |
| `npm run verify:live` | Checks a deployment against the locally tested build |

Do not run `npm run build` while `npm run dev` is running — the build replaces
`.next` underneath the dev server and its chunks start 404ing. Stop the dev
server first, or build, then restart dev.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project**, import the repository and keep the detected Next.js defaults.
3. Configure the approved production URL and indexing policy using `.env.example`, then deploy. Verify all business contact details before launch.

Every push to the default branch redeploys production; other branches get preview URLs.

The committed `.env.production` supplies the approved public origin (`https://aarysoft.com`) and enables production indexing for standard Next.js builds. Host environment variables take precedence. Vercel previews stay noindex; staging must explicitly set `SITE_INDEXABLE=false`. Development does not load `.env.production`. It also sets `ENABLE_HSTS=true`; a host variable of `ENABLE_HSTS=false` overrides it and removes the header.

### Hostinger production deployment

Agent-readiness changes register two public read-only WebMCP tools from `/agent-tools.js` on page load, before React hydration is required. Feature detection prefers `document.modelContext` and supports the legacy navigator surface; unsupported browsers remain usable. Tool execution forwards cancellation signals and returns actionable HTTP errors. No forms are submitted by these tools.

The production robots policy explicitly permits public paths for OAI-SearchBot, GPTBot, Claude-SearchBot, ClaudeBot, Claude-User, ChatGPT-User, Google-Extended and PerplexityBot while retaining the private API-path rule and independent training-use signal. Staging remains blocked. The sitemap lists only approved canonical public pages and uses maintained content-revision dates from `data/content-revisions.ts`; update those dates for meaningful changes, not on every build.

The homepage remains prerendered with its complete text/navigation available without JavaScript. Its sections are server components, and only interactive parts hydrate. The compact `/index.md` and negotiated Markdown alternatives remain available without user-agent content swapping. Test actual Hostinger token thresholds after deploying; a byte reduction is not a guaranteed scanner pass.

Use `npm run build:production` as the build command for the approved Hostinger deployment at `https://aarysoft.com`. It sets the canonical origin and enables indexing before Next.js builds the pages, robots rules, sitemap and response headers. The normal start command is `npm run start`. Use `npm run build` with `SITE_INDEXABLE=false` for staging. Vercel previews stay excluded with the normal build command.

Both build commands produce `.next/standalone/server.js` and copy the public assets and browser chunks into the bundle. Hostinger's Next.js preset can launch this entry automatically when the output directory is `.next`. Locally, `npm run start` checks the installed dependencies and runtime configuration before launching the same entry. Production instrumentation preserves `Vary: Accept` alongside Next.js RSC headers and sets `no-store` for the homepage, robots.txt and sitemap.xml in both launch paths.

Startup checks that the runtime canonical origin and indexing policy match the build. A stale host override fails clearly instead of serving contradictory robots metadata and response headers. Set `NEXT_PUBLIC_SITE_URL=https://aarysoft.com` and `SITE_INDEXABLE=true` for both production build and runtime. `www.aarysoft.com` permanently redirects to the apex, retaining path and query. The host/CDN may need a one-time cache purge after deployment, and must forward the original Host header for the application redirect to apply.

Hostinger's generic `npm run build` also loads the committed production defaults. Remove any stale host override of `SITE_INDEXABLE=false`, or set `NEXT_PUBLIC_SITE_URL=https://aarysoft.com` and `SITE_INDEXABLE=true` in hPanel. If you change these settings, run a fresh build through Redeploy so Next.js regenerates the HTML, headers and sitemap. Purge the host/CDN cache after deployment if it continues serving the previous robots rules or headers.

`lib/indexing.ts` lists the pages approved for search. Page robots metadata and the XML sitemap use that same policy. It covers 26 pages: the main pages, the eight services, the insights list and its seven guides, and the Work page with three client projects. The two private-system projects, work demonstrations, careers and legal notices remain publicly readable with `noindex, follow`. When approving another page, add it to `lib/indexing.ts`, `data/content-revisions.ts`, `scripts/validate-production-build.mjs` and the page list in `tests/http.test.mjs`. The preview build blocks crawling and publishes an empty sitemap.

### Agent discovery

The robots file permits public crawling and declares `Content-Signal: search=yes, ai-train=no`; non-indexable builds remain blocked. Agents can retrieve `/llms.txt`, `/index.md`, or request the homepage with `Accept: text/markdown`. The homepage advertises these formats in its `Link` header. `/mcp` is a public, stateless, read-only Streamable HTTP endpoint; its discovery card is at `/.well-known/mcp/server-card.json`. WebMCP tools register on supported browsers. No tool submits forms, accesses private data, or changes state. For organization identity, set verified social profile URLs or comma-separated `NEXT_PUBLIC_DIRECTORY_PROFILE_URLS`; do not use placeholder profiles.

## Where the content lives

All copy and data is separated from the components, so most updates need no
component changes.

| File | Contents |
| --- | --- |
| `lib/site-config.ts` / `data/site.ts` | Company configuration / footer navigation |
| `data/services.ts` | The eight services and every field of their individual pages |
| `data/service-summaries.ts` | Search titles, definitions and descriptions for the services |
| `data/homepage-copy.ts` | Homepage introduction, FAQs and the headings used in its Markdown version |
| `data/solutions.ts` | Solution cards |
| `data/company.ts` | Industries, process steps, differentiators, values, statistics, technology stack, testimonials |
| `data/portfolio.ts` | Client projects, their pages and the six shown on the homepage |
| `data/work.ts` | Demonstration platforms and their pages |
| `data/insights.ts` | Articles, categories and body copy |
| `data/insight-notes.ts` / `data/insight-details.ts` | Article summaries, worked examples and references / further sections and FAQs |
| `data/careers.ts` | Open roles, benefits, culture points |

### Content still needed from the business

- **Testimonials** in `data/company.ts` — five client reviews the owner confirmed as approved on 26 December 2026. Add only quotes the named client has approved.
- **Client projects** in `data/portfolio.ts` — only visible features or confirmed scope. Add results, technologies or a wider contribution when the client confirms them.
- **Demonstrations** in `data/work.ts` — labelled, with no client names or numeric results.
- **Company figures** in `data/company.ts` — shown as company-reported; supporting records have not been published.
- **Named author or reviewer** for the guides, which currently use an organizational byline.
- **Full postal address** and official profile URLs.

Vacancies are optional: `openRoles` in `data/careers.ts` is empty, which shows the
speculative-application message. See `OWNER_PROOF_REQUIRED.md` for the evidence needed.

## Design system

Brand tokens live at the top of `app/globals.css`; lavender and gold are set in `lib/brand-gradient.ts`. The five base colors are
listed below; derived neutral tints and official third-party logo colors are permitted:

| Token | Value |
| --- | --- |
| `--color-lavender` | `#C5BAF6` |
| `--color-gold` | `#FBD782` |
| `--color-black` | `#0D0C15` |
| `--color-gray` | `#F4F4F4` |
| `--color-white` | `#FFFFFF` |

Greys are tints of the brand black rather than neutral greys, so the whole
palette stays in one family. The brand gradient is `--gradient-primary`, set in
`lib/brand-gradient.ts`.

Type uses Poppins throughout, in weights 400 to 700.

The root font size is fluid: 16px up to 1280px wide, rising to 20px by 1920px.
Because the design is sized in rem, type, padding and gaps all scale with it,
so a large display gets proportionally larger text instead of the same small
type stretched across more width. Below 1280px nothing changes, which keeps
phones and tablets exactly as they were.

Heading sizes are the `.hero-display`, `.fluid-display`, `.fluid-h2`,
`.fluid-h2-narrow` and `.fluid-h3` utilities. Each maximum is expressed in rem
so it rises with the root size, and each is chosen to still fit its column once
the container stops growing at `--container` — that is why the `vw` term is
never left to govern on very wide screens. Change the scale there rather than
per component.

Gradient-filled text (`.text-gradient`) is only used on the dark ground, where
it has sufficient contrast. On light surfaces headings stay in Deep Black with a
gradient rule drawn beneath them.

### Hover states

One rule, applied by what the element can carry:

| Element | Class | Hover |
| --- | --- | --- |
| Buttons | `.btn-cut` | Gradient wipes in behind the split outline |
| Filter pills | `.btn-gradient` | Gradient fills the background |
| Light cards | `.card-box` | Subtle lavender wash and accent border |
| Text-only links | `.link-gradient` | Readable text with lavender underline |

All of these are plain CSS in `globals.css` rather than Tailwind `before:`
variants, because those variants cannot target a hand-authored utility class.

`.card-box` defines the shared light card surface: a small lift, a subtle
lavender wash and an accent border. Dark `.svc-card` and technology-card variants
are intentional: their gradient hover changes all text to readable dark colors.

The wash lives on the card background-image layer rather than a pseudo-element,
which lets it paint above the card colour but below the content without any
wrapper markup — growing `background-size` from the bottom is what makes it
rise.

## Hero background

`components/visuals/HeroBackground.tsx` shows the still artwork first. On desktop
it then loads `AnimatedHeroBackground.tsx`: slow glows, the artwork with breathing
nodes and travelling signals, drifting points of light, and a vignette that
protects the headline contrast. Phones and reduced-motion visitors keep the
still artwork.

An optional video can play over that animated layer. Put the file in `public/`
and point `heroVideo` in `lib/site-config.ts` at it, for example
`"/hero-background.mp4"`. It is empty by default, so nothing is requested.

## Footer wordmark

The oversized "Aarysoft" in the footer is drawn as SVG text rather
than HTML. `textLength` pins the word to the full viewBox width and the SVG
scales to its container, so the name keeps its proportions at any screen size,
with no clamp per breakpoint, and can never wrap or be clipped.

The font size is chosen so the natural text width already matches the forced
width, which keeps the glyphs undistorted. If the wording changes, re-check
that: compare `getComputedTextLength()` with the textLength and adjust the
font size until they agree.

## Motion

All effects use CSS and the browser's own animation API. There is no animation
library: a small spring in `lib/spring.ts` covers pointer and scroll movement.

Keep the full animated design when optimising. Change how an effect loads, not
whether it exists. The HTTP and browser tests fail if a homepage section or one
of its main effects goes missing.

**Entrances**

- `components/layout/MotionController.tsx` — plays every scroll entrance and counter from one observer, and eases in each page after the first.
- `components/ui/Reveal.tsx`, `RevealGroup.tsx` — mark content that fades and rises, alone or as a staggered group.
- `components/ui/TextReveal.tsx` — line-by-line masked headlines. `TextReveal` plays on page load; `TextRevealOnScroll` plays when it scrolls into view.
- `components/ui/Counter.tsx` — figures that count up to the total already in the HTML.
- `components/ui/ScrollScene.tsx`, `ScrollSceneObserver.tsx` — section-level entrances on the homepage.

These components only add `data-rise-*` and `data-count` attributes, so they
render on the server and need no hydration. The controller holds back only
content that is still below the screen, using a `data-wait` attribute, and
releases it when it scrolls into view or receives focus. Without JavaScript the
attribute is never set, so nothing is hidden.

**Pointer and scroll effects**

- `components/ui/Parallax.tsx` — background drift, and panels that settle to full size as they arrive.
- `components/ui/Magnetic.tsx` — buttons that lean toward the pointer.
- `components/layout/DesktopEffects.tsx` — loads the cursor ring on the first mouse movement and the progress bar on the first scroll.
- `components/visuals/HeroBackground.tsx` — shows the still artwork first, then loads its animated layer once the page has settled or the visitor interacts.
- `components/sections/WhyAarsoftSystem.tsx` — the capability circle that steps through as the page scrolls.

These run only on desktop with a precise pointer, except the capability circle:
it depends on screen width and becomes a highlighted list below 1024px.

**Navigation and page sections**

- `hooks/usePresence.ts` — keeps a closing menu on screen long enough to play its exit.
- `hooks/useGlide.ts` — slides the menu highlight and the active-link underline to their new place.
- `components/layout/AmbientPause.tsx` — pauses looping animations in sections that are out of view.
- `components/layout/SmoothScroll.tsx` — eases in-page anchor links. Page scrolling itself is native.

Everything honours `prefers-reduced-motion`: entrances do not run, pointer and
scroll effects are not attached, and looping animations stop.

## SEO

`lib/seo.ts` builds every page's metadata, so titles, descriptions, canonical
URLs, Open Graph and Twitter cards stay consistent. It also produces the
structured data: Organization, WebSite, BreadcrumbList, CollectionPage, Service,
FAQPage, BlogPosting, and the About, Contact and service WebPage types.

- `app/sitemap.ts` and `app/robots.txt/route.ts` generate `/sitemap.xml` and `/robots.txt` using the configured indexing policy.
- `public/aarysoft-social-preview.png` is the shared Open Graph and X preview. Older `/api/og` links redirect to the static image.
- The site URL behind canonical links and the sitemap is resolved in `next.config.mjs`. On Vercel it follows the project's production domain automatically; set `NEXT_PUBLIC_SITE_URL` only to override it.

## Accessibility

Semantic landmarks and headings, a skip link, visible focus rings, keyboard
operable navigation and accordions, labelled form fields with an error summary
that takes focus, and `aria-hidden` on every decorative graphic. Verified: one
`h1` per page, no skipped heading levels, and no unnamed controls.

## Current interaction and publishing behavior

- Contact prepares an email draft; visitors must send it from their own email app. Online enquiry delivery is deliberately deferred and no success message claims receipt.
- Client work and demonstrations are separate, labelled sections. Testimonials are published only with the named client's approval. No sample vacancy is advertised as an actual opening.
- Unconfigured/generic social profiles are hidden. Contact defaults use the business-confirmed inboxes and phone number.
- Google Analytics 4 is configured for production builds only and runs only on `https://aarysoft.com`, so local previews are never counted. It loads after a visitor chooses Allow analytics, and the choice can be withdrawn under Cookie settings in the footer.
- Hover links retain readable text and use lavender underlines. Cards retain white/subtle lavender surfaces and gradient accents; light-surface text uses readable dark tints. Official technology-logo colors are permitted exceptions.
- Homepage projects open as expandable panels, and the technology strip scrolls by itself. Headings and figures stay readable without animation.
- Navigation and service-choice projections are generated from authoritative data by scripts/generate-content.mjs before dev/build. Do not edit generated files.
- CSP currently permits inline scripts/styles for static Next hydration; it restricts sources, framing, objects and browser permissions. A stricter nonce/hash policy requires deployment verification.

See WEBSITE_AUDIT_2026-10-08.md for baseline findings and remediation status, and PENDING_FUNCTIONALITY.md for deliberately deferred work.

To build while development remains running, use NEXT_DIST_DIR=.next-audit for both build and production start. Never run simultaneous builds against the same output directory. Browser checks use TEST_BASE_URL when testing a separately running server.

### Public release and cache verification

Production packaging validates the generated 22-page sitemap, dates,
robots directives, canonicals and page indexing metadata before copying the
standalone bundle. An excluded public production build fails packaging.
Content HTML revalidates on every shared-cache reuse; homepage, robots, sitemap
and the release receipt use no-store. Fingerprinted Next.js assets retain
immutable caching. Existing cached responses still need a hosting/CDN purge.

The standalone bundle exposes /release.json (noindex, no-store) with its build
ID, source base revision/dirty status, lockfile fingerprint and packaging time.
This is rollout evidence, not a production dependency security certification.
After deploying this exact tested bundle, run npm run verify:live. To test the
local production server first, run npm run verify:live -- http://localhost:3004.
Any unknown receipt, missing URL/date, noindex or stale cache policy fails.
An independent hosting rebuild has a different build ID; compare against that
actual artifact rather than relabelling a local bundle as the deployed one.
