#!/usr/bin/env node
/*
 Safe executor for attaching an EXISTING Worker to one NEW exact Custom Domain.
 Requires an already-audited plan JSON plus explicit environment authorization.
 It intentionally has no delete/update/reassign code paths.
*/
import { readFileSync } from 'node:fs';
const [planPath]=process.argv.slice(2);
if(!planPath){ console.error('usage: node cloudflare-governance/cloudflare-apply.mjs plan.json'); process.exit(2); }
if(process.env.CODEFORGE_CF_EXPLICIT_WRITE!=='YES'){ console.error('CODEFORGE_CF_APPLY=BLOCKED explicit write authorization missing'); process.exit(3); }
const token=process.env.CLOUDFLARE_API_TOKEN;
const accountId=process.env.CLOUDFLARE_ACCOUNT_ID;
const zoneId=process.env.CLOUDFLARE_ZONE_ID;
const worker=process.env.CODEFORGE_CF_WORKER;
if(!token||!accountId||!zoneId||!worker){ console.error('CODEFORGE_CF_APPLY=BLOCKED required environment missing'); process.exit(3); }
const plan=JSON.parse(readFileSync(planPath,'utf8'));
const parent='webradio.666soundsdesign-broadcaster.com';
if(plan.canonicalParentDomain!==parent||!plan.hostname?.endsWith(`.${parent}`)||plan.hostname===parent||plan.hostname.includes('*')){ console.error('CODEFORGE_CF_APPLY=BLOCKED unsafe hostname'); process.exit(3); }
const headers={Authorization:`Bearer ${token}`,'Content-Type':'application/json'};
const api='https://api.cloudflare.com/client/v4';
async function cf(url,options={}){ const res=await fetch(url,{...options,headers:{...headers,...options.headers}}); const body=await res.json().catch(()=>({})); if(!res.ok||body.success===false) throw new Error(`${res.status} ${JSON.stringify(body.errors||body)}`); return body; }
// Read-only preflight: exact worker domains + zone DNS. No mutation before both pass.
const domains=await cf(`${api}/accounts/${accountId}/workers/domains`);
const existingDomain=(domains.result||[]).find(d=>String(d.hostname).toLowerCase()===plan.hostname.toLowerCase());
if(existingDomain){ console.error(`CODEFORGE_CF_APPLY=BLOCKED live worker-domain collision ${existingDomain.service}`); process.exit(4); }
const dns=await cf(`${api}/zones/${zoneId}/dns_records?name=${encodeURIComponent(plan.hostname)}`);
if((dns.result||[]).length){ console.error('CODEFORGE_CF_APPLY=BLOCKED live DNS collision'); process.exit(4); }
// Single allowed mutation: attach NEW custom domain to EXISTING worker.
await cf(`${api}/accounts/${accountId}/workers/domains`,{method:'PUT',body:JSON.stringify({hostname:plan.hostname,service:worker,zone_id:zoneId})});
// Mandatory readback.
const after=await cf(`${api}/accounts/${accountId}/workers/domains`);
const created=(after.result||[]).find(d=>String(d.hostname).toLowerCase()===plan.hostname.toLowerCase()&&d.service===worker);
if(!created){ console.error('CODEFORGE_CF_APPLY=FAIL readback did not confirm new domain'); process.exit(5); }
console.log('CODEFORGE_CF_APPLY=PASS');
console.log(`CODEFORGE_CF_HOSTNAME=${plan.hostname}`);
console.log(`CODEFORGE_CF_WORKER=${worker}`);
console.log('CODEFORGE_CF_REGISTRY_COMMIT=ALLOWED_AFTER_THIS_VERIFIED_READBACK');
