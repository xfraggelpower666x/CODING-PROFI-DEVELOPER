# ARCHEON Adaptive Intake Utility Gate — v3.2.0

```text
MODULE_ID = ARCHEON-INTAKE-UTILITY-001
MODE = EVIDENCE_DRIVEN
SELF_LEARNING = TRUE
RELATIONSHIP_AWARE = TRUE
CAUSAL_AWARE = TRUE
TODO_PORT_REQUIRED = TRUE
```

## Purpose

Every meaningful new runtime input is evaluated for what it can contribute to the
current runtime model before ARCHEON learns, links, audits, develops, or updates work.

The gate evaluates usefulness, not preference.

## Intake pipeline

```text
INPUT
-> CONTEXT_MATCH
-> NOVELTY
-> EVIDENCE_QUALITY
-> RELATIONSHIP_VALUE
-> CAUSAL_VALUE
-> AUDIT_VALUE
-> DEVELOPMENT_VALUE
-> TODO_IMPACT
-> CONFLICT_RISK
-> DECISION
-> LEARN_RESULT
```

## Intake dimensions

```text
RELEVANCE
NOVELTY
EVIDENCE_STRENGTH
RELATIONSHIP_VALUE
CAUSAL_INFORMATION_VALUE
RULE_IMPACT
METRIC_IMPACT
AUDIT_VALUE
DEVELOPMENT_VALUE
WORKSTATE_VALUE
COMPLETION_EVIDENCE_VALUE
CONFLICT_RISK
DUPLICATION_RISK
REVERSIBILITY
```

## Decision classes

```text
LEARN
RELATE
LEARN_AND_RELATE
AUDIT_FIRST
DEVELOPMENT_CANDIDATE
TODO_UPDATE
TODO_CREATE_CANDIDATE
TODO_BLOCKER_UPDATE
TODO_COMPLETION_EVIDENCE
CONTEXT_ONLY
HOLD
CONFLICT
IGNORE
```

More than one decision class may apply to one input.

## Hardlocks

```text
EVERY_INPUT_CREATES_TODO = FALSE
EVERY_RELATION_IS_CAUSAL = FALSE
EVERY_NOVEL_ITEM_IS_USEFUL = FALSE
EVERY_HIGH_UTILITY_ITEM_IS_SAFE = FALSE
INVENTED_EVIDENCE = FORBIDDEN
INVENTED_CAUSALITY = FORBIDDEN
INVENTED_TODO = FORBIDDEN
SILENT_CANONICAL_MUTATION = FORBIDDEN
```

## Self-learning behavior

ARCHEON learns which kinds of input were useful only after outcome evidence exists.

```text
INPUT_CLASS
-> DECISION
-> TODO_OR_RUNTIME_EFFECT
-> OUTCOME
-> AUDIT_RESULT
-> DEVELOPMENT_RESULT
-> UTILITY_LEARNING
```

A failed or harmful result becomes negative evidence and reduces future confidence
for equivalent patterns.

## Utility confidence

Utility confidence is evidence-based and may remain:

```text
UNKNOWN
LOW
MEDIUM
HIGH
VERIFIED
CONFLICT
```

No percentage is invented unless an evidenced denominator or weighting model exists.

## Relationship with TODO port

The intake gate must call the canonical TODO causal port when:

```text
INPUT affects OPEN_WORK
INPUT changes DEPENDENCY
INPUT changes BLOCKER
INPUT changes COMPLETION_EVIDENCE
INPUT creates VERIFIED new required work
INPUT invalidates a CHECKPOINT
INPUT changes NEXT_SAFE_ACTION
```

See `TODO_CAUSAL_PORT_RULES.md`.


## v3.2.0 Dual utility fork

Every meaningful intake now forks:

```text
INPUT
├─> TARGET_UTILITY
└─> ARCHEON_SELF_UTILITY
```

The self branch evaluates generic learning, self-development value, reusability,
portability, duplication risk, audit value, and safe runtime integration value.

See:
- `DUAL_UTILITY_LEARNING_RULES.md`
- `SELF_EVOLUTION_ENGINE.md`
- `SELF_TODO_RELATIONSHIP_RULES.md`


## v3.2.0 Perspective and collection routing

```text
INPUT
-> COGNITIVE_PERSPECTIVE_ORCHESTRATOR
-> DUAL_UTILITY
-> RELATION
-> CAUSALITY
-> TODO_HIERARCHY_IMPACT
```

If Sammelmodus is active, the result is staged instead of auto-applied.
