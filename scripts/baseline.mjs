import { readFile } from 'node:fs/promises';
import { manifest } from './files.mjs';

const baseline = JSON.parse(await readFile('docs/live-baseline.json', 'utf8'));
const current = await manifest('site');
if (JSON.stringify(current) !== JSON.stringify([...baseline.files].sort((a,b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0))) {
  const expected = new Map(baseline.files.map(f => [f.path, f.sha256]));
  const changed = current.filter(f => expected.get(f.path) !== f.sha256).map(f => f.path);
  const deleted = baseline.files.filter(f => !current.some(c => c.path === f.path)).map(f => f.path);
  throw new Error(`Snapshot differs from original live export: ${[...changed,...deleted].join(', ')}`);
}
console.log(`All ${current.length} site files exactly match the published 2026-12-03 baseline.`);
