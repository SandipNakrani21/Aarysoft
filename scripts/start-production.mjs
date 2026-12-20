import { readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import nextEnv from '@next/env';

process.env.NODE_ENV = 'production';
nextEnv.loadEnvConfig(process.cwd(), false);
const { default: configureNext } = await import('../next.config.mjs');
const runtimeConfig = configureNext('phase-production-server');
const build = JSON.parse(await readFile(join(runtimeConfig.distDir, 'required-server-files.json'), 'utf8'));
for (const key of ['NEXT_PUBLIC_SITE_URL', 'NEXT_PUBLIC_SITE_INDEXABLE', 'NEXT_PUBLIC_GA_MEASUREMENT_ID']) {
  if (build.config.env[key] !== runtimeConfig.env[key]) {
    throw new Error(`${key} differs between build and runtime. Align the host environment and rebuild before starting.`);
  }
}

const args = process.argv.slice(2);
const portArg = args.findIndex(value => value === '--port' || value === '-p');
const port = Number(portArg >= 0 ? args[portArg + 1] : process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('A valid PORT or --port is required.');

process.env.PORT = String(port);
process.env.HOSTNAME = '0.0.0.0';
const entry = resolve(runtimeConfig.distDir, 'standalone', 'server.js');
await import(pathToFileURL(entry).href);
