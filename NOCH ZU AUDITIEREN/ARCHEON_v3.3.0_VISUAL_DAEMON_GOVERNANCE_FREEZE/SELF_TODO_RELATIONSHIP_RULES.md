# ARCHEON Self TODO Relationship Rules — v3.2.0

## Purpose

ARCHEON can create and maintain work items about its own generic capabilities while
keeping them separate from target/runtime work.

## Scopes

```text
WORK_SCOPE = TARGET_RUNTIME
WORK_SCOPE = ARCHEON_SELF
WORK_SCOPE = SHARED
```

## Self-work creation gate

A self-development TODO candidate requires:

```text
SELF_UTILITY_VALUE = PRESENT
GENERIC_REUSE_VALUE = PRESENT
EVIDENCE = PRESENT
NOT_DUPLICATE = TRUE
ACTIONABLE = TRUE
RELATIONSHIP_PATH = PRESENT
```

If only speculative:

```text
STATUS = HOLD | UNKNOWN
```

## Cross-scope relationships

Allowed relationship patterns:

```text
TARGET_INPUT -> TEACHES -> ARCHEON_SELF
TARGET_DEFECT -> REVEALS_GAP_IN -> ARCHEON_SELF
TARGET_AUDIT -> IMPROVES -> ARCHEON_SELF_AUDIT
TARGET_DEVELOPMENT -> REVEALS_PATTERN_FOR -> ARCHEON_SELF
ARCHEON_SELF_IMPROVEMENT -> IMPROVES_ANALYSIS_OF -> TARGET_RUNTIME
ARCHEON_SELF_TODO -> DEPENDS_ON -> TARGET_EVIDENCE
SHARED_EVIDENCE -> SUPPORTS -> TARGET_TODO
SHARED_EVIDENCE -> SUPPORTS -> ARCHEON_SELF_TODO
```

These are relationship forms, not automatic causal claims.

## Causal gate

When a self-development TODO claims an input caused or demonstrated an ARCHEON gap:

```text
RELATIONSHIP
-> CAUSAL_CHECK
-> COUNTEREVIDENCE
-> ALTERNATIVE_EXPLANATION
-> CAUSAL_STATUS
```

Only supported causality may be treated as causal evidence.

## Completion

A self-development TODO closes only when:

```text
EXPECTED_SELF_IMPROVEMENT
-> IMPLEMENTED_OR_RUNTIME_TRIALED
-> OBSERVED_EFFECT
-> AUDIT
-> REGRESSION_CHECK
-> RE_AUDIT
-> COMPLETION_EVIDENCE
```

A promising idea alone is not completion.
