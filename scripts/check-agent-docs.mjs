// Keeps the agent instruction files small, so every AI tool reads them cheaply (D-040).
// Root AGENTS.md: 80 lines max. App and package AGENTS.md: 40 lines max. The block that
// `next dev` manages inside a Next.js app's AGENTS.md does not count toward the limit.
// Also fails on em dashes in any code, copy or docs file (D-046). Outside skills are exempt:
// they stay identical to the copies that passed the security gate.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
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

// Git lists the files, so ignored ones (builds, real .env files) are never opened.
const projectFiles = execFileSync(
  'git',
  ['ls-files', '-z', '--cached', '--others', '--exclude-standard'],
  {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  },
)
  .split('\0')
  .filter((file) => file && existsSync(file));
const outsideSkill = /^\.(agents|claude)\/skills\/(?!storeloom-)/;
// The character itself, its HTML entities and its JavaScript escape all show up as an em dash.
const emDash = /\u2014|&(mdash|#8212|#x2014);|\\u\{?2014/i;
const emDashExempt = new Set(['scripts/check-agent-docs.mjs']);

for (const file of projectFiles) {
  if (outsideSkill.test(file) || emDashExempt.has(file)) continue;
  const text = readFileSync(file, 'utf8');
  const isBinary = text.includes('\0');
  if (!isBinary && emDash.test(text)) problems.push(`${file}: contains an em dash`);
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Agent docs OK (${limits.length} AGENTS.md files checked).`);
