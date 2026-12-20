import test from 'node:test';
import assert from 'node:assert/strict';
import { dependencyPolicyFindings, auditPolicyFindings } from '../scripts/security-policy.mjs';

const lock = (next = '15.5.31', semver = '7.8.6', env = next) => ({ packages: {
  'node_modules/next': { version: next },
  'node_modules/@next/env': { version: env },
  'node_modules/semver': { version: semver },
} });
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
  for (const severity of ['low', 'moderate', 'high', 'critical']) assert.ok(auditPolicyFindings({ metadata: { vulnerabilities: { total: 1, [severity]: 1 } } }).length);
  assert.ok(auditPolicyFindings({}).length);
  assert.ok(auditPolicyFindings({ error: { code: 'ENETUNREACH' } }).length);
  assert.deepEqual(auditPolicyFindings({ metadata: { vulnerabilities: { total: 0 } } }), []);
});
