import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import nextEnv from '@next/env';

process.env.NODE_ENV = 'production';
nextEnv.loadEnvConfig(process.cwd(), false);
const { default: next } = await import('next');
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

const app = next({ dev: false, hostname: '0.0.0.0', port });
const handle = app.getRequestHandler();
await app.prepare();

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url || '/', 'http://localhost').pathname;
  const homepage = pathname === '/';
  const indexingPolicy = pathname === '/robots.txt' || pathname === '/sitemap.xml';
  if (homepage || indexingPolicy) {
    // Next 15's generated page handler replaces Vary rather than merging it.
    // Preserve its RSC tokens and Accept at the final Node response boundary.
    const setHeader = response.setHeader.bind(response);
    response.setHeader = (name, value) => {
      if (homepage && name.toLowerCase() === 'vary') {
        const tokens = String(value).split(',').map(token => token.trim()).filter(Boolean);
        if (!tokens.some(token => token === '*' || token.toLowerCase() === 'accept')) tokens.push('Accept');
        value = [...new Set(tokens)].join(', ');
      }
      // Shared caches must not reuse one negotiated representation for another.
      // The page remains prerendered; this changes HTTP caching, not rendering.
      if (name.toLowerCase() === 'cache-control') value = 'private, no-cache, no-store, max-age=0, must-revalidate';
      return setHeader(name, value);
    };
    if (homepage) response.setHeader('Vary', 'Accept');
    response.setHeader('Cache-Control', 'private, no-cache, no-store, max-age=0, must-revalidate');
    response.setHeader('CDN-Cache-Control', 'no-store');
  }
  try {
    await handle(request, response);
  } catch (error) {
    console.error('Request failed:', error);
    if (!response.headersSent) response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Internal server error');
  }
});
server.listen(port, '0.0.0.0', () => console.log(`Production server ready at http://localhost:${port}`));
server.on('error', error => { console.error(error); process.exitCode = 1; });

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => {
    server.close(() => { void app.close(); });
    server.closeIdleConnections();
  });
}
