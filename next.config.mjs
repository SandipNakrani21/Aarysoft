import { productionOrigin } from './config/production-origin.mjs';
import { PHASE_PRODUCTION_BUILD } from 'next/constants.js';
import { fileURLToPath } from 'node:url';

const productionUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined);
const dev = process.env.NODE_ENV === 'development';
const resolvedUrl = new URL(productionUrl || 'http://localhost:3000');
if (!['http:', 'https:'].includes(resolvedUrl.protocol) || resolvedUrl.username || resolvedUrl.password) throw new Error('SITE_URL must be a public HTTP(S) URL.');
const productionBuild = !dev && process.env.VERCEL_ENV !== 'preview';
const explicitIndexing = process.env.SITE_INDEXABLE === 'true';
if (productionBuild && explicitIndexing && resolvedUrl.origin !== productionOrigin) {
  throw new Error(`Production indexing requires ${productionOrigin}.`);
}
const indexable = productionBuild && resolvedUrl.origin === productionOrigin &&
  (explicitIndexing || (process.env.SITE_INDEXABLE !== 'false' && process.env.VERCEL_ENV === 'production'));
const configuredMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || '';
if (configuredMeasurementId && !/^G-[A-Z0-9]+$/.test(configuredMeasurementId)) {
  throw new Error('NEXT_PUBLIC_GA_MEASUREMENT_ID must be a GA4 Measurement ID starting with G-.');
}
const measurementId = indexable ? configuredMeasurementId : '';
const googleTag = measurementId ? ' https://www.googletagmanager.com' : '';
const analyticsHosts = measurementId ? `${googleTag} https://*.google-analytics.com` : '';
const csp = [
  "default-src 'self'", "base-uri 'self'", "object-src 'none'", "frame-ancestors 'self'",
  "script-src 'self' 'unsafe-inline'" + (dev ? " 'unsafe-eval'" : '') + googleTag,
  "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:" + analyticsHosts, "font-src 'self' data:",
  "connect-src 'self'" + (dev ? ' ws: wss:' : '') + analyticsHosts + (measurementId ? ' https://*.google.com' : ''),
  "form-action 'self'", "frame-src 'none'"
].join('; ');
const nextConfig = {
  output: 'standalone',
  outputFileTracingRoot: fileURLToPath(new URL('.', import.meta.url)),
  distDir: process.env.NEXT_DIST_DIR || '.next',
  env: { NEXT_PUBLIC_SITE_URL: resolvedUrl.origin, NEXT_PUBLIC_SITE_INDEXABLE: String(indexable), NEXT_PUBLIC_GA_MEASUREMENT_ID: measurementId },
  devIndicators: false, poweredByHeader: false, compress: true, reactStrictMode: true,
  images: { formats: ['image/webp'] },
  async redirects() {
    return [{
      source: '/:path*',
      has: [{ type: 'host', value: 'www.aarysoft.com' }],
      destination: `${productionOrigin}/:path*`,
      permanent: true,
    }, {
      source: '/api/og',
      destination: '/aarysoft-social-preview.png',
      permanent: true,
    }];
  },
  async headers() {
    return [{ source: '/', headers: [
      { key: 'Link', value: '</llms.txt>; rel="describedby"; type="text/plain", </index.md>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"' },
      { key: 'Vary', value: 'Accept' },
      { key: 'CDN-Cache-Control', value: 'no-store' },
    ] }, { source: '/(.*)', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Content-Security-Policy', value: csp },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
      ...(!indexable ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] : []),
      ...(process.env.ENABLE_HSTS === 'true' && resolvedUrl.protocol === 'https:' ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }] : [])
    ] }, ...(indexable ? ['/api/:path*', '/mcp', '/.well-known/mcp/server-card.json', '/llms.txt', '/llms-full.txt', '/website-validation-2026-12-20.json', '/release.json'].map(source => ({
      source,
      headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
    })) : [])];
  }
};
export default function configureNext(phase) {
  const explicitPolicy = explicitIndexing || process.env.SITE_INDEXABLE === 'false';
  if (phase === PHASE_PRODUCTION_BUILD && productionBuild &&
      resolvedUrl.origin === productionOrigin && process.env.VERCEL_ENV !== 'production' &&
      !explicitPolicy) {
    throw new Error(
      `Builds targeting ${productionOrigin} must set SITE_INDEXABLE=true or SITE_INDEXABLE=false. Use npm run build:production for the public deployment.`,
    );
  }
  return nextConfig;
}
