import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { manifest } from './files.mjs';

const root = process.cwd();
const dist = resolve(root, 'dist');
if (!dist.startsWith(root + sep) || dist === root) throw new Error('Unsafe output directory');
await rm(dist, { recursive: true, force: true });
await cp(resolve(root, 'site'), dist, { recursive: true });
const files = await manifest(dist);
const config = JSON.parse(await readFile('wix.config.json', 'utf8'));
await mkdir('artifacts', { recursive: true });
await writeFile('artifacts/release-manifest.json', JSON.stringify({
  siteId: config.siteId, commit: process.env.GITHUB_SHA || 'local', files
}, null, 2) + '\n');
console.log(`Prepared ${files.length} files (${files.reduce((n,f) => n + f.bytes,0)} bytes). No files published.`);
