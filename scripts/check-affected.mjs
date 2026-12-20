// Lints, type checks and tests the packages that changed since main, plus their dependents (D-034).
// Files in the root shape every package, so a change to one of them checks everything.
import { execFileSync, spawn } from 'node:child_process';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();

const sharedFiles = [
  'eslint.base.mjs',
  'next.base.mjs',
  'package.json',
  'pnpm-lock.yaml',
  'pnpm-workspace.yaml',
  'tsconfig.base.json',
];
const base = git('merge-base', 'origin/main', 'HEAD');
const changed = [
  ...git('diff', '--name-only', base).split('\n'),
  ...git('ls-files', '--others', '--exclude-standard').split('\n'),
];
const checkAll = changed.some((file) => sharedFiles.includes(file));
const filter = checkAll ? '--filter "./apps/*" --filter "./packages/*"' : `--filter "...[${base}]"`;
console.log(checkAll ? 'Shared root files changed: checking every package.' : filter);

// One command string, because pnpm is a .cmd file on Windows and only a shell can start it.
// Every part is fixed text or a commit hash, so nothing here can inject a command.
const run = (task) =>
  new Promise((resolve) => {
    const child = spawn(`pnpm ${filter} --if-present run ${task}`, {
      shell: true,
      stdio: 'inherit',
    });
    child.on('close', (code) => resolve({ task, code }));
  });

const results = await Promise.all(['lint', 'typecheck', 'test'].map(run));
const failed = results.filter(({ code }) => code !== 0).map(({ task }) => task);
if (failed.length > 0) {
  console.error(`Failed: ${failed.join(', ')}`);
  process.exit(1);
}
