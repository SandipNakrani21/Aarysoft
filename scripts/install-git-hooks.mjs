import { spawnSync } from 'node:child_process';
import { chmodSync } from 'node:fs';
import { resolve } from 'node:path';

const root = spawnSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' });
const checkout = root.status === 0 && resolve(root.stdout.trim()) === resolve(process.cwd());
if (!process.env.CI && checkout) {
  chmodSync('.githooks/pre-push', 0o755);
  const current = spawnSync('git', ['config', '--local', '--get', 'core.hooksPath'], { encoding: 'utf8' });
  const configured = current.stdout?.trim();
  if (configured && configured !== '.githooks') {
    throw new Error(`Existing hooks path ${configured} was preserved. Chain this repo's .githooks/pre-push security gate into it before pushing.`);
  }
  const result = spawnSync('git', ['config', '--local', 'core.hooksPath', '.githooks'], { stdio: 'inherit' });
  if (result.status !== 0) throw new Error('Could not install the security pre-push hook. Run npm run security:install-hooks in the checkout.');
  console.log('Installed security pre-push hook.');
} else {
  console.log('Git hook setup skipped for CI or a deployment archive without a Git checkout; build security gates remain active.');
}
