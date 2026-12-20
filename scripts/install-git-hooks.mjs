// Points git at the hooks kept in this repo. Runs on `pnpm install`, so no hook package is needed.
// Hosts such as Vercel install without a git checkout; there is nothing to set up there.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

if (existsSync('.git')) {
  execFileSync('git', ['config', 'core.hooksPath', '.githooks']);
}
