import { access, cp } from 'node:fs/promises';
import { join } from 'node:path';
import nextEnv from '@next/env';

nextEnv.loadEnvConfig(process.cwd(), false);
const distDir = process.env.NEXT_DIST_DIR || '.next';
const standalone = join(distDir, 'standalone');
await access(join(standalone, 'server.js'));

// Next.js leaves assets outside its traced server bundle by default.
await Promise.all([
  cp('public', join(standalone, 'public'), { recursive: true }),
  cp(join(distDir, 'static'), join(standalone, distDir, 'static'), { recursive: true }),
]);
console.log(`Standalone deployment ready at ${standalone}.`);
