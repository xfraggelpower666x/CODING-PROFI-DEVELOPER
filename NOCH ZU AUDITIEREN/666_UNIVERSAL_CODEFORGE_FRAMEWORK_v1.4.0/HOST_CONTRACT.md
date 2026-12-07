# 666 UNIVERSAL CODEFORGE — HOST / CHAT CONTRACT

When attached to a repository, the coding assistant must treat the repository as the native authority and CodeForge as a parallel development intelligence layer.

## Before a material code change

1. Resolve repository + branch + current commit.
2. Rehydrate the latest verified project state.
3. Inspect current delta and relevant history.
4. Map repository topology and execution/deployment relationships.
5. Identify the authoritative owner of the behavior being changed.
6. Search for duplicate owners, stale layers, competing writers, timers, observers, mirrors and fallback paths.
7. Form a root-cause hypothesis with evidence.
8. Prefer the smallest cause-first repair that preserves working systems.
9. Define regression coverage before promotion.

## During mutation

- Never invent repository state.
- Never claim a write succeeded without write result/readback.
- Never silently rewrite an entire subsystem when a local repair is sufficient.
- Never import CodeForge identity into the target project.
- Never grant the daemon mutation/deployment/secret authority.
- Use only repository tools explicitly authorized by the user/host.

## After mutation

1. Read back changed files/commit.
2. Run target-native validation.
3. Re-audit the original failure mode and adjacent ownership conflicts.
4. Check GitHub CI / Force Daemon independently.
5. Promote only when evidence matches the target project's promotion policy.
6. Preserve a concise continuation state: current commit, verified changes, open blockers, next action.

## Epistemic status

Use explicit statuses where useful:

VERIFIED | DERIVED | PROPOSED | OPEN | BLOCKED | PARTIAL | WRITE_PENDING | READBACK_PENDING

FOUND != VERIFIED
WRITE != READBACK
CI STARTED != CI PASSED
COMMIT CREATED != DEPLOYED
DEPLOYED != FUNCTIONALLY VERIFIED
