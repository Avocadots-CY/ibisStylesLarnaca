import { pathToFileURL } from 'node:url';

export function assertDeploymentGate({event,ref,sha,requestedSha,confirmation,branch,environment}) {
  if(event !== 'workflow_dispatch' || ref !== 'refs/heads/main') throw new Error('Production deployment must be manually requested from main.');
  if(!/^[a-f0-9]{40}$/.test(requestedSha || '') || requestedSha !== sha || branch?.commit?.sha !== sha) throw new Error('The requested commit must equal both this workflow commit and the current main commit.');
  if(confirmation !== `PUBLISH ${sha}`) throw new Error('Explicit confirmation does not match the reviewed commit.');
  if(!branch.protected) throw new Error('main must be protected before production deployment.');
  if(environment?.name !== 'production') throw new Error('Configure the production environment first.');
  if(!environment.protection_rules?.some(r => r.type === 'required_reviewers' && r.reviewers?.length)) throw new Error('Production requires a configured approval reviewer.');
  if(environment.deployment_branch_policy?.protected_branches !== true) throw new Error('Production environment must allow protected branches only.');
}

export async function checkDeploymentGate() {
  if(process.env.GITHUB_REPOSITORY !== 'Avocadots-CY/ibisStylesLarnaca') throw new Error('Unexpected repository');
  const headers = { Accept:'application/vnd.github+json', Authorization:`Bearer ${process.env.GH_TOKEN}`, 'X-GitHub-Api-Version':'2026-03-10' };
  const api = 'https://api.github.com/repos/Avocadots-CY/ibisStylesLarnaca';
  const get = async suffix => {
    const response = await fetch(api+suffix,{headers});
    if(!response.ok) throw new Error(`Cannot verify production protections (${response.status}); deployment stopped.`);
    return response.json();
  };
  const [branch,environment] = await Promise.all([get('/branches/main'),get('/environments/production')]);
  assertDeploymentGate({ event:process.env.GITHUB_EVENT_NAME,ref:process.env.GITHUB_REF,sha:process.env.GITHUB_SHA,
    requestedSha:process.env.RELEASE_SHA,confirmation:process.env.RELEASE_CONFIRMATION,branch,environment });
  console.log('Protected main and production approval reviewer verified for the requested commit.');
}

if(process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await checkDeploymentGate();
}
