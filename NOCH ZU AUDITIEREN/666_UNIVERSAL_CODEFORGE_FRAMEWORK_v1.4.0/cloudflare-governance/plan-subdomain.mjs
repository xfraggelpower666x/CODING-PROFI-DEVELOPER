#!/usr/bin/env node
import { readFileSync } from 'node:fs';
const [repo,slugArg,registryPath='cloudflare-governance/domain-registry.example.json']=process.argv.slice(2);
if(!repo||!repo.includes('/')){ console.error('usage: node cloudflare-governance/plan-subdomain.mjs owner/repository [slug] [registry]'); process.exit(2); }
const r=JSON.parse(readFileSync(registryPath,'utf8'));
const parent=r.canonicalParentDomain;
const slug=(slugArg||repo.split('/')[1]).toLowerCase().replace(/[^a-z0-9-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,50);
if(!slug){ console.error('CODEFORGE_CF_PLAN=FAIL invalid slug'); process.exit(1); }
const hostname=`${slug}.${parent}`;
if(hostname.includes('*')||hostname===parent){ console.error('CODEFORGE_CF_PLAN=FAIL protected hostname'); process.exit(1); }
for(const [h,v] of Object.entries(r.protectedHostnames||{})) if(h===hostname) { console.error('CODEFORGE_CF_PLAN=FAIL protected collision'); process.exit(1); }
for(const [id,p] of Object.entries(r.projects||{})){
  if(p.hostname===hostname && p.repository!==repo){ console.error(`CODEFORGE_CF_PLAN=FAIL hostname owned by ${id}`); process.exit(1); }
  if(p.repository===repo && p.hostname!==hostname){ console.error(`CODEFORGE_CF_PLAN=FAIL repository already assigned ${p.hostname}`); process.exit(1); }
}
const plan={
 schema:'666-cloudflare-subdomain-plan-v1',
 mode:'PLAN_ONLY_UNTIL_LIVE_COLLISION_AUDIT',
 repository:repo,
 hostname,
 canonicalParentDomain:parent,
 preferredBinding:'WORKER_CUSTOM_DOMAIN',
 requiredPreflight:[
   'read-live-worker-domains','read-live-dns-records','confirm-hostname-not-in-use','confirm-web-radio-hardlock-untouched','confirm-target-worker-exists','confirm-least-privilege-token-scope'
 ],
 forbidden:['delete-existing-domain','reassign-existing-domain','mutate-root-domain','mutate-radio-worker-or-route','create-wildcard'],
 mutationSequence:['preflight-read','collision-audit','single-custom-domain-create','live-readback','registry-commit-after-pass'],
 status:'PLANNED'
};
console.log(JSON.stringify(plan,null,2));
