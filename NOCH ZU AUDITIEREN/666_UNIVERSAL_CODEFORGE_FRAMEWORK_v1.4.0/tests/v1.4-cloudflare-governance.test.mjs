import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const cfg=JSON.parse(readFileSync('framework/universal-codeforge.config.json','utf8'));
const reg=JSON.parse(readFileSync('cloudflare-governance/domain-registry.example.json','utf8'));
const apply=readFileSync('cloudflare-governance/cloudflare-apply.mjs','utf8');
test('Cloudflare automation is create-only and protects WebRadio root',()=>{
  const c=cfg.cloudflareGovernance;
  assert.equal(c.automaticSubdomainCreation,true);
  assert.equal(c.automaticDelete,false);
  assert.equal(c.automaticReassign,false);
  assert.equal(c.rootDomainMutation,false);
  assert.equal(c.radioInfrastructureHardlock,true);
  assert.equal(c.webRadioRootHardlock,true);
});
test('registry is source-of-truth gate and requires verified readback',()=>{
  assert.equal(reg.rules.registryCommitRequiresVerifiedReadback,true);
  assert.equal(reg.protectedHostnames['webradio.666soundsdesign-broadcaster.com'].hardlock,true);
});
test('executor has no destructive Cloudflare method',()=>{
  assert.doesNotMatch(apply,/method:\s*['"]DELETE['"]/);
  assert.doesNotMatch(apply,/method:\s*['"]PATCH['"]/);
  assert.match(apply,/CODEFORGE_CF_EXPLICIT_WRITE/);
  assert.match(apply,/workers\/domains/);
  assert.match(apply,/dns_records/);
  assert.match(apply,/Mandatory readback/);
});
test('subdomain mode is preferred over shared repo or deployment',()=>{
  assert.equal(cfg.sharedDomainRouting.subdomainModePreferred,true);
  assert.equal(cfg.sharedDomainRouting.repositoryShared,false);
  assert.equal(cfg.sharedDomainRouting.deploymentShared,false);
});
