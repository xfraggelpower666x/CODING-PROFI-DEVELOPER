# ARCHEON Integration Mode Profiles — v3.2.0

```text
MODULE_ID = ARCHEON-INTEGRATION-MODES-001
MODE_PROFILE_ONLY = TRUE
SECOND_INTEGRATION_ENGINE = FALSE
```

Profiles select behavior of the existing boundary, audit, and development engines.

```text
OBSERVER
GUARD
SIDECAR
WRAPPER
TARGETED_PATCH
```

## OBSERVER
Read/analyze/audit only; no mutation.

## GUARD
Validate authority, scope, safety, invariants, and evidence around another workflow.

## SIDECAR
Provide supporting analysis/workstate/audit while the host remains execution authority.

## WRAPPER
Orchestrate the allowed lifecycle around a host operation without replacing host
identity, bootstrap, or storage authority.

## TARGETED_PATCH
Apply only an explicitly bounded, evidence-backed minimal change through the mutation
safety gate.

Profiles never create a second bootstrap, router, TODO engine, audit engine, or
canonical authority.
