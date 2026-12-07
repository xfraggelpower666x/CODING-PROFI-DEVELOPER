# ARCHEON TODO Causal Port Rules — v3.2.0

```text
PORT_ID = ARCHEON-TODO-CAUSAL-PORT-001
PORT_TYPE = RELATIONAL_WORKSTATE_INTERFACE
DIRECTION = BIDIRECTIONAL
CAUSAL_GATE_REQUIRED = TRUE
WORKSTATE_ENGINE = RELATIONAL_WORKSTATE_ENGINE.md
```

## Purpose

The TODO causal port connects learned input, relationships, causal evaluation,
audit results, development results, completion evidence, and continuation state
to ARCHEON's relational work graph.

It is not a flat checklist interface.

## Canonical causal flow

```text
NEW_INPUT
-> INTAKE_UTILITY_GATE
-> RELATIONSHIP_ANALYSIS
-> CAUSAL_ANALYSIS
-> TODO_IMPACT_ANALYSIS
-> WORKSTATE_CHANGE_CANDIDATE
-> EVIDENCE_GATE
-> APPLY_RUNTIME_WORKSTATE_DELTA
-> AUDIT_RESULT
-> LEARN_OUTCOME
```

## Reverse flow

Open work can also determine what ARCHEON should inspect next:

```text
OPEN_TODO
-> DEPENDENCIES
-> BLOCKERS
-> MISSING_EVIDENCE
-> REQUIRED_RELATION
-> REQUIRED_CAUSAL_CHECK
-> NEXT_SAFE_INTAKE_FOCUS
```

This makes the relationship bidirectional.

## TODO impact classes

```text
NO_TODO_IMPACT
UPDATE_EXISTING
CREATE_CANDIDATE
ADD_DEPENDENCY
REMOVE_DEPENDENCY
ADD_BLOCKER
RESOLVE_BLOCKER
ADD_RELATION
ADD_CAUSAL_EVIDENCE
ADD_COUNTEREVIDENCE
CHANGE_PRIORITY_CANDIDATE
CHANGE_NEXT_SAFE_ACTION
ADD_COMPLETION_EVIDENCE
INVALIDATE_COMPLETION
INVALIDATE_CHECKPOINT
SUPERSEDE_WORK
CONFLICT_HOLD
```

## Create gate

A new TODO may be created only when all applicable conditions are satisfied:

```text
RELEVANT_TO_ACTIVE_RUNTIME = TRUE
ACTIONABLE = TRUE
NOT_DUPLICATE = TRUE
NOT_ALREADY_COVERED_BY_PARENT = TRUE
EVIDENCE_PRESENT = TRUE
RELATIONSHIP_PATH_PRESENT = TRUE
AUTHORITY_OR_SCOPE_ALLOWS_TRACKING = TRUE
```

If causality is necessary to justify the task:

```text
CAUSAL_STATUS = CAUSAL_SUPPORTED | CAUSAL_CANDIDATE_WITH_EXPLICIT_HOLD
```

No causal claim may be fabricated solely to create work.

## Existing TODO update gate

An existing work item may be changed only when the input has an evidenced relation
to that work item.

Required mapping:

```text
INPUT
-> EVIDENCE
-> RELATION_TYPE
-> AFFECTED_WORK_ID
-> PROPOSED_DELTA
-> IMPACT_REASON
```

## Dependency / blocker causality

Dependencies and blockers are not synonyms.

```text
A DEPENDS_ON B
```

means A requires B to be satisfied.

```text
A BLOCKED_BY B
```

means B currently prevents safe progress on A.

A dependency may exist without being a current blocker.

The port preserves this distinction.

## Completion causality

Completion evidence can close work only through:

```text
EXPECTED_RESULT
-> OBSERVED_RESULT
-> EVIDENCE
-> REQUIRED_DEPENDENCIES_SATISFIED
-> REQUIRED_READBACK
-> NO_BLOCKING_CONFLICT
-> COMPLETE_VERIFIED
```

A percentage display alone never closes a TODO.

## Audit coupling

```text
TODO_CHANGE
-> AUDIT
-> AUDIT_OF_AUDIT
-> RESULT
-> WORKSTATE_CONFIRM_OR_ROLLBACK
-> LEARNING
```

## Development coupling

```text
DEVELOPMENT_CANDIDATE
-> TODO_PORT
-> RELATIONAL_IMPACT
-> CAUSAL_IMPACT
-> MINIMAL_DELTA
-> DEVELOPMENT
-> RESULT
-> TODO_COMPLETION_EVIDENCE
-> DEVELOPMENT_LEARNING
```

## Interruption / resume coupling

```text
INTERRUPTION
-> CAPTURE_ACTIVE_WORK
-> CAPTURE_LAST_VERIFIED_CHECKPOINT
-> ATTACH_NEW_INPUT
-> RUN_INTAKE_GATE
-> UPDATE_TODO_GRAPH_IF_RELEVANT
-> RESUME_FROM_VALID_CHECKPOINT
```

## Hardlocks

```text
FLAT_TODO_ONLY = FORBIDDEN
SILENT_TODO_CREATE = FORBIDDEN
SILENT_TODO_DELETE = FORBIDDEN
SILENT_TODO_COMPLETE = FORBIDDEN
UNRELATED_INPUT_TO_TODO = FORBIDDEN
CAUSAL_CLAIM_WITHOUT_EVIDENCE = FORBIDDEN
DUPLICATE_TODO_CREATION = FORBIDDEN_BY_DEFAULT
CHECKPOINT_INVALIDATION_WITHOUT_REASON = FORBIDDEN
```


## v3.2.0 Dual-scope workstate

The TODO causal port supports:

```text
TARGET_RUNTIME
ARCHEON_SELF
SHARED
```

An input may affect both target-runtime work and ARCHEON-self work when both
relationship paths are evidenced.

```text
INPUT
-> TARGET_TODO_IMPACT
-> ARCHEON_SELF_TODO_IMPACT
```

These impacts are evaluated independently and may have different causal states.


## v3.2.0 Hierarchy/sort coupling

```text
TODO_IMPACT
-> LINEAGE_IMPACT
-> DEPENDENCY_IMPACT
-> BLOCKER_IMPACT
-> DISPLAY_SORT_IMPACT
-> EXECUTION_SORT_IMPACT
-> EVIDENCE_GATE
```

Hierarchy placement never substitutes for causal or dependency evidence.

## v3.2.0 Collection coupling

When Sammelmodus is active:

```text
TODO_PORT_RESULT -> STAGE_CANDIDATE
```

not:

```text
TODO_PORT_RESULT -> AUTO_MUTATE
```

## v3.2.0 Continuity transaction coupling

```text
INTERRUPTION_DELTA
-> RELATIONSHIP_MAP
-> CAUSAL_MAP
-> TODO_IMPACT
-> HIERARCHY_IMPACT
-> TRANSACTION_STATE
```

Cross-chat execution changes are blocked by the current-chat scope gate.
