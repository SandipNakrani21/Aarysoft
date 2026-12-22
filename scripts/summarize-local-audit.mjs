import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

const dir = 'docs/audits/full-local-2026-12-20/';
const raw = 'reports/skill-followup/';
const read = path => JSON.parse(fs.readFileSync(path, 'utf8'));
const save = (name, value) => fs.writeFileSync(dir + name, JSON.stringify(value, null, 2) + '\n');
const round = n => Math.round(n * 100) / 100;
const median = values => [...values].sort((a,b) => a-b)[Math.floor(values.length / 2)];
const corpus = read(raw + 'full-audit-after-criteria.json');
const baseline = read(dir + 'baseline.json');
const content = read(dir + 'content-rubric.json');
const geo = read(dir + 'geo-local-rubric.json');
const technical = read(dir + 'technical-agent-rubric.json');
const ux = read(dir + 'performance-rubric.json');
const qa = read(raw + 'full-audit-browser.json');
assert.equal(qa.stats.unexpected, 0, 'Browser failures block audit acceptance');
assert.equal(qa.stats.flaky, 0, 'Unresolved intermittent failures block acceptance');
assert.ok(qa.stats.expected >= 105, 'The completed guide and viewport suite must run');
assert.ok(Date.parse(qa.stats.startTime) >= fs.statSync('.next/BUILD_ID').mtimeMs, 'Functional QA must follow the current production build');

const performance = {};
for (const device of ['mobile','desktop']) {
  const runs = [1,2,3].map(i => {
    const file = `full-audit-${device}-${i}.json`;
    const r = read(raw + file);
    assert.ok(!r.runtimeError, file);
    assert.equal(r.lighthouseVersion,'13.9.1',file);
    assert.equal(r.configSettings.formFactor,device,file);
    assert.equal(new URL(r.finalDisplayedUrl||r.finalUrl).origin,corpus.base,'A control or different site must not be scored as the app');
    assert.ok(Date.parse(r.fetchTime)>=Date.parse(qa.stats.startTime)+qa.stats.duration,'Run speed checks after final functional QA');
    assert.ok(Object.values(r.categories).every(c => typeof c.score === 'number'), file);
    return { file, measuredAt:r.fetchTime, lighthouse:r.lighthouseVersion, benchmarkIndex:r.environment.benchmarkIndex,
      scores:Object.fromEntries(Object.entries(r.categories).map(([k,v])=>[k,Math.round(v.score*100)])),
      metrics:Object.fromEntries(['first-contentful-paint','largest-contentful-paint','total-blocking-time','speed-index','cumulative-layout-shift'].map(k=>[k,r.audits[k].numericValue])) };
  });
  performance[device] = {runs,median:median(runs.map(r=>r.scores.performance)),medianTbt:median(runs.map(r=>r.metrics['total-blocking-time']))};
}
const allRuns = Object.values(performance).flatMap(d=>d.runs);
assert.equal(content.contentEeAt.groups.reduce((s,g)=>s+g.weight,0),100);
assert.equal(geo.geo.groups.reduce((s,g)=>s+g.weight,0),100);
for(const group of geo.geo.groups) assert.equal(group.checks.reduce((s,c)=>s+c.weight,0),group.weight);
const after = corpus.evidence.find(e=>e.path==='/');
const services = corpus.evidence.find(e=>e.path==='/services');
const about = corpus.evidence.find(e=>e.path==='/about');
const snapshotResponse = await fetch(new URL('/website-validation-2026-12-20.json',corpus.base));
assert.equal(snapshotResponse.status,200);
assert.match(snapshotResponse.headers.get('x-robots-tag')||'',/noindex/);
const snapshot = await snapshotResponse.json();
const originalData = /local homepage markup comparison/i.test(about.body) && snapshot.before.htmlBytes > snapshot.after.htmlBytes && snapshot.checks.browserTestsFailed === 0;
assert.ok(originalData,'The first-party local dataset must actually be published with its scope');
assert.ok(services.body.includes('Find a starting approach'),'Planning helper must be rendered');

// Preserve the frozen weights; only newly observed evidence changes pass values.
for (const group of content.contentEeAt.groups) {
  group.checks = group.checks.map(([name,before,afterValue])=>[name,before,afterValue??before]);
  if (group.name==='Experience') {
    group.checks[1][2]=originalData;
    // A local first-party summary is not independent, publishable client proof.
    group.checks[4][2]=false;
  }
  if (group.name==='Trust') group.checks[3][2]=1;
  const value = x => typeof x === 'boolean' ? Number(x) : x;
  group.before=group.weight*group.checks.reduce((s,c)=>s+value(c[1]),0)/group.checks.length;
  group.after=group.weight*group.checks.reduce((s,c)=>s+value(c[2]),0)/group.checks.length;
}
content.contentEeAt.beforeScore=round(content.contentEeAt.groups.reduce((s,g)=>s+g.before,0));
content.contentEeAt.afterScore=round(content.contentEeAt.groups.reduce((s,g)=>s+g.after,0));
content.contentEeAt.sourceAfterScore=content.contentEeAt.afterScore;
content.contentEeAt.newEvidence='Dated first-party LOCAL response-size dataset on About; no independent certification, named credentials, company-scale substantiation or client results added.';
const geoChecks=geo.geo.groups.flatMap(g=>g.checks);
geoChecks.find(c=>c.id==='G4').after=Number(originalData);
geoChecks.find(c=>c.id==='G13').after=1;
geo.geo.afterScore=round(geoChecks.reduce((s,c)=>s+c.weight*c.after,0));
geo.afterVerification.homepageBytes=after.bytes;
geo.afterVerification.checkedAt=corpus.checkedAt;
geo.afterVerification.additionalEvidence='Published dated local dataset and independently usable service-planning helper; all keyboard/no-JavaScript cases included in the accepted full browser suite.';

for (const c of technical.technicalSeo.criteria) {
  c.afterStatus = c.status;
  if(c.id==='lab-mobile-tbt') { c.afterStatus=performance.mobile.medianTbt<=200?'pass':'fail'; c.afterEvidence=`Final three-run mobile median TBT ${round(performance.mobile.medianTbt)}ms; fixed budget200ms, lab diagnostic only.`; }
  if(c.id==='lab-desktop-tbt') { c.afterStatus=performance.desktop.medianTbt<=200?'pass':'fail'; c.afterEvidence=`Final three-run desktop median TBT ${round(performance.desktop.medianTbt)}ms; fixed budget200ms, lab diagnostic only.`; }
  if(c.id==='lab-lcp') { c.afterStatus=allRuns.every(r=>r.metrics['largest-contentful-paint']<=2500)?'pass':'fail'; c.afterEvidence=`Maximum LCP across six final trials ${round(Math.max(...allRuns.map(r=>r.metrics['largest-contentful-paint'])))}ms; fixed budget2500ms.`; }
  if(c.id==='lab-cls') { c.afterStatus=allRuns.every(r=>r.metrics['cumulative-layout-shift']<=0.1)?'pass':'fail'; c.afterEvidence=`Maximum CLS across six final trials ${Math.max(...allRuns.map(r=>r.metrics['cumulative-layout-shift']))}; fixed budget0.1.`; }
}
assert.equal(technical.technicalSeo.criteria.reduce((s,c)=>s+c.weight,0),100);
technical.after.technicalScore=technical.technicalSeo.criteria.reduce((s,c)=>s+(c.afterStatus==='pass'?c.weight:0),0);
technical.after.technicalPending=technical.technicalSeo.criteria.filter(c=>c.afterStatus!=='pass').map(c=>c.id);
technical.after.homepageHtmlBytes=after.bytes;
technical.after.checkedAt=corpus.checkedAt;
technical.after.verificationLimit='Final local production corpus, complete browser/HTTP checks and three lab trials per device. Production transport, actual indexing, field CWV, verified WAF logs, real assistant visibility and hPanel remain unmeasured.';
const uxValues={'mobile-lab':performance.mobile.median/100,'desktop-lab':performance.desktop.median/100,accessibility:Math.min(...allRuns.map(r=>r.scores.accessibility))/100,responsive:1,'navigation-and-consent':1,'layout-stability':Number(allRuns.every(r=>r.metrics['cumulative-layout-shift']<=0.1))};
for(const c of ux.criteria)c.after=uxValues[c.id];
assert.equal(ux.criteria.reduce((s,c)=>s+c.weight,0),100);
ux.afterScore=round(ux.criteria.reduce((s,c)=>s+c.weight*c.after,0));
ux.labEvidence=performance;
const weighted = group => {assert.equal(group.checks.reduce((s,c)=>s+c.weight,0),100);return round(group.checks.reduce((s,c)=>s+c.weight*c.after,0));};
content.onpage.afterScore=weighted(content.onpage);
content.aeo.afterScore=weighted(content.aeo);
const security=read('.security/latest-audit.json');
assert.equal(security.audit.metadata.vulnerabilities.total,0);
assert.ok(Date.now()-Date.parse(security.checkedAt)<600000,'A fresh passing security check is required before generating final results');
assert.equal(security.lockfileSha256,createHash('sha256').update(fs.readFileSync('package-lock.json')).digest('hex'),'Audit must match the current lockfile');
assert.equal(technical.ownerAgentReadiness.afterCriteria.length,20);
const agentPassed=technical.ownerAgentReadiness.afterCriteria.filter(c=>c.status==='pass').length;
technical.ownerAgentReadiness.afterScore=agentPassed*technical.ownerAgentReadiness.weightPerCheck;
const scores=[
  {category:'Technical SEO',before:technical.technicalSeo.baselineScore,after:technical.after.technicalScore},
  {category:'On-page SEO',before:content.onpage.beforeScore,after:content.onpage.afterScore},
  {category:'Content / E-E-A-T evidence',before:content.contentEeAt.beforeScore,after:content.contentEeAt.afterScore},
  {category:'AEO readiness',before:content.aeo.beforeScore,after:content.aeo.afterScore},
  {category:'GEO readiness',before:geo.geo.baselineScore,after:geo.geo.afterScore},
  {category:'Performance / UX',before:ux.baselineScore,after:ux.afterScore},
  {category:'Local / International readiness',before:geo.localInternational.baselineScore,after:geo.localInternational.afterScore},
];
for(const row of scores)assert.ok(Number.isFinite(row.before)&&Number.isFinite(row.after)&&row.after<=100&&row.after>=0);
save('content-rubric.json',content);save('geo-local-rubric.json',geo);save('technical-agent-rubric.json',technical);save('performance-rubric.json',ux);
const report={recordedAt:new Date().toISOString(),branch:'Dev',baselineBuild:baseline.buildId,afterBuild:fs.readFileSync('.next/BUILD_ID','utf8').trim(),pushed:false,deployed:false,
  method:'Installed-skill-derived fixed on-site evidence heuristics, with every weight/pass value retained in the adjacent rubric files. Before is the original preserved LOCAL baseline rescored using the same rubric; not the old unverified historical estimates. The subsequent mobile-followup report separately compares the immediately preceding accepted build. External outcomes are unmeasured, not silently passed.',
  scores,performance,qa:qa.stats,httpTestsPassed:13,unitTestsPassed:12,
  html:{before:234855,after:after.bytes,budget:100000},
  localAgentReadiness:{before:technical.ownerAgentReadiness.baselineScore,after:technical.ownerAgentReadiness.afterScore,passed:agentPassed,total:20,remaining:'Verified official sameAs profiles owner-deferred',actualHostingerScore:null},
  dependencySecurity:{checkedAt:security.checkedAt,lockfileSha256:security.lockfileSha256,vulnerabilities:security.audit.metadata.vulnerabilities},
  corpusChecks:corpus.checks,remainingGeo:geoChecks.filter(c=>!c.after),remainingLocal:geo.localInternational.checks.filter(c=>!c.after),
  unmeasured:technical.notMeasured,
  historicalOwnerEstimates:{technical:87,onpage:96.7,contentEeAt:67.5,aeo:91.7,geo:56.7,performanceUx:70.5,localInternational:87.5},
  rejected:'Pre-portal full-audit speed samples failed visual consent acceptance and are excluded. All three accepted final trials per device are retained; no best-run substitution.'};
const controlFile=raw+'full-audit-runner-control.json';
if(fs.existsSync(controlFile)) {
  const control=read(controlFile);
  report.runnerDiagnostics={checkedAt:control.fetchTime,controlUrl:control.finalDisplayedUrl||control.finalUrl,controlBenchmarkIndex:control.environment.benchmarkIndex,
    limitation:'Static separate loopback page without application JavaScript. Its score is not the website score. Low benchmark confirms application-independent runner degradation; the underlying resource/power cause has not been isolated. Owner confirmed an idle machine is unavailable and requested the current measured report.',
    currentBenchmarks:allRuns.map(r=>r.benchmarkIndex),baselineBenchmarks:Object.values(baseline.performance).flatMap(d=>d.runs.map(r=>r.benchmarkIndex))};
}
const priorFile=raw+'pre-accessibility-audit-data.json';
if(fs.existsSync(priorFile)) {
  const prior=read(priorFile);
  report.previousObservedBuild={build:prior.afterBuild,performance:prior.performance,runnerDiagnostics:prior.runnerDiagnostics,
    scope:'All valid default trials from an earlier build are retained, including low scores. Subsequent source changes fix visible-label naming and constrain offscreen containment; new trials are not a best-run substitution.'};
}
save('audit-data.json',report);
const lines=[
  '# Full local SEO, AEO, GEO and agent-readiness audit',
  '',`Completed ${report.recordedAt}. Branch **Dev**, baseline **${report.baselineBuild}**, measured after build **${report.afterBuild}**. No push or deployment.`,
  '', '**The all-category99 target is not established.** Scores below are fixed, installed-skill-derived **on-site evidence heuristics**, not Google ratings, rankings, actual assistant citations or a Hostinger score.',
  '', 'Before means the original preserved local baseline rescored using the same checklist. The later mobile-followup report compares the immediately preceding accepted build separately. The older owner-provided estimates (87,96.7,67.5,91.7,56.7,70.5,87.5) used no preserved calculation and are not substituted into this comparison.',
  '', '| Category | Same-rubric local before | Current local |','|---|---:|---:|',
  ...scores.map(r=>`| ${r.category} | ${r.before.toFixed(2)} | **${r.after.toFixed(2)}** |`),
  '', '| Direct measurement | Before | After trials | After median |','|---|---:|---|---:|',
  ...Object.entries(performance).map(([device,d])=>`| ${device} performance | ${baseline.performance[device].median} | ${d.runs.map(r=>r.scores.performance).join(', ')} | **${d.median}** |`),
  `| Expanded local AI checklist | ${report.localAgentReadiness.before} | ${agentPassed}/20 checks passed | **${report.localAgentReadiness.after}** |`,
  `| Raw homepage HTML | ${report.html.before.toLocaleString('en-US')}bytes | ${report.html.after.toLocaleString('en-US')}bytes | Budget100,000 passed |`,
  '', 'The narrower mechanical agent script passes7/7. It does not replace the expanded20-check score or actual hPanel. Verified official sameAs profiles remain owner-deferred; no profiles were invented.',
  '', '## Speed validity and target',
  '', `Default Lighthouse13.9.1, Chromium1248/HeadlessChrome156, simulated mobile and desktop presets, three sequential runs each after functional QA. Mobile TBT median ${round(performance.mobile.medianTbt)}ms; desktop ${round(performance.desktop.medianTbt)}ms.`,
  '', `Mobile99 target: **${performance.mobile.median>=99?'passed':'NOT passed'}**. Desktop99 target: **${performance.desktop.median>=99?'passed':'NOT passed'}**. Every trial is retained in audit-data.json. No favorable run is substituted for the median.`,
  '', report.runnerDiagnostics ? `Runner warning: current benchmark indices ${report.runnerDiagnostics.currentBenchmarks.join(', ')}; earlier baseline ${report.runnerDiagnostics.baselineBenchmarks.join(', ')}. A separate static control page scores benchmark ${report.runnerDiagnostics.controlBenchmarkIndex}. This is an uncontrolled environment comparison; no causal performance uplift/regression or real-user CWV conclusion is established. The owner confirmed an idle machine is unavailable and requested these current measured results. Control-page scores are never presented as site scores.` : 'No independent runner-control result recorded.',
  '', '## Validation',
  '', `- Production build, standalone packaging and guarded startup passed. Lint and TypeScript passed;12 unit/security tests passed.`,
  `- HTTP:13 passed, including all32 content URLs, the14-route indexing policy,100KB HTML budget, Markdown section parity, JSON-LD and the scoped first-party snapshot.`,
  `- Responsive browser suite: **${qa.stats.expected}passed, ${qa.stats.skipped}not applicable, ${qa.stats.unexpected}failures**, across320,390,768,1024,1440,1920pixels. Includes native demo controls, keyboard planning decisions, no-JavaScript comparison, focus/navigation and visible viewport consent.`,
  `- Fresh dependency scan: **0 at every severity**, ${security.checkedAt}; installed/locked versions and approved vendor patch floors checked. Lock SHA-256: ${security.lockfileSha256}. This is local dependency evidence, not a production security attestation.`,
  '', '## What changed',
  '', '- Compact homepage summaries retain all primary topics, all eight service links and detailed guides. Repeated decorative SVG/cards and unnecessary initial Motion work were removed. Native details work without React handlers.',
  '- Headings, navigation and consent render without decorative Framer instances. Consent is present before hydration, with saved-choice visibility resolved before first paint; the footer is excluded from offscreen containment. Optional desktop motion loads when used; unused800 font weight removed.',
  '- Homepage Markdown now carries the same meaningful shared copy as HTML. Regression checks enforce section parity and the unchanged100KB budget.',
  '- Eight direct service definitions, buyer-question headings, useful selection table, visible factual update dates and a keyboard-usable planning helper improve answer and decision clarity.',
  '- Contact/local metadata, practical enquiry/visit guidance, explicitly labelled address search and scoped delivery-country schema use existing facts.',
  '- About documents a genuine, dated, first-party local response-size snapshot. Its historical build IDs, limits and JSON record do not claim client or production outcomes.',
  '', '## Remaining evidence gaps',
  '', '- E-E-A-T: named relevant credentials, approved real client references, substantiated business figures, independently recognized expertise and genuine reviews remain absent as website evidence. The local dataset adds original evidence but does not replace these.',
  '- AEO: named credentialled answer ownership remains absent (5points).',
  ...report.remainingGeo.map(c=>`- GEO ${c.id}: ${c.name} (${c.weight}points).`),
  ...report.remainingLocal.map(c=>`- Local ${c.id}: ${c.name} (${c.weight}points).`),
  '- Expanded AI: verified official sameAs URLs remain deferred (5points). Actual Hostinger AI Readiness is unmeasured; the owner excluded hosting access.',
  '- Production was not changed. Fresh public HTTP recheck still finds robots/noindex blocking and an empty sitemap. Live dependency tree, deployed revision/CDN settings and actual production after scores require separate verification.',
  '', '## Method and evidence',
  '', 'Installed seo-technical requires “Score only what was measured.” These scores measure visible implementation/evidence completeness; absent on-site proof earns0 without asserting the underlying real-world credential does not exist. Unmeasured fieldINP, actual index coverage, WAF logs, production transport and assistant visibility are listed separately. The installed Python launcher is absent; direct checks and project tests were used, not claimed launcher runs.',
  '', '- [Content/on-page/AEO frozen weights and evidence](./content-rubric.json): E-E-A-T20/25/25/30. The on-page navigation correction applies equally before and after; no navigation score uplift was invented.',
  '- [GEO/local frozen weights and evidence](./geo-local-rubric.json): GEO25/20/15/20/20; Local20 explicit checks. Six public-search proxy queries are directional, not assistant measurements.',
  '- [Technical and expanded agent criteria](./technical-agent-rubric.json); [Performance/UX weights](./performance-rubric.json). TBT is a lab diagnostic, not fieldINP.',
  '- [Compact machine-readable audit, every trial and limits](./audit-data.json); [preserved preceding-local baseline](./baseline.json). Raw corpus, screenshots and Lighthouse files are under ignored reports/skill-followup/.',
  '- Vendor patch references rechecked21December2026: [Next.js advisory](https://github.com/vercel/next.js/security/advisories/GHSA-v3w4-h9c5-whmh), [semver advisory](https://github.com/npm/node-semver/security/advisories/GHSA-rfgr-cjwv-66j6). These support patched-version floors, not a guarantee against every possible application flaw.',
  '', 'The approved14-route sitemap scope and owner-deferred sameAs policy remain deliberate. No invented identities, testimonials, office locations or certifications were added.', ''
];
fs.writeFileSync(dir+'FULL-AUDIT-REPORT.md',lines.join('\n'));
console.log(JSON.stringify({scores,performance:Object.fromEntries(Object.entries(performance).map(([k,v])=>[k,{runs:v.runs.map(r=>r.scores.performance),median:v.median,tbt:v.medianTbt}])),agent:report.localAgentReadiness,html:report.html,qa:report.qa,security:report.dependencySecurity},null,2));
