#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, extname, join, relative, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const target = resolve(process.argv[2] || process.cwd());
const outPath = resolve(process.argv[3] || join(target, '.666-codeforge', 'project-profile.generated.json'));

function git(args, fallback='') {
  try { return execFileSync('git', args, {cwd:target, encoding:'utf8', stdio:['ignore','pipe','ignore']}).trim(); }
  catch { return fallback; }
}
function walk(dir, depth=0, maxDepth=5, acc=[]) {
  if (depth > maxDepth) return acc;
  let entries=[]; try { entries=readdirSync(dir,{withFileTypes:true}); } catch { return acc; }
  for (const e of entries) {
    if (['.git','node_modules','vendor','dist','build','.next','.cache','coverage','target','__pycache__','.venv','venv'].includes(e.name)) continue;
    const full=join(dir,e.name); const rel=relative(target,full).replaceAll('\\','/');
    acc.push(rel + (e.isDirectory()?'/':''));
    if (e.isDirectory()) walk(full,depth+1,maxDepth,acc);
  }
  return acc;
}
function readJson(path) { try { return JSON.parse(readFileSync(path,'utf8')); } catch { return null; } }
function uniq(xs){ return [...new Set(xs.filter(Boolean))]; }

if (!existsSync(target) || !statSync(target).isDirectory()) {
  console.error('CODEFORGE_INTAKE=FAIL target directory missing'); process.exit(2);
}

const files=walk(target);
const fileSet=new Set(files.map(x=>x.replace(/\/$/,'')));
const extensions={};
for (const f of files) if (!f.endsWith('/')) { const e=extname(f).toLowerCase() || '[none]'; extensions[e]=(extensions[e]||0)+1; }

const pkg=readJson(join(target,'package.json'));
const pyproject=existsSync(join(target,'pyproject.toml'));
const requirements=existsSync(join(target,'requirements.txt'));
const cargo=existsSync(join(target,'Cargo.toml'));
const goMod=existsSync(join(target,'go.mod'));
const composer=existsSync(join(target,'composer.json'));
const gemfile=existsSync(join(target,'Gemfile'));

const languages=[];
if ((extensions['.js']||0)+(extensions['.mjs']||0)+(extensions['.cjs']||0)>0) languages.push('JavaScript');
if ((extensions['.ts']||0)+(extensions['.tsx']||0)>0) languages.push('TypeScript');
if ((extensions['.py']||0)>0 || pyproject || requirements) languages.push('Python');
if ((extensions['.go']||0)>0 || goMod) languages.push('Go');
if ((extensions['.rs']||0)>0 || cargo) languages.push('Rust');
if ((extensions['.php']||0)>0 || composer) languages.push('PHP');
if ((extensions['.rb']||0)>0 || gemfile) languages.push('Ruby');
if ((extensions['.java']||0)>0) languages.push('Java');
if ((extensions['.cs']||0)>0) languages.push('C#');
if ((extensions['.html']||0)>0) languages.push('HTML');
if ((extensions['.css']||0)+(extensions['.scss']||0)>0) languages.push('CSS');

const frameworks=[];
const deps={...(pkg?.dependencies||{}),...(pkg?.devDependencies||{})};
for (const [name,label] of [['react','React'],['next','Next.js'],['vue','Vue'],['nuxt','Nuxt'],['svelte','Svelte'],['@angular/core','Angular'],['express','Express'],['fastify','Fastify'],['hono','Hono'],['wrangler','Cloudflare Workers']]) if (deps[name]) frameworks.push(label);
if (fileSet.has('wrangler.toml')||fileSet.has('wrangler.json')||fileSet.has('wrangler.jsonc')) frameworks.push('Cloudflare Workers');
if (fileSet.has('Dockerfile')||fileSet.has('docker-compose.yml')||fileSet.has('compose.yml')) frameworks.push('Docker');

const packageManagers=[];
if (fileSet.has('package-lock.json')) packageManagers.push('npm');
if (fileSet.has('pnpm-lock.yaml')) packageManagers.push('pnpm');
if (fileSet.has('yarn.lock')) packageManagers.push('yarn');
if (pyproject) packageManagers.push('python');
if (cargo) packageManagers.push('cargo');
if (goMod) packageManagers.push('go');
if (composer) packageManagers.push('composer');
if (gemfile) packageManagers.push('bundler');

const roots=(candidates)=>candidates.filter(p=>fileSet.has(p)||files.some(f=>f.startsWith(p+'/')));
const productionRoots=roots(['src','app','public','lib','server','client','api','functions','workers','packages','services','cmd','internal','web']);
const testRoots=roots(['test','tests','spec','__tests__','e2e','integration']);
const deploymentRoots=roots(['.github/workflows','infra','infrastructure','terraform','deploy','deployment','k8s','helm']);
for (const f of ['Dockerfile','docker-compose.yml','compose.yml','wrangler.toml','wrangler.json','wrangler.jsonc','vercel.json','netlify.toml','fly.toml']) if(fileSet.has(f)) deploymentRoots.push(f);

const ci=[];
if (files.some(f=>f.startsWith('.github/workflows/'))) ci.push('GitHub Actions');
if (fileSet.has('.gitlab-ci.yml')) ci.push('GitLab CI');
if (fileSet.has('Jenkinsfile')) ci.push('Jenkins');
if (files.some(f=>f.startsWith('.circleci/'))) ci.push('CircleCI');

const validationCommands=[];
if (pkg?.scripts?.test) validationCommands.push('npm test');
if (pkg?.scripts?.check) validationCommands.push('npm run check');
if (pkg?.scripts?.lint) validationCommands.push('npm run lint');
if (pkg?.scripts?.typecheck) validationCommands.push('npm run typecheck');
if (pkg?.scripts?.build) validationCommands.push('npm run build');
if (pyproject || requirements) validationCommands.push('python -m pytest');
if (goMod) validationCommands.push('go test ./...');
if (cargo) validationCommands.push('cargo test');

let repo=git(['config','--get','remote.origin.url'],'');
repo=repo.replace(/^git@github\.com:/,'https://github.com/').replace(/\.git$/,'');
const defaultBranch=git(['symbolic-ref','refs/remotes/origin/HEAD'],'').replace('refs/remotes/origin/','') || git(['branch','--show-current'],'main') || 'main';
const head=git(['rev-parse','HEAD'],'UNKNOWN');

const profile={
  schema:'666-universal-codeforge-project-profile-v2',
  generatedBy:'666 UNIVERSAL CODEFORGE Repository Intake v1.1.0',
  generatedMode:'AUTO_DISCOVERY_REVIEW_REQUIRED',
  projectId:`AUTO-${basename(target).replace(/[^A-Za-z0-9_-]/g,'_').toUpperCase()}`,
  projectName:basename(target),
  repository:repo || 'LOCAL_OR_UNRESOLVED',
  defaultBranch,
  productionBranches:[defaultBranch],
  currentHead:head,
  detected:{languages:uniq(languages),frameworks:uniq(frameworks),packageManagers:uniq(packageManagers),ci:uniq(ci)},
  productionRoots:uniq(productionRoots.length?productionRoots:['src','app','public'].filter(x=>fileSet.has(x))),
  testRoots:uniq(testRoots),
  deploymentRoots:uniq(deploymentRoots),
  protectedRoots:['.git','.666-codeforge'],
  frameworkRuntimeForbiddenRoots:uniq(productionRoots),
  forbiddenRuntimeReferencePatterns:['.666-codeforge/','force-daemon.mjs','repository-intake.mjs'],
  mirrors:[],
  domains:{},
  requiredFiles:[],
  requiredPackageScripts:[],
  validationCommands:uniq(validationCommands),
  reviewRequired:{productionBranches:true,productionRoots:true,deploymentRoots:true,protectedRoots:true,mirrors:true,validationCommands:true},
  intakeEvidence:{scannedEntries:files.length,extensionCounts:extensions}
};

import { mkdirSync } from 'node:fs';
mkdirSync(resolve(outPath,'..'),{recursive:true});
writeFileSync(outPath,JSON.stringify(profile,null,2)+'\n','utf8');
console.log(`CODEFORGE_INTAKE=PASS`);
console.log(`CODEFORGE_INTAKE_TARGET=${target}`);
console.log(`CODEFORGE_INTAKE_PROFILE=${outPath}`);
console.log(`CODEFORGE_INTAKE_LANGUAGES=${profile.detected.languages.join(',')||'UNKNOWN'}`);
console.log(`CODEFORGE_INTAKE_FRAMEWORKS=${profile.detected.frameworks.join(',')||'NONE'}`);
console.log(`CODEFORGE_INTAKE_CI=${profile.detected.ci.join(',')||'NONE'}`);
console.log(`CODEFORGE_INTAKE_HEAD=${head}`);
console.log('CODEFORGE_INTAKE_REVIEW_REQUIRED=TRUE');
