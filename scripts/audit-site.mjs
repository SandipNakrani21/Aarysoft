import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

// First-party HTTP evidence, not a ranking prediction or a Hostinger score.
const base = new URL(process.argv[2] || 'https://aarysoft.com');
const output = resolve(process.argv[3] || 'reports/site-audit.json');
const canonical = 'https://aarysoft.com';
const paths = ['/', '/about', '/contact', '/industries', '/solutions', '/services',
  ...['custom-software-development', 'web-development', 'mobile-app-development', 'ai-and-automation',
    'ui-ux-design', 'cloud-and-devops', 'erp-and-crm', 'api-and-system-integration'].map(p => `/services/${p}`)];
const evidence = [];
async function get(path) {
  const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(30000), redirect: 'manual' });
  const body = await response.text();
  const result = { path, status: response.status, headers: Object.fromEntries(response.headers), bytes: Buffer.byteLength(body), body };
  evidence.push(result);
  return result;
}
const checks = [];
const check = (category, name, pass, detail) => checks.push({ category, name, pass: Boolean(pass), detail });
const attr = (tag, key) => tag.match(new RegExp(`\\b${key}=["']([^"']*)["']`, 'i'))?.[1] || '';
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map(m => m[0]);
const decode = text => text.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const meta = (html, name) => attr(tags(html, 'meta').find(t => attr(t, 'name') === name) || '', 'content');
const robots = await get('/robots.txt');
const sitemap = await get('/sitemap.xml');
check('Crawl and indexing', 'robots permits public crawling', robots.status === 200 && /^Allow: \/\r?$/mi.test(robots.body) && !/^Disallow: \/\r?$/mi.test(robots.body));
check('Crawl and indexing', 'robots declares canonical sitemap', robots.body.includes(`Sitemap: ${canonical}/sitemap.xml`));
check('Agent readiness', 'AI crawlers allowed by robots', robots.status === 200 && /^Allow: \/\r?$/mi.test(robots.body) && !/^Disallow: \/\r?$/mi.test(robots.body));
const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const dates = [...sitemap.body.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(m => m[1]);
check('Crawl and indexing', 'sitemap lists all 14 approved pages', sitemap.status === 200 && paths.every(p => urls.includes(new URL(p, canonical).href)) && urls.length === paths.length, { count: urls.length });
check('Crawl and indexing', 'every URL has a valid non-future lastmod', dates.length === paths.length && dates.every(d => Number.isFinite(Date.parse(d)) && Date.parse(d) <= Date.now()));
const titles = [];
for (const path of paths) {
  const page = await get(path);
  const h = page.body;
  const title = decode(h.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '');
  titles.push(title);
  check('Crawl and indexing', `${path}: public HTTP 200 and indexable`, page.status === 200 && !/noindex|none/i.test(page.headers['x-robots-tag'] || '') && !/noindex|none/i.test(meta(h, 'robots')));
  check('On-page metadata', `${path}: descriptive title`, title.length >= 15 && title.length <= 70, { title, length: title.length });
  check('On-page metadata', `${path}: meta description`, meta(h, 'description').length >= 50 && meta(h, 'description').length <= 170, { length: meta(h, 'description').length });
  check('On-page metadata', `${path}: self canonical`, tags(h, 'link').some(t => attr(t, 'rel') === 'canonical' && attr(t, 'href').replace(/\/$/, '') === new URL(path, canonical).href.replace(/\/$/, '')));
  check('Content structure', `${path}: single server-rendered H1`, (h.match(/<h1\b/gi) || []).length === 1);
  check('Mobile foundations', `${path}: language and responsive viewport`, /<html[^>]*lang="en"/.test(h) && /width=device-width/.test(meta(h, 'viewport')));
  let schemas = [];
  let valid = true;
  for (const m of h.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { schemas.push(JSON.parse(m[1])); } catch { valid = false; }
  }
  check('Structured data', `${path}: parseable Organization and WebSite`, valid && schemas.some(s => s['@type'] === 'Organization') && schemas.some(s => s['@type'] === 'WebSite'));
  const images = tags(h, 'img');
  check('Images', `${path}: image alt attributes`, images.every(t => /\balt=/.test(t)), { count: images.length });
  check('Security headers', `${path}: security response headers`, ['content-security-policy', 'x-content-type-options', 'referrer-policy', 'permissions-policy', 'x-frame-options'].every(k => page.headers[k]));
  if (path === '/') {
    check('Agent readiness', 'homepage HTML under 100 KB', page.bytes < 100000, { bytes: page.bytes, approximateTokens: Math.ceil(h.length / 4) });
    check('Agent readiness', 'discovery Link header', (page.headers.link || '').includes('/llms.txt') && (page.headers.link || '').includes('/index.md'));
    check('Entity verification', 'verified Organization sameAs profiles', schemas.some(s => s['@type'] === 'Organization' && s.sameAs?.length), 'Owner deferred: verified official profile URLs needed.');
  }
}
check('On-page metadata', 'unique page titles', new Set(titles).size === paths.length);
for (const path of ['/llms.txt', '/index.md', '/.well-known/mcp/server-card.json']) {
  const r = await get(path);
  check('Agent readiness', `${path}: available`, r.status === 200 && r.body.length > 100);
}
const tools = await get('/agent-tools.js');
check('Agent readiness', 'native WebMCP registration script available', tools.status === 200 && /registerTool/.test(tools.body), 'Runtime registration is separately exercised in the responsive browser suite.');
const scores = Object.fromEntries([...new Set(checks.map(c => c.category))].map(category => {
  const items = checks.filter(c => c.category === category);
  const passed = items.filter(c => c.pass).length;
  return [category, { passed, total: items.length, percent: Math.round(passed / items.length * 100) }];
}));
const report = { checkedAt: new Date().toISOString(), base: base.origin,
  methodology: 'Unweighted pass ratios within explicit mechanical criteria. Not comprehensive SEO quality, search visibility, Lighthouse performance, or Hostinger AI Readiness. Content expertise, reputation, links and field CWV require separate evidence.',
  scores, checks, evidence };
await mkdir(resolve(output, '..'), { recursive: true });
await writeFile(output, JSON.stringify(report, null, 2));
console.log(JSON.stringify({ output, scores, failures: checks.filter(c => !c.pass) }, null, 2));
