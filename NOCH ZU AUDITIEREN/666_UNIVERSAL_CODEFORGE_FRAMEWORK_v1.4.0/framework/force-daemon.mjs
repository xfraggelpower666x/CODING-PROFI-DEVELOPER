#!/usr/bin/env node
import { appendFileSync, existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const frameworkDir = existsSync(join(root, '.666-codeforge')) ? '.666-codeforge' : 'framework';
const corePath = join(root, frameworkDir, 'universal-codeforge.config.json');
const profilePath = join(root, frameworkDir, 'project-profile.json');

const violations = [];
const findings = [];
const recommendations = [];
const unique = (a) => [...new Set(a.filter(Boolean))];

function fail(msg) {
  console.error(`UNIVERSAL_CODEFORGE_FORCE=FAIL ${msg}`);
  process.exitCode = 1;
}
function git(args, fallback='') {
  try { return execFileSync('git', args, {cwd: root, encoding:'utf8', stdio:['ignore','pipe','ignore']}).trim(); }
  catch { return fallback; }
}
function loadJson(path, label) {
  if (!existsSync(path)) { violations.push(`missing ${label}: ${path}`); return {}; }
  try { return JSON.parse(readFileSync(path,'utf8')); }
  catch (e) { violations.push(`invalid JSON in ${label}: ${e.message}`); return {}; }
}
function startsWithPath(file, prefix) {
  const f = normalize(file).replaceAll('\\','/');
  const p = normalize(prefix).replaceAll('\\','/').replace(/\/$/,'');
  return f === p || f.startsWith(`${p}/`);
}

const core = loadJson(corePath, 'core config');
const profile = loadJson(profilePath, 'project profile');

if (core.runtimeIntegration !== false) violations.push('runtimeIntegration must be false');
if (core.autonomousSourceMutationAuthority !== false) violations.push('autonomousSourceMutationAuthority must be false');
if (core.deploymentMutationAuthority !== false) violations.push('deploymentMutationAuthority must be false');
if (core.secretAuthority !== false) violations.push('secretAuthority must be false');
if (core.nativeIdentityOverride !== false) violations.push('nativeIdentityOverride must be false');

for (const field of ['projectId','projectName','repository','defaultBranch']) {
  if (!profile[field]) violations.push(`project profile missing ${field}`);
}

const tracked = git(['ls-files']).split('\n').filter(Boolean);
const textExt = new Set(['.js','.mjs','.cjs','.ts','.tsx','.jsx','.json','.html','.css','.scss','.md','.yml','.yaml','.toml','.py','.php','.rb','.rs','.go','.java','.kt','.sh','.ps1','.xml']);

for (const requiredFile of profile.requiredFiles ?? []) {
  if (!existsSync(join(root, requiredFile))) violations.push(`required project file missing: ${requiredFile}`);
}

for (const runtimeRoot of profile.frameworkRuntimeForbiddenRoots ?? profile.productionRoots ?? []) {
  for (const file of tracked) {
    if (!startsWithPath(file, runtimeRoot)) continue;
    const full = join(root,file);
    if (!existsSync(full) || !statSync(full).isFile() || !textExt.has(extname(file).toLowerCase())) continue;
    let content=''; try { content=readFileSync(full,'utf8'); } catch { continue; }
    for (const pattern of profile.forbiddenRuntimeReferencePatterns ?? ['.666-codeforge/','force-daemon.mjs']) {
      if (content.includes(pattern)) violations.push(`${file} references development-only CodeForge token/path: ${pattern}`);
    }
  }
}

const branch = git(['branch','--show-current'], process.env.GITHUB_REF_NAME ?? 'UNKNOWN');
const commit = git(['rev-parse','HEAD'], process.env.GITHUB_SHA ?? 'UNKNOWN');
const baseRef = process.env.GITHUB_BASE_REF || '';
const baseCandidate = baseRef && git(['rev-parse','--verify',`origin/${baseRef}`]);
const parentCandidate = git(['rev-parse','--verify','HEAD^']);
const diffRange = baseCandidate ? `origin/${baseRef}...HEAD` : parentCandidate ? 'HEAD^...HEAD' : '';
const changed = diffRange ? git(['diff','--name-only',diffRange]).split('\n').filter(Boolean) : [];

const touchedDomains=[];
for (const [domain,prefixes] of Object.entries(profile.domains ?? {})) {
  if (changed.some(file => (prefixes ?? []).some(prefix => startsWithPath(file,prefix)))) touchedDomains.push(domain);
}

const productionChanges = changed.filter(file => (profile.productionRoots ?? []).some(p => startsWithPath(file,p)));
const testChanges = changed.filter(file => (profile.testRoots ?? []).some(p => startsWithPath(file,p)));
const deploymentChanges = changed.filter(file => (profile.deploymentRoots ?? []).some(p => startsWithPath(file,p)));
const protectedChanges = changed.filter(file => (profile.protectedRoots ?? []).some(p => startsWithPath(file,p)));

if (productionChanges.length) {
  findings.push(`production scope touched: ${productionChanges.length} file(s)`);
  if (!testChanges.length) recommendations.push('Production scope changed without a test-scope delta. Confirm existing regression coverage or add targeted tests.');
}
if (deploymentChanges.length) {
  findings.push(`deployment topology touched: ${deploymentChanges.length} file(s)`);
  recommendations.push('Deployment files changed. Verify branch routing, permissions, bindings/secrets, target environment and post-deploy readback before promotion.');
}
if (protectedChanges.length) {
  findings.push(`protected scope touched: ${protectedChanges.length} file(s)`);
  recommendations.push('Protected paths changed. Require explicit human review and project-native validation before promotion.');
}

for (const mirror of profile.mirrors ?? []) {
  const left = mirror.left; const right = mirror.right;
  if (!left || !right) continue;
  const leftTouched = changed.some(f => startsWithPath(f,left));
  const rightTouched = changed.some(f => startsWithPath(f,right));
  if (leftTouched !== rightTouched) recommendations.push(`Configured mirror may be asymmetric: ${left} <-> ${right}`);
}

if (existsSync(join(root,'package.json')) && (profile.requiredPackageScripts ?? []).length) {
  const pkg = loadJson(join(root,'package.json'),'package.json');
  for (const script of profile.requiredPackageScripts) if (!pkg.scripts?.[script]) violations.push(`package.json missing required script: ${script}`);
}

const finalFindings=unique(findings), finalRecommendations=unique(recommendations);
console.log(`UNIVERSAL_CODEFORGE_SYSTEM=${core.systemId ?? '666-UNIVERSAL-CODEFORGE-001'}`);
console.log(`UNIVERSAL_CODEFORGE_PROJECT=${profile.projectId ?? 'UNRESOLVED'}`);
console.log(`UNIVERSAL_CODEFORGE_REPOSITORY=${profile.repository ?? 'UNRESOLVED'}`);
console.log('UNIVERSAL_CODEFORGE_MODE=TARGET_NATIVE_PARALLEL_DEVELOPMENT_ASSISTANT');
console.log('UNIVERSAL_CODEFORGE_RUNTIME_INFILTRATION=FORBIDDEN');
console.log('UNIVERSAL_CODEFORGE_AUTONOMOUS_MUTATION_AUTHORITY=NONE');
console.log(`UNIVERSAL_CODEFORGE_BRANCH=${branch || 'DETACHED'}`);
console.log(`UNIVERSAL_CODEFORGE_COMMIT=${commit}`);
console.log(`UNIVERSAL_CODEFORGE_DIFF_RANGE=${diffRange || 'UNAVAILABLE'}`);
console.log(`UNIVERSAL_CODEFORGE_CHANGED_FILES=${changed.length}`);
console.log(`UNIVERSAL_CODEFORGE_DOMAINS=${touchedDomains.join(',') || 'NONE'}`);
for (const x of finalFindings) console.log(`UNIVERSAL_CODEFORGE_FINDING=${x}`);
for (const x of finalRecommendations) console.log(`UNIVERSAL_CODEFORGE_RECOMMENDATION=${x}`);

if (process.env.GITHUB_STEP_SUMMARY) {
  const summary=[
    '# 666 UNIVERSAL CODEFORGE — Repository Audit','',
    `- Project: **${profile.projectName ?? profile.projectId ?? 'unresolved'}**`,
    `- Repository: \`${profile.repository ?? 'unresolved'}\``,
    `- Commit: \`${commit}\``,
    `- Branch: \`${branch || 'DETACHED'}\``,
    `- Changed files: **${changed.length}**`,
    `- Touched domains: **${touchedDomains.join(', ') || 'none'}**`,'',
    '## Findings', ...(finalFindings.length ? finalFindings.map(x=>`- ${x}`) : ['- No configured risk findings.']), '',
    '## Recommendations', ...(finalRecommendations.length ? finalRecommendations.map(x=>`- ${x}`) : ['- No additional recommendations.']), '',
    '## Isolation', violations.length ? `- FAIL: ${violations.length} violation(s)` : '- PASS: Framework remains development-only and target-native.',''
  ].join('\n');
  appendFileSync(process.env.GITHUB_STEP_SUMMARY,summary,'utf8');
}

if (violations.length) {
  for (const v of unique(violations)) console.error(`UNIVERSAL_CODEFORGE_VIOLATION=${v}`);
  fail(`${unique(violations).length} contract violation(s)`);
} else {
  console.log('UNIVERSAL_CODEFORGE_NATIVE_IDENTITY=PASS');
  console.log('UNIVERSAL_CODEFORGE_ISOLATION=PASS');
  console.log('UNIVERSAL_CODEFORGE_FORCE=PASS');
}
