import fs from 'node:fs';
import assert from 'node:assert/strict';

// Enforces fresh security, completed QA, frozen rubric arithmetic, the actual
// origin and six post-QA Lighthouse reports before accepting any scores.
await import('./summarize-local-audit.mjs');
const dir = 'docs/audits/tbt-followup-2026-12-21/';
const cumulative = 'docs/audits/full-local-2026-12-20/';
const raw = 'reports/skill-followup/';
const read = path => JSON.parse(fs.readFileSync(path, 'utf8'));
const before = read(dir+'before.json');
const after = read(cumulative+'audit-data.json');
assert.ok(after.qa.expected>=111,'The expanded pre-hydration consent suite is required');
assert.notEqual(before.afterBuild,after.afterBuild);
const oldCorpus = read(raw+'tbt-followup-before-criteria.json');
const corpus = read(raw+'full-audit-after-criteria.json');
assert.deepEqual(corpus.checks.filter(c=>!c.pass).map(c=>c.name),['verified Organization sameAs profiles']);
const main = html => (html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]||'').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
const text = html => html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const oldMain = main(oldCorpus.evidence.find(e=>e.path==='/').body);
const newMain = main(corpus.evidence.find(e=>e.path==='/').body);
assert.equal(text(newMain),text(oldMain),'All visible homepage words and their order must remain unchanged');
const links = html => [...html.matchAll(/\bhref="([^"]+)"/g)].map(m=>m[1]);
assert.deepEqual(links(newMain),links(oldMain),'Preserve every primary content link');
const routeChecks=[];
for(const page of corpus.evidence.filter(e=>e.path==='/'||/^\/(about|contact|industries|solutions|services)(\/|$)/.test(e.path))) {
  const decode = s=>s.replace(/&amp;/g,'&').replace(/&#x27;|&#39;/g,"'").replace(/&quot;/g,'"');
  const title=decode(page.body.match(/<title>([\s\S]*?)<\/title>/i)?.[1]||'');
  const description=decode(page.body.match(/<meta name="description" content="([^"]*)"/i)?.[1]||'');
  const body=main(page.body);
  assert.ok(title.length>=30&&title.length<=60,page.path);
  assert.ok(description.length>=120&&description.length<=160,page.path);
  assert.equal((body.match(/<h1\b/gi)||[]).length,1,page.path);
  const words=text(body).split(/\s+/).length;
  if(page.path.startsWith('/services/')) assert.ok(words>=800,page.path);
  routeChecks.push({path:page.path,titleLength:title.length,descriptionLength:description.length,words});
}
assert.equal(routeChecks.length,14);
const scores=after.scores.map(row=>({...row,before:before.scores.find(r=>r.category===row.category).after}));
const mobile=after.performance.mobile,desktop=after.performance.desktop;
const target={mobileMedian99:mobile.median>=99,mobileMedianTbtUnder200:mobile.medianTbt<200,allMobileTbtUnder200:mobile.runs.every(r=>r.metrics['total-blocking-time']<200)};
const report={...after,scores,beforeBuild:before.afterBuild,target,routeChecks,homepageParity:{textIdentical:true,linksIdentical:true},previousMobileTbt:before.performance.mobile.medianTbt,previousMobileSpeed:before.performance.mobile.median,previousDesktopSpeed:before.performance.desktop.median,previousHtmlBytes:before.html.after};
report.originalCumulativeBaseline={build:after.baselineBuild,htmlBytes:after.html.before,localAgentScore:after.localAgentReadiness.before};
report.baselineBuild=before.afterBuild;
report.method='Immediate preceding accepted LOCAL build versus this final LOCAL build, using unchanged installed-skill-derived evidence weights. Not historical live scores, Google ratings, assistant citations or actual hPanel readiness. Original cumulative baseline is retained separately.';
report.localAgentReadiness={...after.localAgentReadiness,before:before.localAgentReadiness.after};
report.html={...after.html,before:before.html.after};
const intermediateFile=dir+'intermediate-static-overview.json';
if(fs.existsSync(intermediateFile))report.intermediateStaticOverview=read(intermediateFile);
const paintIntermediate=dir+'intermediate-mobile-paint.json';
if(fs.existsSync(paintIntermediate))report.intermediateMobilePaint=read(paintIntermediate);
const consentIntermediate=dir+'intermediate-ssr-consent.json';
if(fs.existsSync(consentIntermediate))report.intermediateSsrConsent=read(consentIntermediate);
for(const [key,file] of [['intermediateExpandedContainment','intermediate-expanded-containment.json'],['exploratoryProfiles','exploratory-profiles.json']]) {
  if(fs.existsSync(dir+file))report[key]=read(dir+file);
}
for(const device of ['mobile','desktop'])for(let i=1;i<=3;i++)fs.copyFileSync(`${raw}full-audit-${device}-${i}.json`,`${raw}tbt-followup-after-${device}-${i}.json`);
for(const name of ['content','geo-local','technical-agent','performance'])fs.copyFileSync(`${cumulative}${name}-rubric.json`,`${dir}after-${name}-rubric.json`);
fs.writeFileSync(dir+'after.json',JSON.stringify(report,null,2)+'\n');
const fmt=n=>Number(n).toFixed(2).replace(/\.00$/,'');
fs.writeFileSync(dir+'REPORT.md',[
  '# Mobile TBT optimization and full local audit',
  '',`Recorded ${after.recordedAt}. Dev before **${before.afterBuild}**, final build **${after.afterBuild}**. No push or deployment.`,
  '',`Mobile99 median: **${target.mobileMedian99?'PASS':'NOT PASSED'}**. Median TBT below200ms: **${target.mobileMedianTbtUnder200?'PASS':'NOT PASSED'}**. Every final mobile trial below200ms: **${target.allMobileTbtUnder200?'PASS':'NOT PASSED'}**.`,
  '', '| Criterion /100 | Previous accepted local | Final local |','|---|---:|---:|',
  ...scores.map(r=>`| ${r.category} | ${fmt(r.before)} | **${fmt(r.after)}** |`),
  `| Mobile performance median | ${before.performance.mobile.median} | **${mobile.median}** |`,
  `| Desktop performance median | ${before.performance.desktop.median} | **${desktop.median}** |`,
  `| Expanded local AI readiness | ${before.localAgentReadiness.after} | **${after.localAgentReadiness.after}** |`,
  '',`Mobile median TBT: **${fmt(before.performance.mobile.medianTbt)} → ${fmt(mobile.medianTbt)}ms**. Local dependency vulnerabilities: **${before.dependencySecurity.vulnerabilities.total} → ${after.dependencySecurity.vulnerabilities.total}**, all severities. Fresh final scan ${after.dependencySecurity.checkedAt}; installed/locked versions and approved vendor patch floors match.`,
  '', '## Implementation and content verification',
  '', '- Render the static homepage overview at build time with React’s escaped static renderer. Only its existing native links and details disclosures are included; hero, navigation, consent and contact interactions keep their normal runtime behavior.',
  '- The trusted generated HTML is an opaque server-rendered subtree. React no longer reconstructs hundreds of static RSC element records during browser startup. The build rejects script/embed/event markup and unexpected runtime imports in the overview generator.',
  '- Phones use the dark brand ground without the decorative hero bitmap, simpler button outlines without composite masks, and a lighter consent shadow. Desktop retains its artwork and signature button treatment. Content, accessible labels and control sizes are unchanged.',
  '- Removed the obsolete700ms post-loader consent timer. The notice is server-rendered and its visibility is resolved before first paint from the saved choice. Controls enable only after their handlers are ready; opt-in, withdrawal and cross-tab synchronization keep analytics denied until an accepted choice. With JavaScript disabled, analytics remains off and the unused notice is hidden.',
  '- Readiness updates are isolated to the small consent controls. Removed the decorative route-entry template/client animation boundary; normal routing, focus and browser history retain their browser tests.',
  '- The static footer directory is generated from its escaped JSX at build time, preserving link text, targets and the original grid. Fixed logo and hero images use native images with getImageProps attributes generated once at build time, retaining responsive URLs, dimensions and alternative text without image setup or load-state components in the initial runtime.',
  '- On the fixed-image build, Next reports homepage first-load JavaScript110kB, versus115kB on the preceding candidate (formatted build output, not total page transfer). Both responsive header images load successfully in browser tests at every viewport.',
  '- Preloaded Poppins uses font-display: optional to avoid late font replacement and consent layout shifts. A slow connection may keep the system fallback for that visit. Phones use ordinary line wrapping instead of repeated balance/pretty-wrap passes.',
  '- Native content-visibility containment remains limited to technology, services and process. An attempted expansion failed contrast acceptance and was reverted. No-JavaScript scrolling, native disclosures, keyboard focus and cross-page anchor tests verify reachability; the footer stays outside containment because consent is viewport-fixed.',
  '- Exact normalized main text and every main link match the preceding accepted homepage, in the same order. All eight overview sections remain within initial main; no hidden streaming, viewport/timer gate or crawler-specific rendering was introduced. The complete no-JavaScript visibility/disclosure suite passes.',
  '',`Raw homepage HTML: **${before.html.after.toLocaleString('en-US')} → ${after.html.after.toLocaleString('en-US')} bytes**, unchanged100KB budget. No scoring weights or speed settings changed.`,
  '', '## Final measurements and QA',
  '', ...Object.entries(after.performance).map(([device,d])=>`- ${device}: performance **${d.runs.map(r=>r.scores.performance).join(', ')}**, median **${d.median}**; TBT **${d.runs.map(r=>fmt(r.metrics['total-blocking-time'])).join(', ')}ms**. CPU benchmark indices ${d.runs.map(r=>r.benchmarkIndex).join(', ')}.`),
  `- Guarded production build, lint, typecheck and ${after.unitTestsPassed} unit tests pass. HTTP **${after.httpTestsPassed} passed**; browser **${after.qa.expected} passed, ${after.qa.skipped} not applicable, ${after.qa.unexpected} failures**, six widths320–1920px.`,
  '- Default Lighthouse13.9.1 and the same browser/presets; three sequential trials per device after completed QA. Every trial is retained; the exploratory99 profile is separate, not substituted for final acceptance.',
  '- The machine is not controlled or idle, as confirmed by the owner. CPU indices vary between windows. These are current local lab results, not a causal code-only comparison, field CWV guarantee or production score. Lighthouse retains the baseline --no-sandbox launch setting for consistency; this report does not attest browser isolation.',
  '- [Valid intermediate measurements and GPU-wait diagnostic](./intermediate-static-overview.json) retain the earlier90/92/86 mobile trials before the mobile paint change. Renderer68.214ms wall time versus0.133ms thread CPU overlapped a122.66ms GPU task; the underlying driver/scheduling cause is unproven. Neither these trials nor the exploratory99 are hidden or selected as final results.',
  '- [Mobile-paint intermediate](./intermediate-mobile-paint.json) retains90/96/90 before removing the delayed consent render. Its trace records the700ms timer firing around965ms and a renderer/GPU wait around1028ms. Final acceptance uses the subsequent first-paint-consent build only.',
  '- [First-paint consent intermediate](./intermediate-ssr-consent.json) retains98/97/97 with157/185/183ms TBT before isolating readiness and removing the route-entry boundary. Every subsequent final trial is also retained.',
  '- Later exploratory profiles are retained separately: tbt-leaf-candidate, tbt-image-candidate, tbt-directory-candidate, tbt-shared-nav-candidate and tbt-font-candidate JSON/trace files. Their scores were98,93,96,94,96. A custom shared-navigation experiment passed routing tests but did not establish a speed improvement and was removed; the standard Next Link remains. Font optional removed the observed0.058 consent shift in the following profile; it did not alone achieve the speed target.',
  '- [Expanded-containment intermediate](./intermediate-expanded-containment.json) retains all97/93/92 mobile trials, including the97 accessibility regression and CPU benchmark variation. It was not accepted as the final source; containment was narrowed again and fixed image attributes moved to build time before the next full QA and speed window.',
  '', '## Remaining evidence and deployment scope',
  '', '- sameAs remains owner-deferred. Expanded local AI is a20-check heuristic, not actual Hostinger readiness. Actual hPanel remains unmeasured and hosting access is excluded.',
  '- E-E-A-T/AEO/GEO/local gaps still require real named credentials, consented client proof, substantiated figures, independent recognition and verified business/location/profile evidence. No identities, testimonials or profiles were invented.',
  '- Production has not been patched or deployed. Public indexing, deployed revision/security and CDN behavior require separate verification after a future deployment.',
  '- The read-only public spot check at2026-12-21T18:03:13Z still found homepage noindex/nofollow, robots Disallow:/ and an empty sitemap. The www root returns308 to the apex. Raw evidence: reports/skill-followup/tbt-public-spotcheck.json. No deployed dependency or actual hPanel assessment is claimed.',
  '', '## Evidence and repeatability',
  '', '- [Before](./before.json), [after and all measurements](./after.json). Adjacent before-* files preserve the prior audit snapshot; their after pass values are this follow-up’s before state. Frozen weights are unchanged in the after-* rubric snapshots.',
  '- Raw runs: reports/skill-followup/tbt-followup-before-* and tbt-followup-after-*. Full corpus and final browser JSON remain in that directory. The cumulative full audit preserves its older original baseline separately.',
  '- [React static rendering API](https://react.dev/reference/react-dom/server/renderToStaticMarkup): used only for the static native-HTML overview, not React event-driven components. The generated source is derived from the existing authoritative copy and JSX rather than a separately maintained HTML version.',
  '- [Next image getImageProps](https://nextjs.org/docs/app/api-reference/components/image#getimageprops) supports the state-free native images used for fixed artwork. [Optional font preloading](https://web.dev/articles/preload-optional-fonts) describes the layout-stability tradeoff; actual final CLS is retained above.',
  '- Installed [seo-technical](C:/Users/sandi/.codex/skills/seo-technical/SKILL.md) requires “Score only what was measured.” Seven-category scores are fixed local evidence heuristics, not official Google or Hostinger scores; unavailable Python launcher and field measurements are not claimed.',
  '', 'Regenerate only after the full QA and six fresh speed reports: `npm run security:check`, then `node scripts/summarize-tbt-followup.mjs`.', ''
].join('\n'));
console.log(JSON.stringify({scores,target,mobile:mobile.median,mobileTbt:mobile.medianTbt,desktop:desktop.median,security:after.dependencySecurity.vulnerabilities.total},null,2));
