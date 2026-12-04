import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { checkDeploymentGate } from './deployment-gate.mjs';
import { manifest } from './files.mjs';

await checkDeploymentGate();
const key = process.env.WIX_API_KEY;
if(!key) throw new Error('Set WIX_API_KEY in the protected production environment.');
const config = JSON.parse(await readFile('wix.config.json','utf8'));
if(config.siteId !== '2df3a31b-63cf-4b73-a2b5-175281e909e2' || config.appId !== '3be39ef7-db9c-45c8-98fd-d7312810f86b') throw new Error('Unexpected deployment target');
const release = JSON.parse(await readFile('artifacts/release-manifest.json','utf8'));
if(release.commit !== process.env.RELEASE_SHA || release.siteId !== config.siteId) throw new Error('Build manifest does not match the approved release');
if(JSON.stringify(await manifest('dist')) !== JSON.stringify(release.files)) throw new Error('Build files changed after validation');
const run = args => {
  const result = spawnSync('npx',['--yes','@wix/cli@1.1.258',...args],{encoding:'utf8',env:{...process.env,CI:'true'},timeout:600000,maxBuffer:4*1024*1024});
  const output = `${result.stdout || ''}${result.stderr || ''}`.split(key).join('[REDACTED]');
  if(output) console.log(output);
  if(result.status !== 0) throw new Error(`Wix ${args[0]} failed; no success is claimed. Check the workflow log.`);
};
run(['login','--api-key',key]);
run(['release','--comment',`Approved GitHub commit ${process.env.RELEASE_SHA}`]);
console.log(`Released ${process.env.RELEASE_SHA} to https://ibis-styles-larnaca-avocadots-1309.wix-site-host.com/`);
