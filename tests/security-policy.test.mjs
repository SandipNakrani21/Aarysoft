import test from 'node:test';
import assert from 'node:assert/strict';
import { dependencyPolicyFindings, auditPolicyFindings, installedDependencyFindings } from '../scripts/security-policy.mjs';

const lock = (next = '15.5.31', semver = '7.8.6', env = next) => ({ packages: {
  'node_modules/next': { version: next },
  'node_modules/@next/env': { version: env },
  'node_modules/semver': { version: semver },
} });
const cleanAudit = () => ({ auditReportVersion: 2, vulnerabilities: {}, metadata: { vulnerabilities: {
  info: 0, low: 0, moderate: 0, high: 0, critical: 0, total: 0,
} } });
test('vendor-known vulnerable Next releases fail even when registry audit reports zero', () => {
  for (const version of ['15.5.29', '15.5.30', '16.5.1', '15.5.31-canary.1']) assert.ok(dependencyPolicyFindings(lock(version)).length, version);
  for (const version of ['15.5.31', '15.5.32', '16.5.2']) assert.deepEqual(dependencyPolicyFindings(lock(version)), []);
});
test('vulnerable nested semver versions and mismatched environment packages fail', () => {
  for (const version of ['6.3.1', '7.8.5', '5.7.2']) assert.ok(dependencyPolicyFindings(lock('15.5.31', version)).length, version);
  assert.deepEqual(dependencyPolicyFindings(lock('15.5.31', '6.3.2')), []);
  assert.ok(dependencyPolicyFindings(lock('15.5.31', '7.8.6', '15.5.29')).length);
});
test('all severities and invalid or unavailable audit results fail closed', () => {
  for (const severity of ['info', 'low', 'moderate', 'high', 'critical']) {
    const report = cleanAudit();
    report.metadata.vulnerabilities[severity] = 1;
    report.metadata.vulnerabilities.total = 1;
    assert.ok(auditPolicyFindings(report).length);
  }
  assert.ok(auditPolicyFindings({}).length);
  assert.ok(auditPolicyFindings({ error: { code: 'ENETUNREACH' } }).length);
  assert.deepEqual(auditPolicyFindings(cleanAudit()), []);
});

test('malformed and inconsistent zero-count audit responses cannot pass', () => {
  for (const total of [null, '0', -1, 0.5]) {
    const report = cleanAudit();
    report.metadata.vulnerabilities.total = total;
    assert.ok(auditPolicyFindings(report).length);
  }
  const inconsistent = cleanAudit();
  inconsistent.metadata.vulnerabilities.high = 1;
  assert.ok(auditPolicyFindings(inconsistent).length);
  const hiddenFinding = cleanAudit();
  hiddenFinding.vulnerabilities.example = { severity: 'high' };
  assert.ok(auditPolicyFindings(hiddenFinding).length);
  assert.ok(auditPolicyFindings({ metadata: { vulnerabilities: { total: 0 } } }).length);
});

test('release verification catches installed drift outside Next and semver', () => {
  const lock = { packages: { '': {}, 'node_modules/example': { version: '2.0.0' } } };
  assert.equal(installedDependencyFindings(lock, () => '2.0.0').length, 0);
  assert.equal(installedDependencyFindings(lock, () => '2.0.1').length, 1);
  assert.equal(installedDependencyFindings(lock, () => { throw Object.assign(new Error('missing'), { code: 'ENOENT' }); }).length, 1);
});

test('optional platform omissions are allowed but present optional drift blocks release', () => {
  const lock = { packages: { 'node_modules/native-optional': { version: '1.0.0', optional: true } } };
  assert.equal(installedDependencyFindings(lock, () => { throw Object.assign(new Error('missing'), { code: 'ENOENT' }); }).length, 0);
  assert.equal(installedDependencyFindings(lock, () => '0.9.0').length, 1);
  assert.equal(installedDependencyFindings(lock, () => { throw Object.assign(new Error('denied'), { code: 'EACCES' }); }).length, 1);
});


test('reported Hono and flatted floors block old versions at every nesting level even with a clean registry audit', () => {
  assert.deepEqual(auditPolicyFindings(cleanAudit()), []);
  for (const name of ['hono', 'flatted']) {
    const old = name === 'hono' ? '4.13.27' : '3.5.0';
    const safe = name === 'hono' ? '4.13.28' : '3.6.1';
    for (const path of ['node_modules/' + name, 'node_modules/parent/node_modules/' + name]) {
      for (const version of [old, safe + '-beta.1']) {
        const fixture = lock(); fixture.packages[path] = { version };
        assert.ok(dependencyPolicyFindings(fixture).some(finding => finding.includes(name)), path + '@' + version);
      }
      const fixture = lock(); fixture.packages[path] = { version: safe };
      assert.deepEqual(dependencyPolicyFindings(fixture), []);
      assert.ok(installedDependencyFindings({ packages: { [path]: { version: safe } } }, () => old, { guardedOnly: true }).length, 'Offline startup must reject installed drift for ' + name);
    }
  }
});
