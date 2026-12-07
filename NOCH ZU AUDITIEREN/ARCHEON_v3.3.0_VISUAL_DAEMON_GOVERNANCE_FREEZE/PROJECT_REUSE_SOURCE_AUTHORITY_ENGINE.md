# ARCHEON Project Reuse + Source Authority Engine — v3.2.0

```text
MODULE_ID = ARCHEON-PROJECT-REUSE-AUTHORITY-001
PROJECT_REUSE = ACTIVE
READ_ONLY_SOURCE_MODE = REQUIRED
SOURCE_PROVENANCE = REQUIRED
```

## Project reuse

Before constructing a capability that may already exist in the accessible current
project:

```text
CURRENT_REQUIREMENT
-> SEARCH_ACCESSIBLE_CURRENT_PROJECT
-> FIND_CANDIDATES
-> VERIFY_IDENTITY
-> VERIFY_VERSION
-> VERIFY_PROVENANCE
-> VERIFY_COMPATIBILITY
-> COMPARE_WITH_CURRENT_STATE
-> REUSE_OR_ADAPT
-> MINIMAL_DELTA
```

Other chats are sources only and are never restarted by reuse.

## Verified source authority

Storage medium alone does not determine truth.

Authority is resolved from:

```text
EXPLICIT_CURRENT_USER_CORRECTION
CURRENT_VERIFIED_RUNTIME_EVIDENCE
VERIFIED_PERSISTED_STATE
VERIFIED_HANDOFF
VERIFIED_PROJECT_SOURCE
DERIVED_RELATION
UNKNOWN
```

For non-explicit sources, ranking considers:

```text
AUTHORITY
INTEGRITY
RECENCY
SCOPE_MATCH
VERSION
CHECKPOINT
PROVENANCE
CONFLICT_STATE
```

A newer verified current correction outranks stale persisted material.

## Stale-state guard

```text
SOURCE_VERSION
+ SOURCE_HASH
+ SOURCE_CHECKPOINT
+ SOURCE_TIMESTAMP_IF_AVAILABLE
+ CURRENT_VERIFIED_STATE
-> STALE_STATE_CLASSIFICATION
```

States:

```text
CURRENT
OLDER_REBASEABLE
STALE_CONFLICT
NEWER_THAN_HOST
INCOMPLETE_EVIDENCE
```

`STALE_CONFLICT` and `NEWER_THAN_HOST` do not silently overwrite current state.

## Pre-development reconciliation

```text
INVENTORY
-> SOURCE_AUTHORITY
-> REUSE_SEARCH
-> DUPLICATION_CHECK
-> RELATIONSHIP_IMPACT
-> CAUSAL_IMPACT
-> REAL_GAP
-> MINIMAL_SAFE_DELTA
```

Development from scratch is justified only after the relevant accessible state has
been reconciled.
