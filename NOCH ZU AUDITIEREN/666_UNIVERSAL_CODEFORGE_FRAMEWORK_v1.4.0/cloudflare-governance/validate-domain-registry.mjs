#!/usr/bin/env node
import { readFileSync } from 'node:fs';
const path=process.argv[2]||'cloudflare-governance/domain-registry.example.json';
const r=JSON.parse(readFileSync(path,'utf8'));
const fail=[];
const parent='webradio.666soundsdesign-broadcaster.com';
if(r.canonicalParentDomain!==parent) fail.push('canonical parent domain mismatch');
const rules=r.rules||{};
for(const k of ['automaticDelete','automaticReassign','rootDomainMutation','existingHostnameMutationByDefault','wildcardHostnameCreation']) if(rules[k]!==false) fail.push(`${k} must be false`);
if(rules.radioInfrastructureHardlock!==true) fail.push('radio hardlock missing');
if(rules.registryCommitRequiresVerifiedReadback!==true) fail.push('readback-before-registry-commit missing');
const root=r.protectedHostnames?.[parent];
if(!root?.hardlock) fail.push('WebRadio root must be hardlocked');
if(root?.repository!=='xfraggelpower666x/WebRadio-666SOUNDsDESIGn') fail.push('WebRadio root repository mismatch');
const seenHosts=new Set(); const seenRepos=new Set();
for(const [id,p] of Object.entries(r.projects||{})){
  if(!p.repository) fail.push(`${id}: missing repository`);
  if(!p.hostname) fail.push(`${id}: missing hostname`);
  if(p.hostname?.includes('*')) fail.push(`${id}: wildcard hostname forbidden`);
  if(p.hostname===parent) fail.push(`${id}: root hostname forbidden`);
  if(p.hostname && !p.hostname.endsWith(`.${parent}`)) fail.push(`${id}: hostname outside canonical parent`);
  if(seenHosts.has(p.hostname)) fail.push(`${id}: hostname collision`); else seenHosts.add(p.hostname);
  if(seenRepos.has(p.repository)) fail.push(`${id}: repository already owns a primary hostname`); else seenRepos.add(p.repository);
}
if(fail.length){ for(const f of fail) console.error(`CODEFORGE_CF_REGISTRY_VIOLATION=${f}`); console.error(`CODEFORGE_CF_REGISTRY=FAIL ${fail.length}`); process.exit(1); }
console.log('CODEFORGE_CF_REGISTRY=PASS');
console.log(`CODEFORGE_CF_PARENT_DOMAIN=${parent}`);
console.log(`CODEFORGE_CF_PROJECTS=${Object.keys(r.projects||{}).length}`);
