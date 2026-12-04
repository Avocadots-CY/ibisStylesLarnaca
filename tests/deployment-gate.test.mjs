import test from 'node:test';
import assert from 'node:assert/strict';
import { assertDeploymentGate } from '../scripts/deployment-gate.mjs';

const sha = 'a'.repeat(40);
const valid = () => ({event:'workflow_dispatch',ref:'refs/heads/main',sha,requestedSha:sha,confirmation:`PUBLISH ${sha}`,
  branch:{protected:true,commit:{sha}},environment:{name:'production',protection_rules:[{type:'required_reviewers',reviewers:[{type:'User',reviewer:{login:'owner'}}]}],deployment_branch_policy:{protected_branches:true}}});
test('allows an explicitly requested commit with verified approval protections',()=>assert.doesNotThrow(()=>assertDeploymentGate(valid())));
for(const [name,change] of [
  ['push trigger',v=>v.event='push'],
  ['development branch',v=>v.ref='refs/heads/development'],
  ['unprotected main',v=>v.branch.protected=false],
  ['missing confirmation',v=>v.confirmation=''],
  ['stale commit',v=>v.branch.commit.sha='b'.repeat(40)],
  ['different requested commit',v=>v.requestedSha='c'.repeat(40)],
  ['missing environment',v=>v.environment=undefined],
  ['missing reviewers',v=>v.environment.protection_rules=[]],
  ['empty reviewers',v=>v.environment.protection_rules[0].reviewers=[]],
  ['unrestricted deployment branches',v=>v.environment.deployment_branch_policy=null]
]) test(`rejects ${name}`,()=>{const v=valid();change(v);assert.throws(()=>assertDeploymentGate(v));});
