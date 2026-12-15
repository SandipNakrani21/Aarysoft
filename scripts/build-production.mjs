import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { productionOrigin } from '../config/production-origin.mjs';

const providerEnvironment = process.env.VERCEL_ENV;
if (providerEnvironment && providerEnvironment !== 'production') {
  throw new Error('Use npm run build for previews. This command enables production indexing.');
}

const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
if (configuredOrigin && new URL(configuredOrigin).origin !== productionOrigin) {
  throw new Error(`The production indexing build requires ${productionOrigin}.`);
}

const require = createRequire(import.meta.url);
const result = spawnSync(process.execPath, [require.resolve('next/dist/bin/next'), 'build'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    NODE_ENV: 'production',
    NEXT_PUBLIC_SITE_URL: productionOrigin,
    SITE_INDEXABLE: 'true',
  },
});

if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
