/** Vendor-patched floors rechecked 2026-12-20; npm audit covers later advisories. */
export function installedDependencyFindings(lock, readVersion, { guardedOnly = false } = {}) {
  const findings = [];
  for (const [location, pkg] of Object.entries(lock.packages || {})) {
    if (!location || pkg.link) continue;
    const guarded = ['node_modules/next', 'node_modules/@next/env'].includes(location) || location.endsWith('/semver');
    if (guardedOnly && !guarded) continue;
    let installed;
    try { installed = readVersion(location); }
    catch (error) {
      // npm legitimately omits unsupported optional native packages.
      if (error.code === 'ENOENT' && pkg.optional && !guarded) continue;
      findings.push(`Cannot verify installed ${location}; run npm ci before release.`);
      continue;
    }
    if (installed !== pkg.version) findings.push(`Installed ${location}@${installed} differs from locked ${pkg.version}; run npm ci first.`);
  }
  return findings;
}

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
  if (!report || report.error || report.auditReportVersion !== 2 || !report.metadata?.vulnerabilities ||
      !report.vulnerabilities || typeof report.vulnerabilities !== 'object' || Array.isArray(report.vulnerabilities)) {
    return ['The registry audit did not return a valid vulnerability report.'];
  }
  const counts = report.metadata.vulnerabilities;
  const total = counts.total;
  const severities = ['info', 'low', 'moderate', 'high', 'critical'];
  if (![total, ...severities.map(key => counts[key])].every(value => Number.isInteger(value) && value >= 0) ||
      severities.reduce((sum, key) => sum + counts[key], 0) !== total ||
      (total === 0 && Object.keys(report.vulnerabilities).length !== 0)) {
    return ['The audit vulnerability counts are invalid or inconsistent.'];
  }
  return total > 0 ? [`Registry audit reports ${total} vulnerable dependencies; every severity must be resolved before push/build.`] : [];
}
