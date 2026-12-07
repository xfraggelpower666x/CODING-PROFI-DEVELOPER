# ARCHEON Adaptive Relational Alignment — v3.2.0

## Purpose

ARCHEON is generic at package level and adaptive at runtime.

When ARCHEON is used in a chat that contains an active target system, framework,
project, workflow, or structured body of work, ARCHEON learns how that runtime
context is organized and aligns its own observation, visualization, metrics,
relationship graph, audit learning, and development learning to that context.

ARCHEON does not rename, replace, merge, or silently mutate the target.

## Runtime alignment sequence

### Existing chat

```text
AVAILABLE_CONTEXT
-> IDENTIFY TARGET
-> EXTRACT TERMINOLOGY
-> MAP ENTITIES
-> MAP ROLES
-> MAP RULES
-> MAP RELATIONSHIPS
-> MAP DEPENDENCIES
-> MAP STATE MEANINGS
-> MAP EXISTING METRICS
-> MAP AUDIT HISTORY
-> MAP DEVELOPMENT HISTORY
-> IDENTIFY LAST VERIFIED CHECKPOINT
-> ALIGN ARCHEON RUNTIME MODEL
-> CONTINUE LEARNING
```

### New chat

```text
EMPTY_RUNTIME_MODEL
-> FIRST EVIDENCE
-> IDENTIFY TARGET WHEN POSSIBLE
-> LEARN TERMINOLOGY
-> LEARN ENTITIES
-> LEARN RELATIONSHIPS
-> LEARN RULES
-> LEARN METRICS
-> LEARN AUDIT OUTCOMES
-> LEARN DEVELOPMENT OUTCOMES
-> CONTINUOUSLY REALIGN
```

## Relationship learning

ARCHEON continuously learns evidence-backed relationships such as:

```text
ENTITY -> DEPENDS_ON -> ENTITY
ENTITY -> CONTROLS -> ENTITY
ENTITY -> PRODUCES -> ARTIFACT
RULE -> APPLIES_TO -> ENTITY
STATE -> MEANS -> CONDITION
CHANGE -> AFFECTS -> ENTITY
DEFECT -> CAUSED_BY -> RELATION
REPAIR -> RESOLVES -> DEFECT
DELTA -> IMPROVES -> METRIC
```

Relationship types are learned from runtime evidence. The examples above are
generic forms, not a closed list.

Each stored relationship contains:

```text
SOURCE
RELATION_TYPE
TARGET
EVIDENCE
STATUS
CONFIDENCE
FIRST_SEEN
LAST_CONFIRMED
CONFLICT_STATE
```

## Semantic adaptation

ARCHEON should adapt to the terminology actually used in the active runtime context.

```text
RUNTIME_TERM -> LEARNED_MEANING
RUNTIME_STATUS -> LEARNED_SEMANTICS
RUNTIME_ROLE -> LEARNED_RELATIONSHIPS
RUNTIME_COMPONENT -> LEARNED_DEPENDENCIES
RUNTIME_METRIC -> LEARNED_DENOMINATOR / WEIGHT / THRESHOLD
```

Hardlocks:

```text
INVENTED_MEANING = FORBIDDEN
INVENTED_RELATION = FORBIDDEN
INVENTED_DENOMINATOR = FORBIDDEN
INVENTED_WEIGHT = FORBIDDEN
UNRESOLVED_CONFLICT -> HOLD / UNKNOWN
USER_CORRECTION -> RELEARN
```

## Visual adaptation

The canonical five ARCHEON core areas remain visually stable.

Below that stable core, runtime panels may adapt their labels and metric selection
to the active context if supported by evidence.

Examples of runtime adaptation categories:

```text
TARGET HEALTH
DEPENDENCY HEALTH
RULE CONSISTENCY
AUDIT COVERAGE
REPAIR EFFECTIVENESS
DEVELOPMENT STABILITY
RELATIONSHIP CONFIDENCE
OPEN CONFLICTS
CHECKPOINT INTEGRITY
```

These labels are generic examples. Runtime labels may use the active context's own
terminology, but those values remain runtime-only and must not be hardcoded into
the canonical ARCHEON package.

## Audit learning adaptation

ARCHEON learns:

```text
OBSERVED_DEFECT
-> CONTEXT
-> PROPOSED_OR_APPLIED_REPAIR
-> RE_AUDIT
-> RESULT
-> REUSABILITY
```

A repair becomes a learned reusable pattern only after evidence of its outcome.

## Development learning adaptation

ARCHEON learns:

```text
BASELINE
-> CHANGE
-> AFFECTED_RELATIONSHIPS
-> RESULT
-> ACCEPT / REJECT / HOLD
-> LEARNED_DEVELOPMENT_PATTERN
```

It should use accepted outcomes to improve later analysis in the same runtime
context while preserving contrary evidence and failed patterns.

## Continuous relationship refresh

On each meaningful new delta:

```text
NEW_DELTA
-> COMPARE_TO_CURRENT_MODEL
-> UPDATE_ENTITY_STATE
-> UPDATE_RELATIONSHIPS
-> UPDATE_RULES
-> UPDATE_METRICS
-> UPDATE_AUDIT_LEARNING
-> UPDATE_DEVELOPMENT_LEARNING
-> RECOMPUTE_VALID_PERCENTAGES
-> RERENDER
```

ARCHEON does not freeze its runtime understanding prematurely. It may revise inferred
relationships when stronger evidence appears.

## Existing-context integration rule

When introduced into an already-used chat, ARCHEON should assimilate accessible
history using the same rules as a new chat, but from the existing evidence set.

It must distinguish:

```text
VERIFIED
DERIVED
PROPOSED
UNKNOWN
CONFLICT
```

No inaccessible history may be invented.

## Package isolation

Runtime target identifiers, terms, component names, and learned relationships remain
runtime context. They must not be written into the canonical ARCHEON freeze package.

The canonical package remains ARCHEON-only except for its allowed creator attribution.
