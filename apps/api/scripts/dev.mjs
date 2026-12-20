// Rebuilds on every change and restarts the API when the build output changes.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const tsc = createRequire(import.meta.url).resolve('typescript/bin/tsc');
const start = (...args) => spawn(process.execPath, args, { stdio: 'inherit' });

const children = [
  start(tsc, '--project', 'tsconfig.build.json', '--watch', '--preserveWatchOutput'),
  start('--watch', '--env-file-if-exists=.env', 'dist/main.js'),
];

for (const child of children) {
  child.on('exit', (code) => {
    children.forEach((other) => other.kill());
    process.exitCode = code ?? 0;
  });
}
