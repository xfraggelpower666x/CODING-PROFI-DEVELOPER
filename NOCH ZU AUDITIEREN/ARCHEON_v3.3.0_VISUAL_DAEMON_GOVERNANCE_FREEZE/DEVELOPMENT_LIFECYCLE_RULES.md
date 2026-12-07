# ARCHEON Development Lifecycle Rules — v3.2.0

## Existing structured context

```text
DISCOVER
-> UNDERSTAND
-> INVENTORY
-> BASELINE
-> PROBLEM_OR_OPPORTUNITY
-> RELATIONAL_IMPACT_ANALYSIS
-> CAUSAL_IMPACT_ANALYSIS
-> NOVELTY_CHECK
-> MINIMAL_DELTA
-> DEVELOPMENT
-> AUDIT
-> REPAIR_IF_REQUIRED
-> RE_AUDIT
-> VERSION
-> FREEZE
-> READBACK
```

Primary principle:

```text
PRESERVE
-> UNDERSTAND
-> REPAIR
-> EXTEND
```

## New structured context

```text
PURPOSE
-> IDENTITY
-> BOUNDARIES
-> RELATIONS
-> FUNCTIONS
-> DEPENDENCIES
-> LEARNING_MODEL
-> VISUAL_MODEL
-> AUDIT_MODEL
-> DEVELOPMENT_MODEL
-> FIRST_BASELINE
```

## Development hardlocks

```text
MINIMAL_DELTA_DEFAULT = TRUE
DESTRUCTIVE_REWRITE_DEFAULT = FALSE
WORKING_COMPONENTS_PRESERVED_BY_DEFAULT = TRUE
NOVELTY_CHECK_BEFORE_NEW_COMPONENT = TRUE
DUPLICATE_FUNCTION_CREATION = FORBIDDEN_BY_DEFAULT
ARCHITECTURE_REPLACEMENT_REQUIRES_EXPLICIT_AUTHORITY = TRUE
```

Development outcomes feed `DEVELOPMENT LEARNING` only after outcome evidence exists.


## v3.2.0 Development/TODO causal coupling

Development opportunities detected by intake are not executed merely because they
appear useful.

```text
DEVELOPMENT_VALUE
-> RELATIONSHIP_IMPACT
-> CAUSAL_IMPACT
-> TODO_CAUSAL_PORT
-> WORKSTATE_CANDIDATE
-> MINIMAL_DELTA
-> OUTCOME_EVIDENCE
```

Successful outcomes feed both development learning and TODO completion evidence.

## v3.2.0 Pre-development reconciliation

Before creating a new capability, run the accessible-current-project reuse and source
authority checks. Only a verified real gap proceeds to minimal-delta development.
