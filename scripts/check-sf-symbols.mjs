#!/usr/bin/env node
// Lists every SF Symbol referenced via <sf-symbol name="..."> in the repo and
// reports asset files missing from assets/icons/sf-symbols/.
// Usage: node scripts/check-sf-symbols.mjs   (exit code 1 if anything is missing)
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const ASSETS = join(ROOT, 'assets/icons/sf-symbols');
const SKIP = new Set(['.git', 'node_modules', '.claude', 'scripts', 'sf-symbol.js']);
const EXTS = new Set(['.html', '.htm', '.js', '.jsx', '.ts', '.tsx', '.vue', '.svelte']);
const HAS_FILL = new Set(['house', 'person', 'person.2', 'message', 'bell', 'camera', 'photo',
  'gearshape', 'location', 'phone', 'checkmark.circle', 'square.and.arrow.up']);

const needed = new Map(); // symbol -> first file referencing it
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (SKIP.has(entry)) continue;
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) { walk(path); continue; }
    if (!EXTS.has(extname(entry))) continue;
    const text = readFileSync(path, 'utf8');
    for (const [tag] of text.matchAll(/<sf-symbol\b[^>]*>/g)) {
      const name = tag.match(/\bname="([^"]+)"/)?.[1];
      if (!name) continue;
      const rel = path.slice(ROOT.length);
      const add = (n) => { if (!needed.has(n)) needed.set(n, rel); };
      add(name);
      // Anything that can be selected needs its fill variant too.
      if (/\bselected\b|\bselectable\b/.test(tag) && HAS_FILL.has(name)) add(`${name}.fill`);
    }
  }
}
walk(ROOT);

const available = existsSync(ASSETS)
  ? readdirSync(ASSETS).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4)).sort()
  : [];
const missing = [...needed].filter(([n]) => !available.includes(n));

console.log(`Available (${available.length}): ${available.join(', ') || 'none'}`);
if (missing.length) {
  console.log(`\nMissing (${missing.length}):`);
  for (const [n, file] of missing) console.log(`  assets/icons/sf-symbols/${n}.svg   (used in ${file})`);
  process.exit(1);
}
console.log(needed.size ? '\nAll referenced symbols are present.' : '\nNo <sf-symbol> references found.');
