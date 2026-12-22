import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { approvedSearchPaths, validateProductionBuild } from '../scripts/validate-production-build.mjs';
const origin = 'https://aarysoft.com';
async function fixture(t, indexable = true) {
  const dir = await mkdtemp(join(tmpdir(), 'aarysoft-release-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await mkdir(join(dir, 'server/app'), { recursive: true });
  await writeFile(join(dir, 'required-server-files.json'), JSON.stringify({ config: { env: { NEXT_PUBLIC_SITE_INDEXABLE: String(indexable), NEXT_PUBLIC_SITE_URL: origin } } }));
  await writeFile(join(dir, 'server/app/robots.txt.body'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  const xml = '<urlset>' + approvedSearchPaths.map(path => `<url><loc>${new URL(path, origin).href}</loc><lastmod>2026-12-20</lastmod></url>`).join('') + '</urlset>';
  await writeFile(join(dir, 'server/app/sitemap.xml.body'), xml);
  for (const path of approvedSearchPaths) {
    const file = join(dir, 'server/app', (path === '/' ? 'index' : path.slice(1)) + '.html');
    await mkdir(join(file, '..'), { recursive: true });
    await writeFile(file, `<meta name="robots" content="index, follow"/><link rel="canonical" href="${new URL(path, origin).href}"/>`);
  }
  return dir;
}
test('generated production output passes only with all approved routes and metadata', async t => {
  const dir = await fixture(t);
  assert.equal((await validateProductionBuild(dir, true)).urls.length, 14);
  await writeFile(join(dir, 'server/app/services.html'), '<meta name="robots" content="noindex, nofollow"/>');
  await assert.rejects(validateProductionBuild(dir, true));
});
test('empty sitemap and global crawl exclusion block packaging', async t => {
  const dir = await fixture(t);
  await writeFile(join(dir, 'server/app/robots.txt.body'), 'User-agent: *\nDisallow: /\n');
  await assert.rejects(validateProductionBuild(dir, true));
  await writeFile(join(dir, 'server/app/robots.txt.body'), `Allow: /\nSitemap: ${origin}/sitemap.xml\n`);
  await writeFile(join(dir, 'server/app/sitemap.xml.body'), '<urlset/>');
  await assert.rejects(validateProductionBuild(dir, true));
});
test('intentional staging stays excluded but cannot be packaged as public production', async t => {
  const dir = await fixture(t, false);
  assert.equal((await validateProductionBuild(dir)).indexable, false);
  await assert.rejects(validateProductionBuild(dir, true), /enable indexing/);
});
