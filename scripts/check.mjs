import { readFile } from 'node:fs/promises';
import { dirname, posix } from 'node:path';
import { spawnSync } from 'node:child_process';
import { listFiles } from './files.mjs';

const files = await listFiles('site');
const known = new Set(files);
const main = await readFile('site/index.html','utf8');
const mediaMatch = main.match(/const WIX_MEDIA=(\{[^;]+\});/);
const mappedMedia = mediaMatch ? JSON.parse(mediaMatch[1]) : {};
const errors = [];
let scripts = 0;
const checkJS = (code,label,module = false) => {
  const result = spawnSync(process.execPath,['--check',...(module ? ['--input-type=module'] : [])], {input:code,encoding:'utf8'});
  scripts++;
  if(result.status !== 0) errors.push(`${label}: ${result.stderr}`);
};
const local = (url,from) => {
  if(!url || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\$\{)/i.test(url)) return;
  let cleaned = url.split(/[?#]/)[0];
  if(!cleaned) return;
  cleaned = decodeURIComponent(cleaned);
  const target = cleaned.startsWith('/') ? cleaned.slice(1) : posix.normalize(posix.join(dirname(from).replaceAll('\\','/'),cleaned));
  // Wix Media references are rewritten by the existing runtime map. Page navigation is hash-based.
  if(mappedMedia[cleaned] || mappedMedia[target] || known.has(target) || known.has(target+'/index.html')) return;
  errors.push(`${from}: missing local resource ${url}`);
};
for (const file of files) {
  if (/(^|\/)\.env(?:\.|$)|\.pem$|\.key$|(?:^|\/)(?:node_modules|\.git)\//i.test(file)) errors.push(`Forbidden public file: ${file}`);
  if(!/\.(?:html|css|js|svg)$/.test(file)) continue;
  const code = await readFile('site/'+file,'utf8');
  if (/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:ghp_|github_pat_)[a-zA-Z0-9_]{20,}|\bAKIA[0-9A-Z]{16}\b/.test(code)) errors.push(`Potential credential in ${file}`);
  if(file.endsWith('.js')) {
    checkJS(code,file,/^\s*(?:import|export)\s/m.test(code));
    for(const match of code.matchAll(/(?:from\s*|import\s*)['"](\.[^'"]+)['"]/g)) local(match[1],file);
  }
  if(file.endsWith('.html')) {
    for(const match of code.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      const attrs = match[1];
      if(/\bsrc\s*=/i.test(attrs) || /type\s*=\s*['"]application\/(?:ld\+)?json/i.test(attrs)) continue;
      if(match[2].trim()) checkJS(match[2],`${file} inline`,/type\s*=\s*['"]module/i.test(attrs));
    }
    for(const match of code.matchAll(/<(?:script|link|iframe)\b[^>]*?\b(?:src|href)\s*=\s*['"]([^'"]+)['"]/gi)) local(match[1],file);
  }
}
const config = JSON.parse(await readFile('wix.config.json','utf8'));
if(config.siteId!=='2df3a31b-63cf-4b73-a2b5-175281e909e2' || config.appId!=='3be39ef7-db9c-45c8-98fd-d7312810f86b' || config.site.outputDirectory!=='./dist') errors.push('Unexpected Wix deployment target');
if(!known.has('index.html') || files.length > 2000) errors.push('Invalid static file inventory');
const bytes = (await Promise.all(files.map(f=>readFile('site/'+f)))).reduce((n,b)=>n+b.length,0);
if(bytes>20*1024*1024) errors.push('Static site exceeds Wix 20 MiB limit');
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
else console.log(`Checked ${files.length} files, ${scripts} JavaScript blocks, local scripts/styles/imports, credential patterns and Wix target.`);
