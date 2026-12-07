#!/usr/bin/env node
import { readFileSync } from 'node:fs';
const path=process.argv[2]||'router/domain-router-registry.example.json';
const r=JSON.parse(readFileSync(path,'utf8'));
const fail=[];
if(r.canonicalDomain!=='webradio.666soundsdesign-broadcaster.com') fail.push('canonical domain mismatch');
if(r.routingMode!=='SHARED_DOMAIN_PATH') fail.push('routing mode must be SHARED_DOMAIN_PATH');
for(const [k,v] of Object.entries(r.rules||{})) {
  if(['repositoryShared','runtimeShared','deploymentShared','webRadioRepositoryIsNotAProjectContainer'].includes(k) && k!=='webRadioRepositoryIsNotAProjectContainer' && v!==false) fail.push(`${k} must be false`);
}
if(r.rules?.webRadioRepositoryIsNotAProjectContainer!==true) fail.push('WebRadio repo container prohibition missing');
const seen=new Set();
for(const [route,entry] of Object.entries(r.routes||{})){
  if(!route.startsWith('/')) fail.push(`invalid route ${route}`);
  const normalized=route==='/'?'/':`/${route.replace(/^\/+|\/+$/g,'')}/`;
  if(seen.has(normalized)) fail.push(`route collision ${normalized}`); else seen.add(normalized);
  if(!entry.repository) fail.push(`missing repository for ${route}`);
  if(route!=='/' && entry.deploymentTarget!=='INDEPENDENT_PROJECT_DEPLOYMENT') fail.push(`shared deployment forbidden for ${route}`);
}
if(fail.length){ for(const f of fail) console.error(`CODEFORGE_ROUTER_VIOLATION=${f}`); console.error(`CODEFORGE_ROUTER=FAIL ${fail.length}`); process.exit(1); }
console.log('CODEFORGE_ROUTER=PASS');
console.log(`CODEFORGE_ROUTER_DOMAIN=${r.canonicalDomain}`);
console.log(`CODEFORGE_ROUTER_ROUTES=${Object.keys(r.routes||{}).length}`);
