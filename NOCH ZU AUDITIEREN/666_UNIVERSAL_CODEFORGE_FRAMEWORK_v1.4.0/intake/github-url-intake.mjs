#!/usr/bin/env node
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { parseGitHubRepositoryUrl } from './github-url.mjs';

const here=dirname(fileURLToPath(import.meta.url));
const frameworkRoot=resolve(here,'..');
const repoArg=process.argv[2];
const outArg=process.argv[3] || join(process.cwd(),'project-profile.github.generated.json');
if (!repoArg) { console.error('CODEFORGE_GITHUB_INTAKE=FAIL missing repository URL'); process.exit(2); }
let parsed;
try { parsed=parseGitHubRepositoryUrl(repoArg); } catch (e) { console.error(`CODEFORGE_GITHUB_INTAKE=FAIL ${e.message}`); process.exit(2); }
const temp=mkdtempSync(join(tmpdir(),'666-codeforge-gh-'));
try {
  execFileSync('git',['clone','--depth','1','--no-tags',parsed.httpsUrl,temp],{stdio:'inherit'});
  const localProfile=join(temp,'.666-codeforge','project-profile.generated.json');
  execFileSync(process.execPath,[join(frameworkRoot,'intake','repository-intake.mjs'),temp,localProfile],{cwd:temp,stdio:'inherit'});
  const profile=JSON.parse(readFileSync(localProfile,'utf8'));
  profile.generatedBy='666 UNIVERSAL CODEFORGE GitHub URL Intake v1.2.0';
  profile.repository=parsed.browserUrl;
  profile.repositoryFullName=parsed.fullName;
  profile.intakeSource='github-url-readonly-clone';
  profile.attachPolicy={defaultMode:'PLAN_ONLY',writeRequiresExplicitAuthorization:true,branchBeforeWrite:true,pullRequestPreferred:true,directDefaultBranchWrite:false};
  mkdirSync(dirname(resolve(outArg)),{recursive:true});
  writeFileSync(resolve(outArg),JSON.stringify(profile,null,2)+'\n');
  console.log('CODEFORGE_GITHUB_INTAKE=PASS');
  console.log(`CODEFORGE_GITHUB_REPOSITORY=${parsed.fullName}`);
  console.log(`CODEFORGE_GITHUB_PROFILE=${resolve(outArg)}`);
  console.log('CODEFORGE_GITHUB_MUTATION=FALSE');
  console.log('CODEFORGE_GITHUB_WRITE_AUTHORITY=EXPLICIT_ONLY');
} finally { rmSync(temp,{recursive:true,force:true}); }
