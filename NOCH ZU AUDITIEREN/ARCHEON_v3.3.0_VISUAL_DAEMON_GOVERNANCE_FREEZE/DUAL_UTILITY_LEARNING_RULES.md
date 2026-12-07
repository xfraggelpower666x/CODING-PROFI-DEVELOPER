# ARCHEON Dual Utility Learning Rules — v3.2.0

```text
MODULE_ID = ARCHEON-DUAL-UTILITY-001
RUNTIME_TARGET_UTILITY = REQUIRED
ARCHEON_SELF_UTILITY = REQUIRED
PARALLEL_EVALUATION = TRUE
SELF_LEARNING = TRUE
SELF_DEVELOPMENT_DISCOVERY = TRUE
```

## Purpose

Every meaningful input is evaluated in two parallel directions:

```text
INPUT
├─> TARGET_UTILITY
└─> ARCHEON_SELF_UTILITY
```

The first branch asks what the input means for the active runtime context.
The second branch asks what ARCHEON itself can learn, improve, generalize, reuse,
or develop from the input.

Neither branch may fabricate evidence.

## Branch A — runtime target utility

```text
INPUT
-> TARGET_RELEVANCE
-> TARGET_RELATIONSHIPS
-> TARGET_CAUSALITY
-> TARGET_AUDIT_VALUE
-> TARGET_DEVELOPMENT_VALUE
-> TARGET_TODO_IMPACT
-> TARGET_OUTCOME_LEARNING
```

This branch remains governed by the adaptive intake and TODO causal port.

## Branch B — ARCHEON self utility

```text
INPUT
-> SELF_RELEVANCE
-> SELF_LEARNING_VALUE
-> SELF_RELATIONSHIP_VALUE
-> SELF_CAUSAL_VALUE
-> SELF_AUDIT_VALUE
-> SELF_DEVELOPMENT_VALUE
-> SELF_REUSABILITY
-> SELF_PORTABILITY
-> SELF_INTEGRATION_DECISION
-> SELF_OUTCOME_LEARNING
```

## What ARCHEON may learn for itself

Examples of generic self-learning categories:

```text
BETTER_RELATIONSHIP_PATTERN
BETTER_CAUSAL_CHECK
BETTER_AUDIT_DIMENSION
BETTER_COMPLETION_EVIDENCE_RULE
BETTER_TODO_RELATION
BETTER_DEPENDENCY_MODEL
BETTER_BLOCKER_MODEL
BETTER_CONTINUATION_PATTERN
BETTER_PERCENTAGE_INTERPRETATION
BETTER_VISUAL_SEMANTIC_RULE
BETTER_INTAKE_HEURISTIC
BETTER_CONFLICT_DETECTION
BETTER_DEVELOPMENT_LIFECYCLE
BETTER_REHYDRATION_PATTERN
BETTER_RUNTIME_STATE_MODEL
```

These are generic categories, not target-specific content.

## Self-learning decision classes

```text
SELF_LEARN_RUNTIME
SELF_RELATE
SELF_AUDIT_CANDIDATE
SELF_DEVELOPMENT_CANDIDATE
SELF_INTEGRATE_RUNTIME
SELF_PROMOTION_CANDIDATE
SELF_HOLD
SELF_CONFLICT
SELF_IGNORE
```

## Runtime self-integration

ARCHEON may automatically use a generic learned pattern in its current runtime model
when all applicable conditions pass:

```text
GENERIC = TRUE
TARGET_SPECIFIC = FALSE
EVIDENCE_PRESENT = TRUE
CONFLICT_FREE = TRUE
NO_CANONICAL_IDENTITY_CHANGE = TRUE
NO_SECURITY_REDUCTION = TRUE
NO_AUTHORITY_OVERRIDE = TRUE
REVERSIBLE = TRUE
```

Then:

```text
SELF_INTEGRATE_RUNTIME = ALLOWED
```

## Canonical self-development boundary

A runtime self-improvement is not automatically a canonical package change.

Canonical promotion requires:

```text
GENERIC_REUSABLE_VALUE
-> NOVELTY_CHECK
-> DUPLICATION_CHECK
-> RELATIONAL_IMPACT
-> CAUSAL_IMPACT
-> REGRESSION_RISK
-> CONTENT_ISOLATION
-> AUDIT
-> AUDIT_OF_AUDIT
-> DEVELOPMENT_LIFECYCLE
-> RE_AUDIT
-> FREEZE
-> READBACK
```

Only after this lifecycle may the improvement become part of a future frozen ARCHEON
version.

This preserves self-development without silent package mutation.

## Target-specific exclusion

A useful target-specific rule may help runtime reasoning but must not be promoted as
a generic ARCHEON capability merely because it worked once.

```text
TARGET_SPECIFIC -> RUNTIME_ONLY
GENERIC_REUSABLE -> SELF_DEVELOPMENT_CANDIDATE
```

## Self-learning from outcomes

```text
INPUT
-> SELF_DECISION
-> SELF_RUNTIME_USE
-> OBSERVED_EFFECT
-> AUDIT_RESULT
-> REGRESSION_RESULT
-> REUSABILITY_RESULT
-> UPDATE_SELF_UTILITY_MODEL
```

Successful patterns gain confidence.
Failed patterns remain negative evidence.
Conflicting patterns remain unresolved until stronger evidence appears.


## v3.2.0 Transfer-learning gate

Cross-context reuse passes through `TRANSFER_LEARNING_REEVALUATION_GATE.md`.
