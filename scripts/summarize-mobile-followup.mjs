import fs from 'node:fs';
import assert from 'node:assert/strict';

// Reuse the frozen seven-category calculations and acceptance guards. This
// command runs only after final HTTP/browser QA, six speed runs and security.
await import('./summarize-local-audit.mjs');
const dir = 'docs/audits/mobile-followup-2026-12-21/';
const previousDir = 'docs/audits/full-local-2026-12-20/';
const raw = 'reports/skill-followup/';
const read = path => JSON.parse(fs.readFileSync(path, 'utf8'));
const before = read(dir + 'before.json');
const after = read(previousDir + 'audit-data.json');
const corpus = read(raw + 'full-audit-after-criteria.json');
assert.notEqual(after.afterBuild, before.afterBuild, 'Compare the new build with the preserved accepted build');
assert.ok(Date.parse(after.qa.startTime) > Date.parse(before.recordedAt));
assert.deepEqual(corpus.checks.filter(c => !c.pass).map(c => c.name), ['verified Organization sameAs profiles']);
const decode = s => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const text = html => decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
const pages = corpus.evidence.filter(e => e.path === '/' || /^\/(about|contact|industries|solutions|services)(\/|$)/.test(e.path));
assert.equal(pages.length, 14);
const contentChecks = pages.map(page => {
  const title = decode(page.body.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '');
  const description = decode(page.body.match(/<meta name="description" content="([^"]*)"/i)?.[1] || '');
  const main = page.body.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  const words = text(main).split(/\s+/).length;
  const questionHeadings = [...main.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => text(m[1])).filter(s => s.endsWith('?'));
  assert.ok(title.length >= 30 && title.length <= 60, `${page.path}: title heuristic`);
  assert.ok(description.length >= 120 && description.length <= 160, `${page.path}: description heuristic`);
  assert.equal((main.match(/<h1\b/gi) || []).length, 1, page.path);
  if (page.path.startsWith('/services/')) {
    assert.ok(words >= 800, `${page.path}: detailed service depth`);
    assert.ok(questionHeadings.length >= 3, `${page.path}: buyer questions`);
    for (const phrase of ['Illustrative planning example', 'Primary technical reference:', 'Acceptance checks', 'Consider an alternative when']) assert.ok(main.includes(phrase), `${page.path}: ${phrase}`);
  }
  if (page.path === '/') assert.ok(words >= 500);
  if (page.path === '/about') assert.ok(words >= 400);
  return {path:page.path,title,titleLength:title.length,descriptionLength:description.length,words,questionHeadings};
});
const root = pages.find(e => e.path === '/');
const schemas = [...root.body.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
const collection = schemas.find(s => s['@type'] === 'CollectionPage');
assert.equal(collection.mainEntity.itemListElement.length, 8);
for (const [index, entry] of collection.mainEntity.itemListElement.entries()) {
  assert.equal(entry.position, index + 1);
  assert.equal(entry.item['@type'], 'Service');
  assert.ok(pages.some(p => new URL(entry.item.url).pathname === p.path));
}
const rows = after.scores.map(row => ({category:row.category,before:before.scores.find(b => b.category === row.category).after,after:row.after}));
const report = {...after,comparison:'This follow-up: accepted previous local build versus the final new local build, identical frozen weights.',beforeBuild:before.afterBuild,scores:rows,contentChecks,
  targetMet:after.performance.mobile.median >= 99,
  previousMobileMedian:before.performance.mobile.median,
  previousDesktopMedian:before.performance.desktop.median,
  previousHtmlBytes:before.html.after,
  beforeSecurity:before.dependencySecurity,
  scope:'Local only. sameAs owner-deferred; actual hPanel, production security and production indexing remain unverified.'};
const middle = values => [...values].sort((a,b)=>a-b)[1];
report.observedMobileScripts = {};
for (const [label, prefix] of [['before','mobile-followup-before-mobile-'],['after','full-audit-mobile-']]) {
  const samples = [1,2,3].map(i => {
    const r = read(`${raw}${prefix}${i}.json`);
    const scripts = r.audits['network-requests'].details.items.filter(item => item.resourceType === 'Script');
    return {requests:scripts.length,resourceBytes:scripts.reduce((s,item)=>s+item.resourceSize,0)};
  });
  report.observedMobileScripts[label] = {samples,medianResourceBytes:middle(samples.map(s=>s.resourceBytes))};
}
const intermediateFile = dir + 'intermediate-build.json';
if (fs.existsSync(intermediateFile)) report.intermediateBuild = read(intermediateFile);
report.rawArchives = {before:'reports/skill-followup/mobile-followup-before-{device}-{1..3}.json',after:'reports/skill-followup/mobile-followup-after-{device}-{1..3}.json'};
for (const device of ['mobile','desktop']) for (let i=1;i<=3;i++) fs.copyFileSync(`${raw}full-audit-${device}-${i}.json`, `${raw}mobile-followup-after-${device}-${i}.json`);
fs.writeFileSync(dir + 'after.json', JSON.stringify(report, null, 2) + '\n');
for (const name of ['content','geo-local','technical-agent','performance']) fs.copyFileSync(previousDir + name + '-rubric.json', dir + 'after-' + name + '-rubric.json');
const fmt = n => Number(n).toFixed(2).replace(/\.00$/, '');
const lines = [
  '# Mobile performance and full local audit follow-up',
  '', `Recorded ${after.recordedAt}. Branch **Dev**, before build **${before.afterBuild}**, after build **${after.afterBuild}**. No push or deployment.`,
  '', `Mobile 99 target: **${report.targetMet ? 'passed' : 'NOT passed'}**. The values below are current measured results; the original older historical estimates are not substituted for the preserved before state.`,
  '', '| Criterion /100 | Before this follow-up | After |','|---|---:|---:|',
  ...rows.map(r => `| ${r.category} | ${fmt(r.before)} | **${fmt(r.after)}** |`),
  `| Mobile speed, three-run median | ${before.performance.mobile.median} | **${after.performance.mobile.median}** |`,
  `| Desktop speed, three-run median | ${before.performance.desktop.median} | **${after.performance.desktop.median}** |`,
  `| Expanded local AI readiness | ${before.localAgentReadiness.after} | **${after.localAgentReadiness.after}** |`,
  '', `Local dependency vulnerabilities: **${before.dependencySecurity.vulnerabilities.total} → ${after.dependencySecurity.vulnerabilities.total}**, every severity checked. Fresh check: ${after.dependencySecurity.checkedAt}. Installed/locked versions and vendor patch floors pass. No application-wide or deployed security guarantee follows from a dependency scan.`,
  '', '## Code changes and remaining implementation findings',
  '', '- Static homepage content now stays in a server component; directory/footer links use native anchors. Real content and destinations remain available in initial HTML and without JavaScript.',
  '- Removed the global animation provider. Route entries use the native Web Animations API after navigation; the first render remains visible and reduced motion is respected. Optional desktop animation components include their own features when loaded.',
  '- Strengthened the no-JavaScript regression case: every primary section must be visible inside main and native demonstration disclosures must open. An attempted explicit hydration-boundary change failed the HTTP parity gate and was reverted; no hidden streamed content or weaker acceptance threshold remains.',
  '- Consent privacy navigation no longer prefetches an entire unused route on initial load. Opt-in, withdrawal and viewport visibility retain their full browser checks.',
  '- Navigation icons use build-validated names in the licensed shared SVG sprite, avoiding the full menu icon component mapping in the initial client bundle. Browser checks verify loaded menu geometry on both mobile and desktop.',
  '- Homepage structured data lists all eight services with valid names, types, positions and URLs; complete service descriptions and scope remain on detail pages, avoiding repeated full schemas.',
  '', `Raw HTML tradeoff: **${before.html.after.toLocaleString('en-US')} → ${after.html.after.toLocaleString('en-US')} bytes**. Moving static copy out of JavaScript increases server-component serialization; the unchanged100KB budget still passes. This is reported alongside actual speed, not described as a raw-HTML reduction for this follow-up.`,
  '', `Observed mobile script resource bytes, median across each three-run window: **${report.observedMobileScripts.before.medianResourceBytes.toLocaleString('en-US')} → ${report.observedMobileScripts.after.medianResourceBytes.toLocaleString('en-US')} bytes**. This includes requested external scripts in the audit window; inline RSC remains part of HTML, so this is not a total-transfer saving claim.`,
  '', 'The frozen on-site non-performance implementation checks pass. Remaining E-E-A-T/AEO/GEO/local gaps require genuine owner or independent evidence: named credentials, consented client results, substantiated business figures, independent recognition, verified address details/photographs and GBP. They cannot be completed with invented code content. sameAs remains explicitly pending. Actual Hostinger AI Readiness is unmeasured.',
  '', '## Speed and test conditions',
  '', ...Object.entries(after.performance).map(([device,d]) => `- ${device}: **${d.runs.map(r => r.scores.performance).join(', ')}**, median **${d.median}**, median TBT **${Math.round(d.medianTbt)}ms**; benchmark indices ${d.runs.map(r => r.benchmarkIndex).join(', ')}.`),
  '- Default Lighthouse13.9.1 presets, same Chromium and URL; three sequential trials per device after the completed responsive suite. No throttling changes, score exclusions or best-run substitutions.',
  `- Remaining measured mobile diagnostic: median TBT **${Math.round(after.performance.mobile.medianTbt)}ms**, against the frozen200ms technical budget. Mobile99 remains open when the actual performance median is below99; further startup/main-thread profiling needs a stable runner before attributing differences to code.`,
  '- Owner confirmed the machine cannot be made idle. CPU benchmarks vary; the earlier separate static control also showed resource limitations. No causal before/after performance conclusion or real-user CWV claim is established from this uncontrolled runner. The exploratory candidate profile is retained separately and is not a final score.',
  '- [Intermediate fully functional build](./intermediate-build.json) retains all six additional valid trials, including mobile68/67/67 and desktop71/78/100. They are not rejected for being low. After reverting the failed hydration-boundary experiment, the final source also adds navigation sprites and stronger no-JavaScript checks; fresh final trials follow the required rebuild/QA. This uncontrolled runner does not establish which differences are caused by code.',
  '', `Production build, lint, typecheck and ${after.unitTestsPassed} unit tests passed. HTTP tests: **${after.httpTestsPassed}**. Responsive suite: **${after.qa.expected} passed, ${after.qa.skipped} not applicable, ${after.qa.unexpected} failures**, six widths320–1920px. All14 approved routes pass strict30–60title and120–160description display heuristics, one main H1; all eight service details retain depth, buyer questions, examples and references.`,
  '', '## Reproducible evidence',
  '', '- [Frozen before state](./before.json), [final calculated evidence and every run](./after.json). Adjacent before/after rubric files retain all seven category weights and criteria. Full source corpus and raw browser/Lighthouse files are under reports/skill-followup/.',
  '- The before-* rubric files preserve the previous complete audit snapshot: their after pass values form this follow-up’s before state. Their older original-baseline fields remain unchanged for traceability.',
  '- [Cumulative audit and remaining evidence gaps](../full-local-2026-12-20/FULL-AUDIT-REPORT.md). Its original baseline is explicitly different from this follow-up comparison.',
  '- Installed [seo-technical](C:/Users/sandi/.codex/skills/seo-technical/SKILL.md) requires “Score only what was measured.” Seven-category and expanded AI percentages are local evidence heuristics, not official Google or Hostinger scores. Unavailable Python skill launchers and field measurements were not claimed to have run.',
  '- [Next.js patched-version advisory](https://github.com/vercel/next.js/security/advisories/GHSA-v3w4-h9c5-whmh), [semver patched-version advisory](https://github.com/npm/node-semver/security/advisories/GHSA-rfgr-cjwv-66j6), rechecked21December2026. Local zero comes from the fresh registry scan, not from these links alone.',
  '', 'The local preview does not patch the public deployment. Hosting access remains outside this task; no sign-in request is pending.', ''
];
fs.writeFileSync(dir + 'REPORT.md', lines.join('\n'));
console.log(JSON.stringify({followup:dir+'REPORT.md',scores:rows,mobile:after.performance.mobile.median,desktop:after.performance.desktop.median,security:after.dependencySecurity.vulnerabilities.total},null,2));
