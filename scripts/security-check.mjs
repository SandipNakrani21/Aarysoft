import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { dependencyPolicyFindings, auditPolicyFindings } from './security-policy.mjs';

const lockText = readFileSync('package-lock.json', 'utf8');
const manifestText = readFileSync('package.json', 'utf8');
const lock = JSON.parse(lockText);
const manifest = JSON.parse(manifestText);
const findings = dependencyPolicyFindings(lock);
for (const section of ['dependencies', 'devDependencies', 'overrides']) {
  if (section !== 'overrides' && JSON.stringify(manifest[section] || {}) !== JSON.stringify(lock.packages[''][section] || {})) findings.push(`package.json ${section} and lockfile differ; run npm install first.`);
}
const guardedPackages = Object.entries(lock.packages).filter(([location]) => ['node_modules/next', 'node_modules/@next/env'].includes(location) || location.endsWith('/semver'));
for (const [location, pkg] of guardedPackages) {
  const installed = JSON.parse(readFileSync(`${location}/package.json`, 'utf8')).version;
  if (installed !== pkg.version) findings.push(`Installed ${location} differs from the lockfile; run npm ci first.`);
}
if (process.argv.includes('--push')) {
  const refs = readFileSync(0, 'utf8').trim().split('\n').filter(Boolean);
  for (const line of refs) {
    const [, sha] = line.trim().split(/\s+/);
    if (/^0+$/.test(sha)) continue;
    for (const file of ['package.json', 'package-lock.json']) {
      const committed = spawnSync('git', ['show', `${sha}:${file}`], { encoding: 'utf8' });
      const current = file === 'package.json' ? manifest : lock;
      if (committed.status !== 0 || JSON.stringify(JSON.parse(committed.stdout || '{}')) !== JSON.stringify(current)) {
        findings.push(`Pushed revision ${sha.slice(0, 12)} has different ${file}; audit that exact checkout before pushing.`);
      }
    }
  }
}
if (findings.length) {
  console.error('Security check blocked:\n- ' + findings.join('\n- '));
  process.exit(1);
}
if (!process.argv.includes('--offline')) {
  // Use npm's real CLI without shell interpolation on either Windows or Unix.
  const executable = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const cli = process.env.npm_execpath;
  const audit = cli
    ? spawnSync(process.execPath, [cli, 'audit', '--json', '--audit-level=low', '--registry=https://registry.npmjs.org/'], { encoding: 'utf8', timeout: 120000 })
    : spawnSync(executable, ['audit', '--json', '--audit-level=low', '--registry=https://registry.npmjs.org/'], { encoding: 'utf8', timeout: 120000, shell: process.platform === 'win32' });
  let report;
  try { report = JSON.parse(audit.stdout || '{}'); } catch { report = {}; }
  const auditFindings = auditPolicyFindings(report);
  if (audit.error || audit.status !== 0 || auditFindings.length) {
    console.error('Security check blocked: ' + (auditFindings.join(' ') || 'The registry audit failed or timed out.'));
    if (report.vulnerabilities) for (const [name, vulnerability] of Object.entries(report.vulnerabilities)) console.error(`${name}: ${vulnerability.severity}`);
    process.exit(1);
  }
  mkdirSync('.security', { recursive: true });
  writeFileSync('.security/latest-audit.json', JSON.stringify({ checkedAt: new Date().toISOString(), lockfileSha256: createHash('sha256').update(lockText).digest('hex'), audit: report }, null, 2));
}
console.log('Security check passed: patched dependency floors, matching installed/locked versions' + (process.argv.includes('--offline') ? '.' : ', zero registry vulnerabilities.'));
