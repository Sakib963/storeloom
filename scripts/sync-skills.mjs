// Skills live once in .agents/skills (read by most AI tools). Claude Code reads .claude/skills,
// so this copies them there. A symlink would be simpler, but git symlinks break on Windows
// checkouts without developer mode, so both copies are committed and CI keeps them equal.
// Usage: node scripts/sync-skills.mjs          copy .agents/skills -> .claude/skills
//        node scripts/sync-skills.mjs --check  fail if the two folders differ
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const source = '.agents/skills';
const target = '.claude/skills';
const checkOnly = process.argv.includes('--check');

function listFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? listFiles(path) : [path];
  });
}

function snapshot(dir) {
  return new Map(listFiles(dir).map((file) => [relative(dir, file), readFileSync(file, 'utf8')]));
}

if (checkOnly) {
  const a = snapshot(source);
  const b = snapshot(target);
  const differing = [...new Set([...a.keys(), ...b.keys()])].filter(
    (key) => a.get(key) !== b.get(key),
  );
  if (differing.length > 0) {
    console.error(`Skills out of sync. Run "pnpm skills:sync". Differs: ${differing.join(', ')}`);
    process.exit(1);
  }
  console.log(`Skills in sync (${a.size} files).`);
} else {
  rmSync(target, { recursive: true, force: true });
  cpSync(source, target, { recursive: true });
  console.log(`Copied ${listFiles(source).length} files from ${source} to ${target}.`);
}
