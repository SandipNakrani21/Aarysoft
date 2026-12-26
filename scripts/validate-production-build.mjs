import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { productionOrigin } from '../config/production-origin.mjs';

export const approvedSearchPaths = ['/', '/about', '/contact', '/industries', '/services', '/solutions', '/insights', ...['custom-software-development', 'web-development', 'mobile-app-development', 'ai-and-automation', 'ui-ux-design', 'cloud-and-devops', 'erp-and-crm', 'api-and-system-integration'].map(slug => '/services/' + slug), ...['choosing-build-versus-buy', 'where-to-start-with-ai', 'core-web-vitals-are-an-engineering-problem', 'design-systems-that-survive', 'modernising-legacy-without-a-rewrite', 'cloud-cost-is-an-architecture-decision', 'integration-failures-should-be-loud'].map(slug => '/insights/' + slug), '/work', ...['vaegi-nutra', '92five-jewels', 'earthvya'].map(slug => '/work/' + slug)];

// Inspect generated output, not only source configuration. This runs before
// the deployable standalone bundle is packaged.
export async function validateProductionBuild(distDir, requireIndexing = false) {
  const build = JSON.parse(await readFile(join(distDir, 'required-server-files.json'), 'utf8'));
  const indexable = build.config.env.NEXT_PUBLIC_SITE_INDEXABLE === 'true';
  if (requireIndexing) assert.ok(indexable, 'Public production output must enable indexing.');
  if (!indexable) return { indexable, urls: [] };
  assert.equal(build.config.env.NEXT_PUBLIC_SITE_URL, productionOrigin);
  const robots = await readFile(join(distDir, 'server/app/robots.txt.body'), 'utf8');
  assert.match(robots, /^Allow: \/\r?$/m);
  assert.doesNotMatch(robots, /^Disallow: \/\r?$/m);
  assert.ok(robots.includes(`Sitemap: ${productionOrigin}/sitemap.xml`));
  const sitemap = await readFile(join(distDir, 'server/app/sitemap.xml.body'), 'utf8');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  const dates = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(match => match[1]);
  assert.equal(urls.length, approvedSearchPaths.length, 'All approved search pages must be in the generated sitemap.');
  assert.deepEqual([...urls].sort(), approvedSearchPaths.map(path => new URL(path, productionOrigin).href).sort(), 'Sitemap must match the approved routes, not merely its URL count.');
  assert.equal(dates.length, urls.length);
  for (const date of dates) assert.ok(Number.isFinite(Date.parse(date)) && Date.parse(date.length === 10 ? `${date}T00:00:00+05:30` : date) <= Date.now(), `Invalid lastmod: ${date}`);
  for (const url of urls) {
    const parsed = new URL(url);
    assert.equal(parsed.origin, productionOrigin);
    const file = parsed.pathname === '/' ? 'index' : parsed.pathname.slice(1);
    const html = await readFile(join(distDir, 'server/app', file + '.html'), 'utf8');
    assert.match(html, /<meta name="robots" content="index, follow/);
    assert.doesNotMatch(html, /<meta name="(?:robots|googlebot|bingbot)"[^>]*content="[^"]*noindex/);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(canonical, url);
    assert.equal(new URL(canonical).href, url);
  }
  return { indexable, urls };
}
