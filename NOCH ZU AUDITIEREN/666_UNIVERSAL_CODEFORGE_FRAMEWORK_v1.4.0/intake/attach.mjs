#!/usr/bin/env node
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const here=dirname(fileURLToPath(import.meta.url));
const frameworkRoot=resolve(here,'..');
const target=resolve(process.argv[2]||process.cwd());
const cf=join(target,'.666-codeforge');
const workflowDir=join(target,'.github','workflows');
if (!existsSync(target)) { console.error('CODEFORGE_ATTACH=FAIL target missing'); process.exit(2); }
mkdirSync(cf,{recursive:true}); mkdirSync(workflowDir,{recursive:true});
for (const f of ['force-daemon.mjs','universal-codeforge.config.json']) cpSync(join(frameworkRoot,'framework',f),join(cf,f),{force:true});
cpSync(join(frameworkRoot,'intake','repository-intake.mjs'),join(cf,'repository-intake.mjs'),{force:true});
cpSync(join(frameworkRoot,'templates','.github','workflows','666-codeforge-force.yml'),join(workflowDir,'666-codeforge-force.yml'),{force:true});
execFileSync(process.execPath,[join(cf,'repository-intake.mjs'),target,join(cf,'project-profile.json')],{cwd:target,stdio:'inherit'});
const manifest={schema:'666-universal-codeforge-attachment-v1',attached:true,frameworkVersion:'1.2.0',profile:'.666-codeforge/project-profile.json',forceDaemon:'.666-codeforge/force-daemon.mjs',workflow:'.github/workflows/666-codeforge-force.yml'};
writeFileSync(join(cf,'attachment.json'),JSON.stringify(manifest,null,2)+'\n');
console.log('CODEFORGE_ATTACH=PASS');
console.log('CODEFORGE_ATTACH_MUTATION_SCOPE=DEVELOPMENT_FILES_ONLY');
console.log('CODEFORGE_ATTACH_RUNTIME_MUTATION=FALSE');
