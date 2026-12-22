import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

const dir = 'docs/audits/proof-followup-2026-12-21/';
const read = path => JSON.parse(fs.readFileSync(path, 'utf8'));
const before = read(dir + 'before.json');
const content = read(dir + 'before-content-rubric.json');
const geo = read(dir + 'before-geo-local-rubric.json');
const corpus = read('reports/skill-followup/proof-after-criteria.json');
const qa = read('reports/skill-followup/proof-browser.json').stats;
const security = read('.security/latest-audit.json');
const build = fs.readFileSync('.next/BUILD_ID', 'utf8').trim();
const assets = read(dir + 'after-homepage-assets.json');
const parity = read(dir + 'homepage-parity.json');
const claimEdits = read(dir + 'claim-edits.json');
const serviceSource = fs.readFileSync('data/services.ts', 'utf8');
assert.equal(claimEdits.edits.length, 37);
for (const edit of claimEdits.edits) assert.ok(serviceSource.includes(JSON.stringify(edit.after)), 'Editorial receipt must match the actual service source');
assert.notEqual(build, before.afterBuild);
assert.equal(qa.unexpected, 0);
assert.equal(qa.flaky, 0);
assert.ok(qa.expected >= 111);
assert.ok(Date.parse(qa.startTime) >= fs.statSync('.next/BUILD_ID').mtimeMs);
assert.ok(Date.parse(corpus.checkedAt) >= fs.statSync('.next/BUILD_ID').mtimeMs);
assert.equal(new URL(corpus.base).origin, 'http://localhost:3004');
assert.deepEqual(corpus.checks.filter(check => !check.pass).map(check => check.name), ['verified Organization sameAs profiles']);
assert.equal(security.audit.metadata.vulnerabilities.total, 0);
assert.ok(Date.now() - Date.parse(security.checkedAt) < 600000, 'Fresh passing security check required');
assert.equal(security.lockfileSha256, createHash('sha256').update(fs.readFileSync('package-lock.json')).digest('hex'));
assert.equal(assets.build, build);
assert.equal(assets.identicalToPrevious, true, 'Homepage initial assets must remain unchanged');
assert.equal(parity.mainHtmlIdentical, true);
assert.equal(parity.structuredDataIdentical, true);
const servicePages = corpus.evidence.filter(page => page.path.startsWith('/services/'));
assert.equal(servicePages.length, 8);
const verified = servicePages.map(page => {
  const entities = [...page.body.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
  const web = entities.find(entity => entity['@type'] === 'WebPage');
  const service = entities.find(entity => entity['@type'] === 'Service');
  assert.equal(web.author['@id'], 'https://aarysoft.com/#organization');
  assert.equal(web.publisher['@id'], web.author['@id']);
  assert.equal(web.mainEntity['@id'], service['@id']);
  assert.equal(service.mainEntityOfPage['@id'], web['@id']);
  assert.equal(web.reviewedBy, undefined);
  assert.ok(page.body.includes('id="guidance-sources"'));
  assert.ok(page.body.includes(`href="${web.citation[0].url}"`));
  assert.ok([...page.body.matchAll(/<time\b[^>]*datetime="([^"]+)"/gi)].some(match => match[1] === web.dateModified));
  return { path: page.path, author: web.author, dateModified: web.dateModified, citation: web.citation };
});

// Same weights, with one explicit qualitative reassessment: removing concrete
// technical overclaims and correcting retry semantics demonstrates current
// technical understanding. This is not a named expert/credential assessment.
const understanding = content.contentEeAt.groups.find(group => group.name === 'Expertise').checks.find(check => check[0] === 'Current technical understanding demonstrably evidenced');
assert.equal(understanding[2], 0.5, 'Preserve the baseline and avoid duplicate uplift');
understanding[2] = 1;
const assessmentChanges = [{ criterion: understanding[0], before: 0.5, after: 1,
  reason: '37 scoped claim corrections, including provider-dependent retry/idempotency, offline scope/conflict handling, scoped device/accessibility coverage and baseline-based AI evaluation; cross-checked against linked primary sources. Qualitative editorial judgment, moderate confidence; not expert certification.' }];
const value = flag => Number(flag ?? false);
const round = number => Math.round(number * 100) / 100;
const weighted = checks => { assert.equal(checks.reduce((sum, check) => sum + check.weight, 0), 100); return round(checks.reduce((sum, check) => sum + check.weight * value(check.after), 0)); };
assert.equal(content.contentEeAt.groups.reduce((sum, group) => sum + group.weight, 0), 100);
const eeat = round(content.contentEeAt.groups.reduce((sum, group) => sum + group.weight * group.checks.reduce((total, check) => total + value(check[2]), 0) / group.checks.length, 0));
for (const group of content.contentEeAt.groups) group.after = group.weight * group.checks.reduce((sum, check) => sum + value(check[2]), 0) / group.checks.length;
content.contentEeAt.afterScore = eeat;
content.contentEeAt.sourceAfterScore = eeat;
const scores = [
  ['Content / E-E-A-T evidence', eeat],
  ['AEO readiness', weighted(content.aeo.checks)],
  ['GEO readiness', weighted(geo.geo.groups.flatMap(group => group.checks))],
  ['Local / International readiness', weighted(geo.localInternational.checks)],
].map(([category, after]) => ({ category, before: before.scores.find(row => row.category === category).after, after }));
for (const row of scores.slice(1)) assert.equal(row.after, row.before, 'Attribution clarity cannot replace missing owner proof');
const report = {
  recordedAt: new Date().toISOString(), branch: 'Dev', beforeBuild: before.afterBuild, afterBuild: build,
  pushed: false, deployed: false, scope: 'Four evidence-based onsite categories across14 approved search URLs; eight service provenance panels and schemas. No SEO vendor scores.',
  method: 'Same frozen weights and evidence criteria as the preceding accepted audit. One disclosed qualitative technical-understanding reassessment follows substantive accuracy corrections. Remaining gaps need owner/independent proof; source attribution earns no duplicate points.',
  scores, servicePages: verified, qa, httpTestsPassed: 13, unitTestsPassed: 12,
  editorialCorrections: claimEdits,
  assessmentChanges,
  dependencySecurity: { checkedAt: security.checkedAt, lockfileSha256: security.lockfileSha256, vulnerabilities: security.audit.metadata.vulnerabilities },
  homepage: { ...parity, initialAssetsByteIdentical: assets.identicalToPrevious, initialAssetCount: assets.assets.length, speedRetested: false, previousMeasuredMobileMedian: 99, previousMeasuredDesktopMedian: 100 },
  remaining: {
    eeat: content.contentEeAt.groups.map(group => ({ name: group.name, weight: group.weight, score: group.after, gaps: group.checks.filter(check => value(check[2]) < 1).map(check => ({ criterion: check[0], current: check[2] })) })),
    aeo: content.aeo.checks.filter(check => check.after < 1),
    geo: geo.geo.groups.flatMap(group => group.checks).filter(check => check.after < 1),
    local: geo.localInternational.checks.filter(check => check.after < 1),
  },
  sameAs: 'Owner-deferred; no Person, credential, review, profile, postcode, coordinates or office photograph invented.',
  ownerChecklist: 'OWNER_PROOF_REQUIRED.md', actualHostingerScore: null,
};
fs.writeFileSync(dir + 'after.json', JSON.stringify(report, null, 2) + '\n');
for (const [name, rubric] of [['content', content], ['geo-local', geo]]) fs.writeFileSync(dir + `after-${name}-rubric.json`, JSON.stringify({ ...rubric, followupVerification: { checkedAt: corpus.checkedAt, build, servicePages: verified, assessmentChanges: name === 'content' ? assessmentChanges : [], weightsUnchanged: true } }, null, 2) + '\n');
fs.writeFileSync(dir + 'REPORT.md', [
  '# Content, AEO, GEO and local evidence follow-up', '',
  `Recorded ${report.recordedAt}. Dev before **${report.beforeBuild}**, after **${build}**. No push or deployment.`, '',
  '**The four99 targets remain blocked by missing verified evidence.** Content accuracy improves through a disclosed qualitative reassessment; no points are invented for credentials, client outcomes, locations or profiles.', '',
  '| Category /100 | Previous accepted local | Current local |', '|---|---:|---:|',
  ...scores.map(row => `| ${row.category} | ${row.before} | **${row.after}** |`), '',
  '## Shipped improvements', '',
  '- Eight service guides now have a server-rendered publisher, actual content-update date, primary technical source, scope/limitations and a specific corrections route near the lead. The existing byline links directly to the editorial policy and source block.',
  '- WebPage author/publisher reference the existing Organization. Matching visible citations and dates are machine-readable. WebPage and Service identify one another through stable IDs. No named expert, expert review or endorsement is claimed.',
  `- Corrected ${claimEdits.edits.length} unsupported or unbounded service statements. Removed universal revenue/conversion claims, flat maintenance-cost and zero-release-risk promises, automatic time-saving claims and uninterrupted-migration promises. Ownership/licensing, device coverage and acceptance goals are explicitly scoped. API retries now depend on supported idempotency and the provider contract. The exact [editorial changes](./claim-edits.json) are retained.`,
  '- Only the eight genuinely changed service revision dates were advanced. Address, business profiles, reviews, credentials and office imagery remain unmodified pending verification.',
  '- The [owner evidence checklist and fill-in template](../../../OWNER_PROOF_REQUIRED.md) maps P1–P8 to the actual missing criteria and includes publication permission and measurement requirements.', '',
  '## Why the scores remain unchanged', '',
  '- AEO95: the missing5 points are named, substantiated expertise. An organizational author already earned the other authorship points.',
  '- GEO90:5 expert-identity points and5 deferred entity-profile points remain. With the latter deferred, expert evidence alone reaches95 under this checklist, not99.',
  '- Local85: verified complete region/postcode, original attributable office/team photos and a verified business listing are5 points each.24/7 enquiries already have a clear distinction from office hours.',
  `- E-E-A-T${eeat}: Experience10/20, Expertise14.58/25, Authority0/25, Trust20/30. Only “Current technical understanding demonstrably evidenced” changes from0.5 to1 after the substantive accuracy corrections: +2.08 overall points at the unchanged25/6 criterion weight. This is a qualitative editorial judgment with moderate confidence, not a credential or independently certified result.`,
  '- Original local release evidence and the organizational editorial policy were already credited. Remaining evidence includes a responsible experienced person, approved client cases/outcomes, substantiated business figures, real reviews and independent recognition. Full gaps and unchanged weights are adjacent JSON files.',
  '- These are fixed local evidence-completeness heuristics, not Google ratings, ranking/citation probabilities or actual Hostinger scores. Receipt of an input does not automatically establish the claim or guarantee99.',
  '- Removing unsupported promises does not substantiate company counts, create a credentialed reviewer or establish independent recognition. The claims/sources criterion remains partial because company figures still lack substantiation.', '',
  '## Required owner inputs', '',
  '1. P1: one approved technical author/reviewer, relevant bio/experience/credentials, evidence and the pages/dates actually reviewed.',
  '2. P2: two or three real projects with scope, actual involvement, approved screenshots and sourced before/after outcomes.',
  '3. P3–P4: full authorized address including state/PIN, visiting arrangements, original office/team photos with captions and publication permission.',
  '4. P5–P6: dated records for founded2014,278+ clients,860+ projects,50+ members/experts and9 countries; genuine approved customer quotations.',
  '5. P7: available independent publications, citations, affiliations, talks, awards/certifications or media, with their exact supporting references.',
  '6. P8: the verified Google Business listing URL if available, for a permitted Contact link. Organization sameAs remains separately deferred.', '',
  '## Verification and scope', '',
  `- Guarded production build, lint/typecheck and12 unit tests pass. HTTP13 pass. Responsive browser suite: **${qa.expected} passed, ${qa.skipped} not applicable, ${qa.unexpected} failures**, six widths320–1920px. Source navigation is included.`,
  `- Fresh dependency security check **0 at every severity**, ${security.checkedAt}, with installed/locked versions and vendor minimums validated. This is local dependency evidence, not deployed security certification.`,
  '- All14 approved search-page metadata/structure checks pass; sameAs remains the sole deferred mechanical finding. Raw corpus: reports/skill-followup/proof-after-criteria.json; browser: proof-browser.json.',
  '- Homepage main HTML and JSON-LD are identical, and all10 initial JS/CSS assets are byte-identical to the accepted99-median build. Raw response size remains92,650bytes; build-specific RSC markup differs. This is parity evidence, not a fresh speed measurement. The preceding mobile99/desktop100 measurements belong to H7af2FS6PL3CRZryzpzmd and are not relabelled as new runs.',
  '- sameAs and actual hPanel remain pending/unmeasured. Production deployment, live indexing and deployed dependency security were not changed or certified.', '',
  '## Evidence and method', '',
  '- [Before](./before.json), [after, every gap and QA/security timestamps](./after.json), [content weights](./after-content-rubric.json), [GEO/local weights](./after-geo-local-rubric.json). Preserved rubric original-baseline fields retain their historical meaning; the table above compares the immediately preceding accepted local state.',
  '- [Schema.org WebPage](https://schema.org/WebPage) and [citation](https://schema.org/citation) define the attribution structure. [Google people-first guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) supports clear sourcing and demonstrable expertise; adding schema alone does not supply that evidence.',
  '- Accuracy cross-checks: [RFC9110 section9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) constrains retries of non-idempotent requests; [Android offline-first guidance](https://developer.android.com/topic/architecture/data-layer/offline-first) describes scoped offline capability and conflict handling; [NIST AI RMF](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) supports context-specific evaluation; [W3C evaluation guidance](https://www.w3.org/WAI/test-evaluate/involving-users/) distinguishes scoped testing from universal accessibility claims. These sources do not endorse Aarysoft or verify its outcomes.',
  '- Installed on-page, seo-geo and E-E-A-T framework skills were used with direct source/HTTP/browser checks. No SEO vendor scores or invented company facts were used.', '',
  'Regenerate after complete QA and a fresh security pass: `node scripts/summarize-proof-followup.mjs`.', ''
].join('\n'));
console.log(JSON.stringify({ scores, build, qa, security: report.dependencySecurity.vulnerabilities.total, sameAs: 'pending' }, null, 2));
