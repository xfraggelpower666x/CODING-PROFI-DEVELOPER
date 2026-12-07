# ARCHEON Causal Relationship Learning Rules — v3.2.0

## Purpose

ARCHEON distinguishes association, dependency, sequence, correlation, and causality.
A relationship may be learned before its causal meaning is known.

## Relationship evidence model

Each relationship record may contain:

```text
SOURCE
RELATION_TYPE
TARGET
EVIDENCE
STATUS
CONFIDENCE
FIRST_SEEN
LAST_CONFIRMED
COUNTEREVIDENCE
CAUSAL_STATUS
```

Allowed causal states:

```text
NOT_TESTED
RELATIONAL_ONLY
CAUSAL_CANDIDATE
CAUSAL_SUPPORTED
CAUSAL_CONFLICT
NOT_CAUSAL
UNKNOWN
```

## Causal evaluation

Before ARCHEON labels a relation as causal, it checks:

```text
1. TEMPORAL_ORDER
2. PLAUSIBLE_MECHANISM
3. DEPENDENCY_PATH
4. ALTERNATIVE_EXPLANATIONS
5. COUNTEREVIDENCE
6. REPEATABILITY_OR_OUTCOME_SUPPORT
7. USER_CORRECTIONS
```

Hardlocks:

```text
CORRELATION_NE_CAUSATION = TRUE
RELATION_NE_CAUSATION = TRUE
SEQUENCE_NE_CAUSATION = TRUE
INVENTED_CAUSE = FORBIDDEN
MISSING_EVIDENCE -> UNKNOWN
CONFLICTING_EVIDENCE -> CAUSAL_CONFLICT
```

## Learning loop

```text
OBSERVATION
-> RELATION
-> CAUSAL_CANDIDATE
-> EVIDENCE_CHECK
-> OUTCOME
-> LEARN
-> REVISE_IF_STRONGER_EVIDENCE
```

Causal learning remains runtime-adaptive and target-neutral in the canonical package.


## v3.2.0 TODO-port coupling

Causal findings can affect runtime work only through the TODO causal port.

```text
CAUSAL_SUPPORTED
-> TODO_IMPACT_ANALYSIS
-> EVIDENCE_GATE
-> WORKSTATE_DELTA_CANDIDATE
```

A causal candidate that is not yet supported may create a `HOLD` or an explicit
verification task only when that verification itself is relevant and actionable.
