/** Vendor-patched floors verified 2026-12-17; npm audit covers later advisories. */
export function dependencyPolicyFindings(lock) {
  const findings = [];
  const nextVersion = lock.packages?.['node_modules/next']?.version;
  const envVersion = lock.packages?.['node_modules/@next/env']?.version;
  const parse = version => /^\d+\.\d+\.\d+$/.test(version || '') ? version.split('.').map(Number) : null;
  const atLeast = (version, floor) => version.some((part, index) => part > floor[index] && version.slice(0, index).every((value, i) => value === floor[i])) || version.every((value, index) => value === floor[index]);
  const nextParts = parse(nextVersion);
  if (!nextParts || !((nextParts[0] === 15 && atLeast(nextParts, [15, 5, 31])) || (nextParts[0] === 16 && atLeast(nextParts, [16, 5, 2])))) {
    findings.push(`next@${nextVersion || 'missing'} is outside the approved patched lines (15.5.31+ or16.5.2+).`);
  }
  if (envVersion !== nextVersion) findings.push('@next/env must match the patched Next.js version.');
  for (const [location, pkg] of Object.entries(lock.packages || {})) {
    if (!location.endsWith('/semver')) continue;
    const parts = parse(pkg.version);
    if (!parts || !((parts[0] === 6 && atLeast(parts, [6, 3, 2])) || (parts[0] === 7 && atLeast(parts, [7, 8, 6])))) {
      findings.push(`${location}@${pkg.version} must use patched semver6.3.2+ or7.8.6+.`);
    }
  }
  return findings;
}

export function auditPolicyFindings(report) {
  if (report.error || !report.metadata?.vulnerabilities) return ['The registry audit did not return a valid vulnerability report.'];
  const counts = report.metadata.vulnerabilities;
  const total = Number(counts.total);
  if (!Number.isFinite(total)) return ['The audit vulnerability count is invalid.'];
  return total > 0 ? [`Registry audit reports ${total} vulnerable dependencies; every severity must be resolved before push/build.`] : [];
}
