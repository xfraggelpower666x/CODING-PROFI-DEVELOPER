import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const core = JSON.parse(readFileSync('.666-codeforge/universal-codeforge.config.json','utf8'));
const daemon = readFileSync('.666-codeforge/force-daemon.mjs','utf8');

test('Universal CodeForge stays target-native and outside runtime', () => {
  assert.equal(core.runtimeIntegration,false);
  assert.equal(core.autonomousSourceMutationAuthority,false);
  assert.equal(core.deploymentMutationAuthority,false);
  assert.equal(core.secretAuthority,false);
  assert.equal(core.nativeIdentityOverride,false);
});

test('Universal CodeForge daemon is read-only', () => {
  assert.match(daemon,/AUTONOMOUS_MUTATION_AUTHORITY=NONE/);
  assert.doesNotMatch(daemon,/writeFileSync|rmSync|unlinkSync|renameSync/);
});

test('Host contract preserves cause-first development sequence', () => {
  const s=core.hostContract.developmentSequence;
  for (const required of ['rehydrate-current-state','inspect-current-delta','root-cause-analysis','controlled-authorized-repo-write','mutation-readback','post-change-re-audit','github-force-daemon','project-verification']) {
    assert.ok(s.includes(required),`missing ${required}`);
  }
});
