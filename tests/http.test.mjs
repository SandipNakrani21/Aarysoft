import test from 'node:test';
import assert from 'node:assert/strict';
import { productionOrigin } from '../config/production-origin.mjs';
const base = process.env.TEST_BASE_URL || 'http://localhost:3004';

test('website validation snapshot is scoped, readable and excluded from search', async () => {
  const response = await fetch(base + '/website-validation-2026-12-20.json');
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') || '', /application\/json/);
  assert.match(response.headers.get('x-robots-tag') || '', /noindex/);
  const snapshot = await response.json();
  assert.match(snapshot.scope, /LOCAL/);
  assert.ok(snapshot.before.htmlBytes > snapshot.after.htmlBytes);
  assert.equal(snapshot.checks.browserTestsFailed, 0);
  const about = await fetch(base + '/about').then(r => r.text());
  for (const item of [snapshot.before, snapshot.after]) {
    assert.ok(about.includes(item.htmlBytes.toLocaleString('en-US')));
    assert.match(item.responseSha256, /^[a-f0-9]{64}$/);
  }
});

const expectedIndexing = process.env.TEST_INDEXABLE;
const hasVaryToken = (response, token) => (response.headers.get('vary') || '').split(',').some(value => value.trim().toLowerCase() === token.toLowerCase());
const searchPages = [
  '/', '/about', '/contact', '/industries', '/services', '/solutions',
  '/services/custom-software-development', '/services/web-development',
  '/services/mobile-app-development', '/services/ai-and-automation',
  '/services/ui-ux-design', '/services/cloud-and-devops',
  '/services/erp-and-crm', '/services/api-and-system-integration', '/insights',
  '/insights/choosing-build-versus-buy',
  '/insights/where-to-start-with-ai',
  '/insights/core-web-vitals-are-an-engineering-problem',
  '/insights/design-systems-that-survive',
  '/insights/modernising-legacy-without-a-rewrite',
  '/insights/cloud-cost-is-an-architecture-decision',
  '/insights/integration-failures-should-be-loud',
  '/work', '/work/vaegi-nutra', '/work/92five-jewels', '/work/earthvya',
];
const reviewPages = [
  '/careers', '/privacy', '/terms',
  '/work/vrinda-fabrics', '/work/jackconstructions',
  '/work/travel-management-platform', '/work/manufacturing-erp',
  '/work/healthcare-management-platform', '/work/ecommerce-platform',
  '/work/logistics-management-system', '/work/workforce-rostering-platform',
];

test('service decision guidance is available in HTML and company pages identify the same entity', async () => {
  for (const path of searchPages.filter(path => path.startsWith('/services/'))) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200);
    const html = await response.text();
    for (const phrase of ['id="project-fit"', 'A good fit when', 'Consider an alternative when', 'Bring to discovery', 'Agree how success will be tested', '/about#editorial-approach', 'Illustrative planning example', 'Primary technical reference:', 'Acceptance checks']) assert.ok(html.includes(phrase), `${path}: ${phrase}`);
    assert.ok(html.includes('id="guidance-sources"'), `${path}: visible provenance`);
    assert.ok(html.includes('Publisher and organizational author'), `${path}: honest authorship`);
    const entities = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    const page = entities.find(entity => entity['@type'] === 'WebPage');
    const service = entities.find(entity => entity['@type'] === 'Service');
    assert.equal(page?.author?.['@id'], productionOrigin + '/#organization');
    assert.equal(page?.publisher?.['@id'], page.author['@id']);
    assert.equal(page?.mainEntity?.['@id'], service?.['@id']);
    assert.equal(service?.mainEntityOfPage?.['@id'], page?.['@id']);
    const visibleDates = [...html.matchAll(/<time\b[^>]*datetime="([^"]+)"/gi)].map(match => match[1]);
    assert.ok(visibleDates.includes(page.dateModified), `${path}: visible date matches schema`);
    assert.ok(html.includes(`href="${page.citation[0].url}"`), `${path}: visible citation matches schema`);
    assert.equal(page.reviewedBy, undefined, 'Do not invent an expert reviewer');
  }
  for (const [path, type] of [['/about', 'AboutPage'], ['/contact', 'ContactPage']]) {
    const html = await (await fetch(base + path)).text();
    const entities = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    const page = entities.find(entity => entity['@type'] === type);
    assert.equal(page?.mainEntity?.['@id'], productionOrigin + '/#organization');
    assert.equal(page?.url, productionOrigin + path);
  }
});

test('robots policy and sitemap agree on the eligible production URLs', async () => {
  const robots = await fetch(base + '/robots.txt');
  assert.equal(robots.status, 200);
  assert.match(robots.headers.get('content-type') || '', /^text\/plain\b/);
  const rules = await robots.text();
  assert.match(rules, /^User-agent: \*\r?$/mi);
  const indexable = /^Allow: \/\r?$/mi.test(rules);
  if (expectedIndexing !== undefined) {
    assert.equal(String(indexable), expectedIndexing, 'expected deployment indexing mode');
  }
  if (indexable) {
    assert.equal((rules.match(/^User-agent:.*$/gmi) ?? []).length, 9);
    assert.deepEqual(rules.match(/^Disallow:.*$/gmi), ['Disallow: /api/', 'Disallow: /api/']);
    for (const agent of ['OAI-SearchBot', 'GPTBot', 'Claude-SearchBot', 'ClaudeBot', 'Claude-User', 'ChatGPT-User', 'Google-Extended', 'PerplexityBot']) {
      assert.ok(rules.split(/\r?\n/).includes(`User-agent: ${agent}`), agent);
    }
    assert.doesNotMatch(rules, /^Disallow: \/\r?$/mi);
    assert.ok(rules.split(/\r?\n/).includes('Sitemap: ' + productionOrigin + '/sitemap.xml'));
    assert.ok(!robots.headers.has('x-robots-tag'));
  } else {
    assert.equal((rules.match(/^User-agent:.*$/gmi) ?? []).length, 1);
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
  const dates = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(match => match[1]);
  assert.equal(dates.length, urls.length, 'Every sitemap URL needs an actual content-revision date');
  for (const date of dates) {
    assert.match(date, /^\d{4}-\d{2}-\d{2}(?:T[^<]+)?$/);
    // Date-only revisions are calendar dates maintained by this India-based
    // business. Midnight UTC would incorrectly mark today's IST edit as future.
    const timestamp = Date.parse(date.length === 10 ? `${date}T00:00:00+05:30` : date);
    assert.ok(Number.isFinite(timestamp) && timestamp <= Date.now(), date);
  }
});

test('all 32 content URLs return HTTP 200 with one canonical and one applicable robots tag', async () => {
  const rules = await fetch(base + '/robots.txt').then(r => r.text());
  const production = /^Allow: \/\r?$/mi.test(rules);
  const titles = new Set();
  const descriptions = new Set();
  for (const path of [...searchPages, ...reviewPages]) {
    const response = await fetch(base + path, { redirect: 'manual' });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, path);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1].trim();
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1].trim();
    assert.ok(title && !titles.has(title), `${path} unique title`);
    assert.ok(description && !descriptions.has(description), `${path} unique description`);
    titles.add(title);
    descriptions.add(description);
    const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
    assert.equal(canonicals.length, 1, path);
    if (production) assert.equal(new URL(canonicals[0][1]).href, new URL(path, productionOrigin).href);
    else assert.equal(new URL(canonicals[0][1]).pathname, path);
    const shareImage = new URL('/aarysoft-social-preview.png', canonicals[0][1]).href;
    assert.deepEqual([...html.matchAll(/<meta property="og:image" content="([^"]+)"/g)].map(match => match[1]), [shareImage], path);
    assert.deepEqual([...html.matchAll(/<meta name="twitter:image" content="([^"]+)"/g)].map(match => match[1]), [shareImage], path);

    const tags = [...html.matchAll(/<meta name="robots" content="([^"]*)"/g)];
    assert.equal(tags.length, 1, path);
    assert.doesNotMatch(html, /<meta name="(?:googlebot|bingbot)"/i, path);
    const [index, follow] = tags[0][1].split(', ');
    assert.equal(index, production && searchPages.includes(path) ? 'index' : 'noindex', path);
    assert.equal(follow, production ? 'follow' : 'nofollow', path);
    assert.equal(response.headers.get('x-robots-tag'), production ? null : 'noindex, nofollow', path);
  }
});

test('editorial guides, services and demonstrations link to relevant pages', async () => {
  const guides = searchPages.filter(path => path.startsWith('/insights/'));
  for (const path of guides) {
    const html = await fetch(base + path).then(r => r.text());
    const article = html.match(/<article\b[\s\S]*?<\/article>/)?.[0] ?? '';
    const related = article.match(/Related service[\s\S]*?href="(\/services\/[^"]+)"/)?.[1];
    assert.ok(related && searchPages.includes(related), path);
    const service = await fetch(base + related).then(r => r.text());
    assert.ok(service.includes(`href="${path}"`), `${related} links back to ${path}`);
  }
  for (const path of reviewPages.filter(page => page.startsWith('/work/'))) {
    const html = await fetch(base + path).then(r => r.text());
    const related = html.match(/Related service[\s\S]*?href="(\/services\/[^"]+)"/)?.[1];
    assert.ok(related && searchPages.includes(related), path);
  }
});

test('portfolio pages separate client work from demonstrations and make only supported claims', async () => {
  const work = await fetch(base + '/work').then(r => r.text());
  const main = work.match(/<main\b[\s\S]*<\/main>/)?.[0] ?? '';
  const client = main.slice(main.indexOf('id="work"'), main.indexOf('id="demonstrations"'));
  assert.equal((client.match(/data-project="/g) || []).length, 8);
  assert.doesNotMatch(client, /demonstration project/i);
  assert.match(main.slice(main.indexOf('id="demonstrations"')), /not client engagements/);
  assert.doesNotMatch(work, /<iframe|<video|autoplay/i);
  assert.doesNotMatch(work, /Rajesh Mehta|Sarah Whitfield|Daniel Okafor|Maya Desai|Elliot Brooks|sample quote/i, 'invented reviews must not return');
  for (const name of ['Pradip Savani', 'Parth Dhanani', 'Marry Taylor', 'Jack Samuales', 'Leach Ray']) assert.ok(work.includes(name), name);
  assert.doesNotMatch(work, /"@type":"(Review|AggregateRating)"/);
  for (const url of ['https://vaeginutra.com/', 'https://92fivejewels.com/', 'https://www.earthvya.in/', 'https://shaswat.in/', 'https://abdesignjewellery.com/', 'https://jasfira.com/']) assert.ok(client.includes(`href="${url}"`), url);
  for (const slug of ['vaegi-nutra', '92five-jewels', 'earthvya', 'vrinda-fabrics', 'jackconstructions']) {
    const html = await fetch(`${base}/work/${slug}`).then(r => r.text());
    for (const phrase of ['Business need', 'What Aarysoft did', 'Related service']) assert.ok(html.includes(phrase), `${slug}: ${phrase}`);
    const entities = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    assert.equal(entities.find(entity => entity['@type'] === 'WebPage')?.mainEntity?.creator?.['@id'], productionOrigin + '/#organization');
    assert.ok(!entities.some(entity => /Review|AggregateRating/.test(JSON.stringify(entity))), slug);
    const organization = entities.find(entity => entity['@type'] === 'Organization');
    assert.ok(!JSON.stringify(organization?.sameAs ?? []).includes(slug.split('-')[0]), 'client sites are not Aarysoft profiles');
  }
  for (const slug of ['vrinda-fabrics', 'jackconstructions']) {
    const html = await fetch(`${base}/work/${slug}`).then(r => r.text());
    assert.match(html, /Concept screen with sample data, not the client/);
    assert.doesNotMatch(html, /Visit Website/);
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
    ['/llms.txt', 200], ['/llms-full.txt', 200], ['/index.md', 200],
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
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
  const [organization, ...duplicates] = schemas.filter(schema => schema['@type'] === 'Organization');
  assert.ok(organization);
  assert.equal(duplicates.length, 0);
  const contact = await fetch(base + '/contact').then(r => r.text());
  assert.match(contact, /Enquiry hours<\/[^>]+>[\s\S]{0,500}>24\/7</);
  assert.ok(contact.includes(`href="tel:${organization.contactPoint.telephone}"`));
  assert.ok(contact.includes(`href="mailto:${organization.contactPoint.email}"`));
  assert.deepEqual(organization.contactPoint.hoursAvailable, {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  });
  const legacy = await fetch(base + '/api/og?title=Audit%20share%20preview', { redirect: 'manual' });
  assert.equal(legacy.status, 308);
  assert.equal(new URL(legacy.headers.get('location'), base).pathname, '/aarysoft-social-preview.png');
  const image = await fetch(base + '/aarysoft-social-preview.png');
  assert.equal(image.status, 200);
  assert.match(image.headers.get('content-type') || '', /image\/png/);
  const png = Buffer.from(await image.arrayBuffer());
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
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
  assert.ok(hasVaryToken(homepage, 'Accept'), 'HTML must vary on the exact Accept token, not only Accept-Encoding');
  assert.match(homepage.headers.get('cache-control') || '', /\bno-store\b/);
  const html = await homepage.text();
  assert.ok(Buffer.byteLength(html) < 440000, 'Homepage HTML must not grow beyond the full animated design; agents use the compact Markdown');
  for (const id of ['who-we-are', 'why-us', 'technology', 'services', 'solutions', 'industries', 'work', 'process', 'ai', 'faq']) assert.ok(html.includes(`id="${id}"`), `The homepage design must keep its ${id} section`);
  for (const hook of ['data-rise-lines', 'data-rise-group', 'data-count', 'data-motion', 'headline-in', 'svc-card', 'footer-wordmark']) assert.ok(html.includes(hook), `The homepage design must keep its ${hook} effect`);
  assert.match(html, /src="\/agent-tools\.js"/);
  const toolScript = await fetch(base + '/agent-tools.js');
  assert.equal(toolScript.status, 200);
  assert.match(await toolScript.text(), /registerTool/);
  assert.match(html, /"@type":"Service"/);
  const markdown = await fetch(base, { headers: { Accept: 'text/markdown' } });
  assert.equal(markdown.status, 200);
  assert.match(markdown.headers.get('content-type') || '', /text\/markdown/);
  assert.match(markdown.headers.get('x-robots-tag') || '', /\bnoindex\b/);
  assert.ok(hasVaryToken(markdown, 'Accept'));
  assert.match(markdown.headers.get('cache-control') || '', /\bno-store\b/);
  const body = await markdown.text();
  assert.match(body, /^# Aarysoft Technologies/);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  const headings = [...main.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)]
    .map(match => match[1].replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').trim());
  assert.ok(headings.length >= 8, 'Homepage must keep its primary overview sections');
  for (const heading of headings) assert.ok(body.includes(heading), `Markdown omits main section: ${heading}`);
  assert.ok(body.length < html.length / 4, 'Markdown must be substantially smaller than HTML');
  const robots = await fetch(base + '/robots.txt').then(r => r.text());
  assert.match(robots, /Content-Signal: search=(yes|no), ai-train=no/);
  if (robots.includes('search=yes')) assert.doesNotMatch(robots, /^Disallow: \/$/m);
  const llms = await fetch(base + '/llms.txt');
  assert.equal(llms.status, 200);
  const directory = await llms.text();
  assert.match(directory, /\/services/);
  assert.match(directory, /Business enquiries available 24\/7/);
  const card = await fetch(base + '/.well-known/mcp/server-card.json');
  assert.equal(card.status, 200);
  assert.match((await card.json()).transport.endpoint, /\/mcp$/);
});

test('www permanently redirects to the approved apex and preserves path and query', async () => {
  const local = ['localhost', '127.0.0.1'].includes(new URL(base).hostname);
  const path = '/services/web-development?ref=qa%20check&source=seo';
  // Fetch can normalize Host to the URL authority. A raw local HTTP request
  // exercises the app's host redirect without needing public DNS changes.
  const response = local ? await new Promise(async (resolve, reject) => {
    const { get } = await import(new URL(base).protocol === 'https:' ? 'node:https' : 'node:http');
    const request = get(new URL(path, base), { headers: { Host: 'www.aarysoft.com' } }, response => {
      response.resume();
      resolve({ status: response.statusCode, location: response.headers.location });
    });
    request.on('error', reject);
  }) : await fetch('https://www.aarysoft.com' + path, { redirect: 'manual' }).then(response => ({ status: response.status, location: response.headers.get('location') }));
  assert.equal(response.status, 308);
  const destination = new URL(response.location);
  assert.equal(destination.origin, productionOrigin);
  assert.equal(destination.pathname, '/services/web-development');
  assert.equal(destination.searchParams.get('ref'), 'qa check');
  assert.equal(destination.searchParams.get('source'), 'seo');
});

test('homepage representation stays correct in both request orders and honors Accept quality', async () => {
  for (const accepts of [
    ['text/html', 'text/markdown', 'text/html'],
    ['text/markdown', 'text/html', 'text/markdown'],
    ['text/markdown;q=0', 'text/html, text/markdown;q=0.2', 'text/html;q=0.2, text/markdown'],
  ]) {
    for (const accept of accepts) {
      const response = await fetch(base + '/', { headers: { Accept: accept } });
      const markdown = accept === 'text/markdown' || accept === 'text/html;q=0.2, text/markdown';
      assert.equal(response.status, 200);
      assert.ok(hasVaryToken(response, 'Accept'), accept);
      assert.match(response.headers.get('cache-control') || '', /\bprivate\b/);
      assert.match(response.headers.get('cache-control') || '', /\bno-store\b/);
      assert.equal(response.headers.get('cdn-cache-control'), 'no-store');
      assert.match(response.headers.get('content-type') || '', markdown ? /text\/markdown/ : /text\/html/);
      assert.match(await response.text(), markdown ? /^# Aarysoft Technologies/ : /<h1[\s>]/);
    }
  }
});

test('editorial improvements are visible and match article structured data', async () => {
  for (const slug of ['choosing-build-versus-buy', 'where-to-start-with-ai', 'core-web-vitals-are-an-engineering-problem', 'design-systems-that-survive', 'modernising-legacy-without-a-rewrite', 'cloud-cost-is-an-architecture-decision', 'integration-failures-should-be-loud']) {
    const response = await fetch(base + '/insights/' + slug);
    const html = await response.text();
    assert.match(html, /In brief/, slug);
    assert.match(html, /References and further reading/, slug);
    assert.match(html, /Illustrative workflow/, slug);
    assert.match(html, /How to check the result/, slug);
    assert.match(html, /about#editorial-approach/, slug);
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    const article = schemas.find(schema => schema['@type'] === 'BlogPosting');
    assert.deepEqual(article.image, [new URL('/aarysoft-social-preview.png', article.mainEntityOfPage).href], slug);
    assert.ok(article.citation.length > 0, slug);
    const faq = schemas.find(schema => schema['@type'] === 'FAQPage');
    assert.ok(faq.mainEntity.length >= 3, slug);
    const visible = html.slice(html.indexOf('<main'));
    for (const item of faq.mainEntity) assert.ok(visible.includes(item.name), `${slug}: ${item.name}`);
    assert.equal(article.dateModified, '2026-12-25');
    for (const source of article.citation) assert.ok(html.includes(`href="${source}"`), source);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title && title.length <= 60, slug);
  }
  const about = await fetch(base + '/about').then(response => response.text());
  assert.doesNotMatch(about, /Eleven years|12\+/);
  assert.match(about, /id="editorial-approach"/);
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
  const company = await rpc('tools/call', { name: 'get_company_info', arguments: {} });
  const { contact } = JSON.parse(company.result.content[0].text);
  assert.equal(contact.enquiryHours, '24/7');
  assert.equal(contact.whatsapp, `https://wa.me/${contact.phone.replace(/\D/g, '')}`);
});


test('all content pages revalidate while fingerprinted assets remain immutable', async () => {
  for (const path of [...searchPages, ...reviewPages]) {
    const response = await fetch(base + path);
    assert.doesNotMatch(response.headers.get('cache-control') || '', /s-maxage=[1-9]/, path);
    assert.match(response.headers.get('cdn-cache-control') || '', /no-store|no-cache/, path);
    assert.match(response.headers.get('cache-control') || '', /must-revalidate/, path);
  }
  const home = await fetch(base).then(response => response.text());
  const asset = home.match(/src="([^"]*\/_next\/static\/[^"]+\.js)"/)?.[1];
  assert.ok(asset, 'A fingerprinted script must be present');
  const response = await fetch(new URL(asset, base));
  assert.equal(response.status, 200);
  assert.match(response.headers.get('cache-control') || '', /immutable/);
});

test('release receipt identifies the served production build without entering search', async () => {
  const response = await fetch(base + '/release.json');
  assert.equal(response.status, 200);
  assert.match(response.headers.get('x-robots-tag') || '', /noindex/);
  assert.match(response.headers.get('cache-control') || '', /no-store/);
  const release = await response.json();
  assert.ok(release.buildId);
  assert.match(release.lockSha256, /^[a-f0-9]{64}$/);
  assert.equal(release.indexable, true);
  assert.equal(release.approvedUrlCount, searchPages.length);
});

test('every guide is linked from other guides, and descriptions fit search results', async () => {
  const guides = searchPages.filter(path => path.startsWith('/insights/'));
  const inbound = new Map(guides.map(path => [path, 0]));
  for (const path of guides) {
    const html = await fetch(base + path).then(r => r.text());
    const description = html.match(/<meta name="description" content="([^"]+)"/)[1].replace(/&[^;]+;/g, "'");
    assert.ok(description.length >= 120 && description.length <= 160, `${path}: ${description.length}`);
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    for (const other of guides) if (other !== path && main.includes(`href="${other}"`)) inbound.set(other, inbound.get(other) + 1);
  }
  for (const [path, links] of inbound) assert.ok(links >= 3, `${path}: ${links} links from other guides`);
  for (const path of searchPages.filter(page => page.startsWith('/services/'))) {
    const html = await fetch(base + path).then(r => r.text());
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    for (const target of ['/solutions', '/industries']) assert.ok(main.includes(`href="${target}"`), `${path} -> ${target}`);
  }
});

test('directory pages list what they show and the full AI text covers every service and guide', async () => {
  for (const path of ['/solutions', '/industries', '/services', '/insights']) {
    const html = await fetch(base + path).then(r => r.text());
    const entities = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    const items = entities.find(entity => entity['@type'] === 'CollectionPage')?.mainEntity.itemListElement;
    assert.ok(items?.length >= 6, path);
    for (const item of items) {
      const hash = new URL(item.url).hash.slice(1);
      if (hash) assert.ok(html.includes(`id="${hash}"`), `${path}#${hash}`);
    }
  }
  const text = await fetch(base + '/llms-full.txt').then(r => r.text());
  for (const path of searchPages.filter(page => /^\/(services|insights)\/./.test(page))) assert.ok(text.includes(productionOrigin + path), path);
});
