import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseGitHubRepositoryUrl } from '../intake/github-url.mjs';

const root=resolve(new URL('..',import.meta.url).pathname);

test('GitHub URL parser accepts HTTPS and SSH forms',()=>{
  assert.equal(parseGitHubRepositoryUrl('https://github.com/acme/demo').fullName,'acme/demo');
  assert.equal(parseGitHubRepositoryUrl('https://github.com/acme/demo.git').fullName,'acme/demo');
  assert.equal(parseGitHubRepositoryUrl('git@github.com:acme/demo.git').fullName,'acme/demo');
});

test('GitHub URL parser rejects foreign hosts',()=>{
  assert.throws(()=>parseGitHubRepositoryUrl('https://example.com/acme/demo'));
});

test('attach plan is plan-only and forbids direct default-branch writes',()=>{
  const d=mkdtempSync(join(tmpdir(),'ucf-gh-plan-'));
  const profile=join(d,'profile.json'); const out=join(d,'plan.json');
  writeFileSync(profile,JSON.stringify({defaultBranch:'main',reviewRequired:{productionRoots:true}}));
  execFileSync(process.execPath,[join(root,'intake','github-attach-plan.mjs'),'https://github.com/acme/demo',profile,out],{stdio:'pipe'});
  const plan=JSON.parse(readFileSync(out,'utf8'));
  assert.equal(plan.mode,'PLAN_ONLY_UNTIL_EXPLICIT_AUTHORIZATION');
  assert.equal(plan.directDefaultBranchWrite,false);
  assert.equal(plan.pullRequestPreferred,true);
  assert.ok(plan.preWriteGates.includes('explicit-user-authorization'));
  assert.ok(plan.writeSequence.includes('readback-written-files'));
});
