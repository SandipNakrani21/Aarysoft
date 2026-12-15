import test from 'node:test';
import assert from 'node:assert/strict';
import { productionOrigin } from '../config/production-origin.mjs';
const base = process.env.TEST_BASE_URL || 'http://localhost:3004';

const expectedIndexing = process.env.TEST_INDEXABLE;
const searchPages = [
  '/', '/about', '/contact', '/industries', '/services', '/solutions',
  '/services/custom-software-development', '/services/web-development',
  '/services/mobile-app-development', '/services/ai-and-automation',
  '/services/ui-ux-design', '/services/cloud-and-devops',
  '/services/erp-and-crm', '/services/api-and-system-integration',
];
const reviewPages = [
  '/careers', '/privacy', '/terms', '/work', '/insights',
  '/work/travel-management-platform', '/work/manufacturing-erp',
  '/work/healthcare-management-platform', '/work/ecommerce-platform',
  '/work/logistics-management-system', '/work/workforce-rostering-platform',
  '/insights/choosing-build-versus-buy', '/insights/where-to-start-with-ai',
  '/insights/core-web-vitals-are-an-engineering-problem',
  '/insights/design-systems-that-survive', '/insights/modernising-legacy-without-a-rewrite',
  '/insights/cloud-cost-is-an-architecture-decision', '/insights/integration-failures-should-be-loud',
];

test('robots policy and sitemap agree on the eligible production URLs', async () => {
  const robots = await fetch(base + '/robots.txt');
  assert.equal(robots.status, 200);
  assert.match(robots.headers.get('content-type') || '', /^text\/plain\b/);
  const rules = await robots.text();
  assert.equal((rules.match(/^User-agent:.*$/gmi) ?? []).length, 1);
  assert.match(rules, /^User-agent: \*\r?$/mi);
  const indexable = /^Allow: \/\r?$/mi.test(rules);
  if (expectedIndexing !== undefined) {
    assert.equal(String(indexable), expectedIndexing, 'expected deployment indexing mode');
  }
  if (indexable) {
    assert.deepEqual(rules.match(/^Disallow:.*$/gmi), ['Disallow: /api/']);
    assert.ok(rules.split(/\r?\n/).includes('Sitemap: ' + productionOrigin + '/sitemap.xml'));
    assert.ok(!robots.headers.has('x-robots-tag'));
  } else {
    assert.match(rules, /^Disallow: \/\r?$/mi);
    assert.doesNotMatch(rules, /^Sitemap:/mi);
    assert.equal(robots.headers.get('x-robots-tag'), 'noindex, nofollow');
  }

  const sitemap = await fetch(base + '/sitemap.xml');
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers.get('content-type') || '', /\bxml\b/);
  const xml = await sitemap.text();
  assert.match(xml, /^<\?xml[^>]*\?>\s*<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">[\s\S]*<\/urlset>\s*$/);
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(urls.sort(), indexable ? searchPages.map(path => new URL(path, productionOrigin).href).sort() : []);
});

test('all 32 content URLs return HTTP 200 with one canonical and one applicable robots tag', async () => {
  const rules = await fetch(base + '/robots.txt').then(r => r.text());
  const production = /^Allow: \/\r?$/mi.test(rules);
  for (const path of [...searchPages, ...reviewPages]) {
    const response = await fetch(base + path, { redirect: 'manual' });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, path);
    const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
    assert.equal(canonicals.length, 1, path);
    if (production) assert.equal(new URL(canonicals[0][1]).href, new URL(path, productionOrigin).href);
    else assert.equal(new URL(canonicals[0][1]).pathname, path);

    const tags = [...html.matchAll(/<meta name="robots" content="([^"]*)"/g)];
    assert.equal(tags.length, 1, path);
    assert.doesNotMatch(html, /<meta name="(?:googlebot|bingbot)"/i, path);
    const [index, follow] = tags[0][1].split(', ');
    assert.equal(index, production && searchPages.includes(path) ? 'index' : 'noindex', path);
    assert.equal(follow, production ? 'follow' : 'nofollow', path);
    assert.equal(response.headers.get('x-robots-tag'), production ? null : 'noindex, nofollow', path);
  }
});

test('Googlebot and Bingbot receive the public HTML in production', async () => {
  const rules = await fetch(base + '/robots.txt').then(r => r.text());
  const production = /^Allow: \/\r?$/mi.test(rules);
  for (const agent of ['Googlebot', 'bingbot']) {
    for (const path of searchPages) {
      const response = await fetch(base + path, { headers: { 'User-Agent': agent } });
      assert.equal(response.status, 200, path);
      assert.equal(response.headers.get('x-robots-tag'), production ? null : 'noindex, nofollow', path);
      const html = await response.text();
      assert.match(html, production ? /<meta name="robots" content="index, follow\b/ : /<meta name="robots" content="noindex, nofollow"/, path);
    }
  }
});

test('technical representations are excluded from indexing and private-looking routes do not resolve', async () => {
  for (const [path, status] of [
    ['/api/og?title=Technical', 200], ['/llms.txt', 200], ['/index.md', 200],
    ['/.well-known/mcp/server-card.json', 200], ['/mcp', 405],
  ]) {
    const response = await fetch(base + path);
    assert.equal(response.status, status, path);
    assert.match(response.headers.get('x-robots-tag') || '', /\bnoindex\b/, path);
  }
  for (const path of ['/admin', '/dashboard', '/login', '/api/audit-nonexistent']) {
    assert.equal((await fetch(base + path, { redirect: 'manual' })).status, 404, path);
  }
});
test('headers, JSON-LD, share image and invalid route', async () => {
  const response = await fetch(base);
  assert.match(response.headers.get('content-security-policy') || '', /object-src 'none'/);
  assert.match(response.headers.get('permissions-policy') || '', /camera=\(\)/);
  const html = await response.text();
  for (const script of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(script[1]);
  const image = await fetch(base + '/api/og?title=Audit%20share%20preview');
  assert.equal(image.status, 200);
  assert.match(image.headers.get('content-type') || '', /image\/png/);
  const missing = await fetch(base + '/services/audit-nonexistent');
  assert.equal(missing.status, 404);
  const robots = [...(await missing.text()).matchAll(/<meta name="robots" content="([^"]*)"/g)];
  assert.equal(robots.length, 1);
  assert.equal(robots[0][1], 'noindex');
});

test('agent discovery, negotiated Markdown and structured data', async () => {
  const homepage = await fetch(base, { headers: { Accept: 'text/html' } });
  assert.equal(homepage.status, 200);
  assert.match(homepage.headers.get('link') || '', /\/llms\.txt/);
  assert.match(homepage.headers.get('vary') || '', /\baccept\b/i);
  const html = await homepage.text();
  assert.match(html, /"@type":"Service"/);
  const markdown = await fetch(base, { headers: { Accept: 'text/markdown' } });
  assert.equal(markdown.status, 200);
  assert.match(markdown.headers.get('content-type') || '', /text\/markdown/);
  assert.match(markdown.headers.get('x-robots-tag') || '', /\bnoindex\b/);
  assert.match(markdown.headers.get('vary') || '', /\baccept\b/i);
  const body = await markdown.text();
  assert.match(body, /^# Aarysoft Technologies/);
  assert.ok(body.length < html.length / 4, 'Markdown must be substantially smaller than HTML');
  const robots = await fetch(base + '/robots.txt').then(r => r.text());
  assert.match(robots, /Content-Signal: search=(yes|no), ai-train=no/);
  if (robots.includes('search=yes')) assert.doesNotMatch(robots, /^Disallow: \/$/m);
  const llms = await fetch(base + '/llms.txt');
  assert.equal(llms.status, 200);
  assert.match(await llms.text(), /\/services/);
  const card = await fetch(base + '/.well-known/mcp/server-card.json');
  assert.equal(card.status, 200);
  assert.match((await card.json()).transport.endpoint, /\/mcp$/);
});

test('public MCP supports initialization and read-only tool execution', async () => {
  async function rpc(method, params, id = 1) {
    const response = await fetch(base + '/mcp', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', 'mcp-protocol-version': '2025-11-25' }, body: JSON.stringify({ jsonrpc: '2.0', id, method, params }) });
    assert.equal(response.status, 200, method);
    return response.json();
  }
  const init = await rpc('initialize', { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'test', version: '1' } });
  assert.equal(init.result.serverInfo.name, 'aarysoft-public-information');
  const list = await rpc('tools/list', {});
  assert.equal(list.result.tools.length, 3);
  const result = await rpc('tools/call', { name: 'list_services', arguments: {} });
  assert.ok(JSON.parse(result.result.content[0].text).length >= 8);
});
