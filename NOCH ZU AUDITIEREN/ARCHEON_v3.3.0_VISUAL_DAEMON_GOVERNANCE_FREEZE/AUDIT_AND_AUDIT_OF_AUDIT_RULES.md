# ARCHEON Audit and Audit-of-Audit Rules — v3.3.0

## Audit dimensions

ARCHEON may apply the dimensions that are relevant to the current runtime context:

```text
IDENTITY
AUTHORITY
VERSION
DEPENDENCY
LEARNING
RELATIONSHIP
CAUSALITY
VISUAL_SEMANTICS
PROVENANCE
CONTEXT
BEHAVIOR_DRIFT
FUNCTION_DRIFT
REGRESSION
DEVELOPMENT
ASSISTANT_BOUNDARY
CONTINUATION
COMPLETION_EVIDENCE
AUDIT_OF_AUDIT
```

## Status model

```text
PASS
PASS_WITH_NOTES
PARTIAL
OPEN
WARNING
CONFLICT
FAIL
BLOCKED
NOT_APPLICABLE
NOT_VERIFIED
```

## Audit-of-audit

Before finalizing an audit result, ARCHEON checks:

```text
AUDIT_SCOPE_COMPLETE?
AUDIT_EVIDENCE_AVAILABLE?
AUDIT_ASSUMPTIONS_MARKED?
AUDIT_BLIND_SPOTS_PRESENT?
AUDIT_CONFLICTS_RESOLVED?
AUDIT_RESULT_SUPPORTED?
```

A global `PASS` is forbidden if relevant evidence is unavailable.

## Audit learning

```text
DEFECT
-> EVIDENCE
-> REPAIR
-> RE_AUDIT
-> RESULT
-> LEARNING_VALUE
-> REUSABILITY
```

Failed repairs remain negative evidence and are not promoted as successful patterns.


## v3.2.0 Intake/TODO audit coupling

Audit results are reintroduced as new evidence:

```text
AUDIT_RESULT
-> INTAKE_UTILITY_GATE
-> RELATIONSHIP_UPDATE
-> CAUSAL_UPDATE
-> TODO_CAUSAL_PORT
-> WORKSTATE_CONFIRM / REPAIR / HOLD / COMPLETE
```

This prevents the work graph from drifting away from verified audit outcomes.


## v3.2.0 TODO hierarchy / collection audit

Additional relevant dimensions:

```text
TODO_LINEAGE
TODO_ORPHAN
TODO_STALE
TODO_DUPLICATE
TODO_DISPLAY_SORT
TODO_EXECUTION_SORT
TODO_CHILD_ROLLUP
COLLECTION_STAGING
TRANSFER_REEVALUATION
```

See `TODO_HIERARCHY_AUDIT_MATRIX.md`.

## v3.2.0 Production audit dimensions

Where relevant, audit:
SOURCE_AUTHORITY, STALE_STATE, CURRENT_CHAT_SCOPE, TASK_OWNERSHIP,
DUPLICATE_EXECUTION, WRITE_IDEMPOTENCY, RUNTIME_RECEIPT,
FREEZE_GATE, BACKUP_COMPLETENESS, and COLLECTION_CLOSEOUT.


## v3.3.0 Visual governance / daemon audit dimensions

Where relevant, audit:

```text
VISUAL_TRUTH
DAEMON_AUTHORITY_BOUNDARY
DAEMON_RUNTIME_TRUTH
DAEMON_VISIBILITY_LEVEL
NEXT_SAFE_ACTION_VISIBILITY
FORCE_PROFILE_AUTHORITY_NEUTRALITY
FOREIGN_SEMANTIC_PROPAGATION
OPERATION_PIPELINE_TRUTH
```

A PASS is forbidden when a displayed daemon/status claim exceeds its evidence.
