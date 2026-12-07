import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const cfg=JSON.parse(readFileSync('framework/universal-codeforge.config.json','utf8'));
const registry=JSON.parse(readFileSync('router/domain-router-registry.example.json','utf8'));
test('shared domain never means shared repo/runtime/deployment',()=>{
  assert.equal(cfg.sharedDomainRouting.canonicalDomain,'webradio.666soundsdesign-broadcaster.com');
  assert.equal(cfg.sharedDomainRouting.repositoryShared,false);
  assert.equal(cfg.sharedDomainRouting.runtimeShared,false);
  assert.equal(cfg.sharedDomainRouting.deploymentShared,false);
  assert.equal(cfg.sharedDomainRouting.directProjectCodeCopyIntoWebRadioForbidden,true);
});
test('router registry protects WebRadio root and requires independent child deployments',()=>{
  assert.equal(registry.routes['/'].protected,true);
  for(const [route,entry] of Object.entries(registry.routes)) if(route!=='/') assert.equal(entry.deploymentTarget,'INDEPENDENT_PROJECT_DEPLOYMENT');
});
test('continuity does not create mutation authority',()=>{
  assert.equal(cfg.repositoryContinuity.noAutomaticMutationFromContinuityState,true);
  assert.equal(cfg.repositoryContinuity.mustPreferNewestVerifiedState,true);
});
