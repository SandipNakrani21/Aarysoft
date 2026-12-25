import { approvedSearchPaths } from './validate-production-build.mjs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { productionOrigin } from '../config/production-origin.mjs';

const base = new URL(process.argv[2] || productionOrigin);
const evidence = [];
const checks = [];
const check = (name, pass, detail) => checks.push({ name, pass: Boolean(pass), detail });
async function get(path) {
  const response = await fetch(new URL(path, base), { redirect: 'manual', signal: AbortSignal.timeout(30000), headers: { 'Cache-Control': 'no-cache' } });
  const body = await response.text();
  const result = { path, status: response.status, headers: Object.fromEntries(response.headers), body };
  evidence.push(result);
  return result;
}
try {
  const expected = JSON.parse(await readFile(resolve(process.env.NEXT_DIST_DIR || '.next', 'standalone/release.json'), 'utf8'));
  const release = await get('/release.json');
  let actual;
  try { actual = JSON.parse(release.body); } catch { /* failed release check below */ }
  check('Deployed build matches this tested bundle', release.status === 200 && actual?.buildId === expected.buildId && actual?.lockSha256 === expected.lockSha256, { expectedBuild: expected.buildId, actualBuild: actual?.buildId });
  const robots = await get('/robots.txt');
  check('Crawling allowed and canonical sitemap declared', robots.status === 200 && /^Allow: \/\r?$/m.test(robots.body) && !/^Disallow: \/\r?$/m.test(robots.body) && robots.body.includes(`Sitemap: ${productionOrigin}/sitemap.xml`));
  const sitemap = await get('/sitemap.xml');
  const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  const dates = [...sitemap.body.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(match => match[1]);
  check('Sitemap contains every approved page and date', sitemap.status === 200 && urls.length === approvedSearchPaths.length && new Set(urls).size === urls.length && approvedSearchPaths.every(path => urls.includes(new URL(path, productionOrigin).href)) && dates.length === urls.length && dates.every(date => Number.isFinite(Date.parse(date)) && Date.parse(date.length === 10 ? `${date}T00:00:00+05:30` : date) <= Date.now()));
  // Audit the known approved paths even when a broken sitemap lists nothing.
  const paths = approvedSearchPaths;
  for (const path of paths) {
    const page = await get(path);
    check(`${path}: indexable HTTP 200`, page.status === 200 && /<meta name="robots" content="index, follow/.test(page.body) && !/noindex|none/i.test(page.headers['x-robots-tag'] || ''));
    check(`${path}: correct canonical`, new URL(page.body.match(/<link rel="canonical" href="([^"]+)"/)?.[1] || 'about:blank').href === new URL(path, productionOrigin).href);
  }
  for (const response of evidence) {
    check(`${response.path}: HTML/discovery cannot stay stale in a shared cache`, /\b(?:no-store|no-cache)\b/.test(response.headers['cdn-cache-control'] || '') && !/s-maxage=[1-9]/.test(response.headers['cache-control'] || ''));
  }
} catch (error) {
  check('Verification completed without unavailable evidence', false, error.message);
}
const output = resolve(process.env.LIVE_QA_OUTPUT || 'reports/deployment-verification.json');
await mkdir(resolve(output, '..'), { recursive: true });
await writeFile(output, JSON.stringify({ checkedAt: new Date().toISOString(), base: base.origin, scope: 'Public rollout, indexing and cache policy only; not a production dependency scan or SEO/AI score.', passed: checks.length > 0 && checks.every(item => item.pass), checks, evidence }, null, 2) + '\n');
console.log(JSON.stringify({ output, passed: checks.length > 0 && checks.every(item => item.pass), failures: checks.filter(item => !item.pass) }, null, 2));
if (!checks.length || checks.some(item => !item.pass)) process.exitCode = 1;
