#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parseGitHubRepositoryUrl } from './github-url.mjs';

const repoArg=process.argv[2];
const profilePath=resolve(process.argv[3]||'project-profile.github.generated.json');
const out=resolve(process.argv[4]||'github-attach-plan.json');
if (!repoArg) { console.error('CODEFORGE_ATTACH_PLAN=FAIL missing repository URL'); process.exit(2); }
let repo; try { repo=parseGitHubRepositoryUrl(repoArg); } catch(e){ console.error(`CODEFORGE_ATTACH_PLAN=FAIL ${e.message}`); process.exit(2); }
let profile; try { profile=JSON.parse(readFileSync(profilePath,'utf8')); } catch { console.error('CODEFORGE_ATTACH_PLAN=FAIL profile unreadable'); process.exit(2); }
const base=profile.defaultBranch||'main';
const branch='666-codeforge/attach-framework';
const plan={
  schema:'666-universal-codeforge-github-attach-plan-v1',
  frameworkVersion:'1.3.0',
  repository:repo.fullName,
  repositoryUrl:repo.browserUrl,
  baseBranch:base,
  proposedBranch:branch,
  mode:'PLAN_ONLY_UNTIL_EXPLICIT_AUTHORIZATION',
  directDefaultBranchWrite:false,
  pullRequestPreferred:true,
  filesToCreateOrUpdate:[
    '.666-codeforge/force-daemon.mjs',
    '.666-codeforge/universal-codeforge.config.json',
    '.666-codeforge/repository-intake.mjs',
    '.666-codeforge/project-profile.json',
    '.666-codeforge/attachment.json',
    '.666-codeforge/current-state.json',
    '.666-codeforge/handoff.json',
    '.github/workflows/666-codeforge-force.yml'
  ],
  preWriteGates:['repository-identity-readback','base-branch-head-readback','target-path-conflict-check','project-profile-review','shared-domain-route-collision-check','independent-deployment-target-check','explicit-user-authorization'],
  writeSequence:['create-branch-from-current-base-head','write-development-files-only','readback-written-files','run-or-observe-ci','create-pull-request','verify-pr-diff','require-project-verification-before-promotion'],
  forbidden:['silent-write','direct-default-branch-write','runtime-source-import-of-codeforge','secret-read-or-write','deployment-without-project-authority'],
  profileReviewRequired:profile.reviewRequired||{}
};
mkdirSync(dirname(out),{recursive:true});
writeFileSync(out,JSON.stringify(plan,null,2)+'\n');
console.log('CODEFORGE_ATTACH_PLAN=PASS');
console.log(`CODEFORGE_ATTACH_PLAN_REPOSITORY=${repo.fullName}`);
console.log(`CODEFORGE_ATTACH_PLAN_BASE=${base}`);
console.log(`CODEFORGE_ATTACH_PLAN_BRANCH=${branch}`);
console.log('CODEFORGE_ATTACH_PLAN_MUTATION=FALSE');
