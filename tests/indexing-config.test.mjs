import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { PHASE_PRODUCTION_BUILD, PHASE_PRODUCTION_SERVER } from 'next/constants.js';
import { productionOrigin } from '../config/production-origin.mjs';

function evaluateConfig(overrides, phase = PHASE_PRODUCTION_BUILD) {
  const env = { ...process.env, NODE_ENV: 'production' };
  for (const key of ['NEXT_PUBLIC_SITE_URL', 'SITE_INDEXABLE', 'VERCEL_ENV', 'VERCEL_PROJECT_PRODUCTION_URL']) {
    delete env[key];
  }
  return spawnSync(process.execPath, ['--input-type=module', '-e', `
    import configureNext from './next.config.mjs';
    console.log(configureNext(${JSON.stringify(phase)}).env.NEXT_PUBLIC_SITE_INDEXABLE);
  `], { env: { ...env, ...overrides }, encoding: 'utf8' });
}

test('an unconfigured or invalid apex indexing policy stops the build', () => {
  for (const policy of [undefined, 'TRUE']) {
    const result = evaluateConfig({
      NEXT_PUBLIC_SITE_URL: productionOrigin,
      ...(policy && { SITE_INDEXABLE: policy }),
    });
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, /Use npm run build:production/);
  }
});

test('explicit production indexing and intentional exclusion both compile', () => {
  for (const policy of ['true', 'false']) {
    const result = evaluateConfig({ NEXT_PUBLIC_SITE_URL: productionOrigin, SITE_INDEXABLE: policy });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.trim(), policy);
  }
});

test('preview, local build and production-server configuration still load', () => {
  const apex = { NEXT_PUBLIC_SITE_URL: productionOrigin };
  for (const [env, phase] of [
    [{ ...apex, VERCEL_ENV: 'preview', SITE_INDEXABLE: 'true' }, PHASE_PRODUCTION_BUILD],
    [{}, PHASE_PRODUCTION_BUILD],
    [apex, PHASE_PRODUCTION_SERVER],
  ]) {
    const result = evaluateConfig(env, phase);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.trim(), 'false');
  }
});

test('Next env loading enables production indexing and preserves preview, staging and development exclusions', () => {
  for (const [overrides, development, expectedOrigin, expectedIndexing] of [
    [{}, false, productionOrigin, 'true'],
    [{ VERCEL_ENV: 'preview' }, false, productionOrigin, 'false'],
    [{ SITE_INDEXABLE: 'false' }, false, productionOrigin, 'false'],
    [{ NODE_ENV: 'development' }, true, 'http://localhost:3000', 'false'],
  ]) {
    const env = { ...process.env, NODE_ENV: 'production' };
    for (const key of ['NEXT_PUBLIC_SITE_URL', 'SITE_INDEXABLE', 'VERCEL_ENV', 'VERCEL_PROJECT_PRODUCTION_URL', 'NEXT_PUBLIC_GA_MEASUREMENT_ID']) {
      delete env[key];
    }
    const result = spawnSync(process.execPath, ['--input-type=module', '-e', `
      import nextEnv from '@next/env';
      nextEnv.loadEnvConfig(process.cwd(), ${development});
      const { default: configureNext } = await import('./next.config.mjs');
      const config = configureNext(${JSON.stringify(PHASE_PRODUCTION_BUILD)});
      console.log(JSON.stringify(config.env));
    `], { env: { ...env, ...overrides }, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    const config = JSON.parse(result.stdout.trim());
    assert.equal(config.NEXT_PUBLIC_SITE_URL, expectedOrigin);
    assert.equal(config.NEXT_PUBLIC_SITE_INDEXABLE, expectedIndexing);
    if (expectedIndexing === 'true') assert.match(config.NEXT_PUBLIC_GA_MEASUREMENT_ID, /^G-[A-Z0-9]+$/);
    else assert.equal(config.NEXT_PUBLIC_GA_MEASUREMENT_ID, '');
  }
});
