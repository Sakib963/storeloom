// Keeps the agent instruction files small, so every AI tool reads them cheaply (D-040).
// Root AGENTS.md: 80 lines max. App and package AGENTS.md: 40 lines max. The block that
// `next dev` manages inside a Next.js app's AGENTS.md does not count toward the limit.
// Also fails on em dashes in docs, which the project's writing rules ban.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const limits = [{ file: 'AGENTS.md', max: 80 }];
for (const parent of ['apps', 'packages']) {
  if (!existsSync(parent)) continue;
  for (const name of readdirSync(parent)) {
    const file = join(parent, name, 'AGENTS.md');
    if (existsSync(file)) limits.push({ file, max: 40 });
  }
}

const managedBlock = /<!-- BEGIN:nextjs-agent-[\s\S]*?<!-- END:nextjs-agent-[^>]*-->/g;
const problems = [];

for (const { file, max } of limits) {
  const text = readFileSync(file, 'utf8').replace(managedBlock, '');
  const lines = text.trimEnd().split('\n').length;
  if (lines > max) problems.push(`${file}: ${lines} lines (max ${max})`);
}

function markdownFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (name === 'node_modules' || name === '.git') return [];
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return markdownFiles(path);
    return path.endsWith('.md') ? [path] : [];
  });
}

for (const file of markdownFiles('.')) {
  if (readFileSync(file, 'utf8').includes('\u2014')) problems.push(`${file}: contains an em dash`);
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Agent docs OK (${limits.length} AGENTS.md files checked).`);
