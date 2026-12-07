import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const root=resolve(new URL('..',import.meta.url).pathname);

test('repository intake detects Node/React/GitHub Actions without touching runtime',()=>{
  const d=mkdtempSync(join(tmpdir(),'ucf-intake-'));
  mkdirSync(join(d,'src'),{recursive:true}); mkdirSync(join(d,'tests'),{recursive:true}); mkdirSync(join(d,'.github','workflows'),{recursive:true});
  writeFileSync(join(d,'package.json'),JSON.stringify({scripts:{test:'node --test',build:'vite build'},dependencies:{react:'1.0.0'},devDependencies:{vite:'1.0.0'}}));
  writeFileSync(join(d,'package-lock.json'),'{}'); writeFileSync(join(d,'src','index.js'),'export default 1'); writeFileSync(join(d,'tests','a.test.js'),''); writeFileSync(join(d,'.github','workflows','ci.yml'),'name: ci');
  execFileSync(process.execPath,[join(root,'intake','repository-intake.mjs'),d],{stdio:'pipe'});
  const p=JSON.parse(readFileSync(join(d,'.666-codeforge','project-profile.generated.json'),'utf8'));
  assert.ok(p.detected.languages.includes('JavaScript'));
  assert.ok(p.detected.frameworks.includes('React'));
  assert.ok(p.detected.ci.includes('GitHub Actions'));
  assert.ok(p.productionRoots.includes('src'));
  assert.ok(p.testRoots.includes('tests'));
  assert.equal(p.reviewRequired.productionRoots,true);
  assert.equal(existsSync(join(d,'src','index.js')),true);
});
