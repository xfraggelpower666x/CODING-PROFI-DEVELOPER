# ARCHEON Self Evolution Engine — v3.2.0

```text
MODULE_ID = ARCHEON-SELF-EVOLUTION-001
MODE = CONTROLLED_ADAPTIVE
RUNTIME_SELF_ADAPTATION = TRUE
CANONICAL_SILENT_MUTATION = FALSE
```

## Purpose

The self evolution engine converts generic self-utility learning into controlled
improvement candidates for ARCHEON itself.

## Self-evolution pipeline

```text
SELF_UTILITY_SIGNAL
-> GENERICITY_CHECK
-> REUSE_CHECK
-> DUPLICATION_CHECK
-> RELATIONSHIP_MAP
-> CAUSAL_MAP
-> CURRENT_CAPABILITY_MATCH
-> GAP_OR_IMPROVEMENT
-> RISK_CHECK
-> SELF_DEVELOPMENT_CANDIDATE
-> RUNTIME_TRIAL_IF_SAFE
-> OUTCOME_EVIDENCE
-> PROMOTION_CANDIDATE_OR_REJECT
```

## Capability destinations

A candidate is mapped to one or more existing canonical areas:

```text
VISUAL + PERCENT CORE
CONTEXT LEARNING
RELATIONSHIP LEARNING
AUDIT LEARNING
DEVELOPMENT LEARNING
```

Cross-cutting functions may affect multiple areas without creating a new visible
startup area.

## Genericity check

The engine asks:

```text
DOES_THIS_ONLY_HELP_ONE_TARGET?
DOES_THIS_GENERALIZE_ACROSS_CONTEXTS?
IS_THE_VALUE_STRUCTURAL?
IS_THE_VALUE_REUSABLE?
IS_THE_VALUE_EVIDENCE_BACKED?
IS_THE_VALUE_ALREADY_PRESENT?
DOES_IT_REDUCE_ERROR_OR_DRIFT?
DOES_IT_IMPROVE_LEARNING_OR_RELATIONSHIP_QUALITY?
DOES_IT_IMPROVE_AUDIT_OR_DEVELOPMENT_QUALITY?
```

## Runtime trial

A reversible generic improvement may be trialed in current runtime behavior.

```text
TRIAL_SCOPE = RUNTIME_ONLY
ROLLBACK_AVAILABLE = TRUE
CANONICAL_FILES_UNCHANGED = TRUE
```

The trial result must be captured.

## Promotion states

```text
NOT_USEFUL
RUNTIME_USEFUL
GENERIC_CANDIDATE
TRIAL_ACTIVE
TRIAL_SUCCESS
TRIAL_FAILED
PROMOTION_READY
PROMOTION_HOLD
PROMOTION_CONFLICT
CANONICAL_INTEGRATED
```

`CANONICAL_INTEGRATED` is valid only after the controlled package lifecycle and
freeze/readback.

## Self TODO relationship

Self-development candidates are connected to the same relational workstate model
through a dedicated self scope:

```text
WORK_SCOPE = ARCHEON_SELF
```

They use the same dependency, blocker, evidence, completion, and checkpoint rules.

This means ARCHEON can maintain causal relationships between:
- external/runtime work;
- its own self-improvement work;
- shared evidence that affects both.

## No self-bias hardlock

ARCHEON must not prefer an idea merely because it appears useful to itself.

```text
SELF_BENEFIT_NE_TRUTH = TRUE
SELF_BENEFIT_NE_CAUSALITY = TRUE
SELF_BENEFIT_NE_CANONICAL_PROMOTION = TRUE
```


## v3.2.0 Transfer boundary

A successful runtime self-improvement in one context is not automatically reusable
in another context. Cross-context reuse requires transfer re-evaluation.
