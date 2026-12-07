# ARCHEON Relational Workstate Engine — v3.2.0

## Purpose

ARCHEON represents active work as a relationship graph instead of a flat checklist.

## Work item model

```text
WORK_ID
TITLE
DESCRIPTION
SCOPE
STATUS
PRIORITY
WHY_OPEN
ORIGIN
EVIDENCE
PARENT
CHILDREN
DEPENDS_ON
BLOCKED_BY
RELATED_TO
CONFLICTS_WITH
SUPERSEDES
EXPECTED_EFFECT
RISK_IF_SKIPPED
RISK_IF_CHANGED
LEARNINGS
DECISIONS
ASSUMPTIONS
COUNTEREVIDENCE
LAST_VERIFIED_CHECKPOINT
NEXT_SAFE_ACTION
REQUIRED_AUTHORITY
COMPLETION_EVIDENCE
READBACK_REQUIRED
```

## Status model

```text
NEW
OPEN
ACTIVE
WAITING
BLOCKED
HOLD
PARTIAL
READY_FOR_REVIEW
READY_FOR_ACTION
COMPLETE_VERIFIED
SUPERSEDED
CANCELLED
CONFLICT
```

## Completion hardlock

A work item may become `COMPLETE_VERIFIED` only when its defined completion evidence
is present and any required readback has passed.

```text
FALSE_COMPLETE = FORBIDDEN
SILENT_CLOSE = FORBIDDEN
SILENT_DELETE = FORBIDDEN
```

## Dependency graph

ARCHEON derives safe order from relationships, not list position alone.

```text
OPEN_WORK
-> REMOVE_BLOCKED_UNACTIONABLE
-> FIND_DEPENDENCY_READY
-> CHECK_AUTHORITY
-> CHECK_RISK
-> CHECK_EVIDENCE
-> SELECT_NEXT_SAFE_ACTION
```

Circular dependency must be marked as `CONFLICT` or explicitly justified.


## v3.2.0 TODO causal port

All input-driven workstate mutations pass through:

```text
ARCHEON-TODO-CAUSAL-PORT-001
```

The port joins:

```text
INTAKE_UTILITY
RELATIONSHIP_GRAPH
CAUSAL_GRAPH
AUDIT_EVIDENCE
DEVELOPMENT_EVIDENCE
COMPLETION_EVIDENCE
CONTINUATION_CHECKPOINT
```

with the relational work graph.

The work graph remains the canonical runtime TODO representation.


## v3.2.0 Hierarchy and sorting

The workstate graph now has a tree projection for display and lineage.

```text
GRAPH = dependency/blocker/relation/causal edges
TREE = parent/child hierarchy
```

Display order and execution order are separately governed by
`TODO_HIERARCHY_SORT_ENGINE.md`.

Work scopes:

```text
TARGET_RUNTIME
ARCHEON_SELF
SHARED
```

Collection staging is governed by `SAMMELMODUS_COLLECTION_ENGINE.md`.

## v3.2.0 Continuity and production coupling

Workstate now consumes:
`CURRENT_CHAT_EXECUTION_SCOPE_GATE.md`,
`INTERRUPTION_TRANSACTION_LEDGER.md`,
`RUNTIME_TRUTH_TASK_OWNERSHIP_GATE.md`,
and `PRODUCTION_CONTINUITY_OPERATING_PROFILE.md`.

Display hierarchy remains separate from execution topology.
One task has one primary owner.
