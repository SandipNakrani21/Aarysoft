import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { validateProductionBuild } from './validate-production-build.mjs';
import { access, cp, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import nextEnv from '@next/env';

nextEnv.loadEnvConfig(process.cwd(), false);
const distDir = process.env.NEXT_DIST_DIR || '.next';
const standalone = join(distDir, 'standalone');
await access(join(standalone, 'server.js'));

const policy = await validateProductionBuild(distDir, process.env.npm_lifecycle_event === 'postbuild:production');
let revision = null;
let sourceDirty = null;
try { revision = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); sourceDirty = Boolean(execFileSync('git', ['status', '--porcelain', '--untracked-files=normal'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()); } catch { /* Uploaded bundles need not contain Git metadata. */ }
const release = {
  buildId: (await readFile(join(distDir, 'BUILD_ID'), 'utf8')).trim(),
  sourceRevision: revision,
  sourceDirty,
  packagedAt: new Date().toISOString(),
  indexable: policy.indexable,
  approvedUrlCount: policy.urls.length,
  lockSha256: createHash('sha256').update(await readFile('package-lock.json')).digest('hex'),
};

// Next.js leaves assets outside its traced server bundle by default.
await Promise.all([
  cp('public', join(standalone, 'public'), { recursive: true }),
  cp(join(distDir, 'static'), join(standalone, distDir, 'static'), { recursive: true }),
]);
await writeFile(join(standalone, 'public/release.json'), JSON.stringify(release, null, 2) + '\n');
console.log(`Generated indexing policy verified; ${policy.urls.length} approved URLs.`);
console.log(`Standalone deployment ready at ${standalone}.`);
