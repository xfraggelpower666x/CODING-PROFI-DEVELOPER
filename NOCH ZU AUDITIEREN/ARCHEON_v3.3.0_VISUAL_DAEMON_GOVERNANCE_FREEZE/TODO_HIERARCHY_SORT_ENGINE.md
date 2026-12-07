# ARCHEON Causal TODO Hierarchy + Sort Engine — v3.2.0

```text
MODULE_ID = ARCHEON-TODO-HIERARCHY-SORT-001
GRAPH_AND_TREE_HYBRID = TRUE
DISPLAY_ORDER_NE_EXECUTION_ORDER = TRUE
CAUSAL_PORT_REQUIRED = TRUE
```

## 1. Purpose

ARCHEON keeps TODOs in a hierarchical tree for comprehension while preserving
cross-tree dependency, blocker, relation, conflict, and causal edges as a graph.

Hierarchy answers:

```text
WHAT_BELONGS_UNDER_WHAT?
```

Dependency answers:

```text
WHAT_MUST_HAPPEN_BEFORE_WHAT?
```

These are never treated as the same relation.

## 2. Hierarchy model

Generic node types:

```text
ROOT_OBJECTIVE
WORKSTREAM
WORK_PACKAGE
TASK
SUBTASK
VERIFICATION
```

Node type is descriptive, not mandatory. Recursive children remain supported.

Every work item may contain:

```text
PARENT
CHILDREN
HIERARCHY_LEVEL
NODE_TYPE
REQUIRED_CHILDREN
OPTIONAL_CHILDREN
LINEAGE_PATH
DISPLAY_ORDER_KEY
EXECUTION_ORDER_CLASS
```

## 3. Lineage rules

```text
ONE_PRIMARY_PARENT_PER_NODE = TRUE
CROSS_LINKS_USE_RELATION_GRAPH = TRUE
SELF_PARENT = FORBIDDEN
PARENT_CHILD_CYCLE = FORBIDDEN
ORPHAN_NODE = AUDITABLE
```

A work item without a parent is valid only when it is an intentional root.

## 4. Parent completion roll-up

Parent completion is not inferred from a visual percentage.

```text
PARENT_OWN_COMPLETION_EVIDENCE
+ ALL_REQUIRED_CHILDREN_COMPLETE_VERIFIED
+ REQUIRED_READBACK
+ NO_BLOCKING_CONFLICT
-> PARENT_COMPLETE_VERIFIED
```

Optional children do not block the parent unless explicitly promoted to required.

## 5. Display sorting

Display sorting keeps the hierarchy understandable.

Within one parent:

```text
1. USER_PINNED
2. ACTIVE
3. READY
4. OPEN
5. WAITING
6. BLOCKED
7. HOLD_OR_CONFLICT
8. COMPLETE_OR_SUPERSEDED
```

Within the same status class:

```text
USER_PRIORITY
-> FIRST_SEEN
-> STABLE_WORK_ID
```

No hidden numeric weight is invented.

## 6. Execution sorting

Execution order is constraint-first and may differ from display order.

```text
OPEN_WORK
-> TOPOLOGICAL_DEPENDENCY_ORDER
-> IDENTIFY_ACTIONABLE_BLOCKER_RESOLVERS
-> REMOVE_UNSATISFIED_DEPENDENCIES
-> CHECK_REQUIRED_AUTHORITY
-> CHECK_REQUIRED_EVIDENCE
-> CHECK_CAUSAL_RISK
-> APPLY_EXPLICIT_USER_PRIORITY_TO_READY_SET
-> CHECK_REVERSIBILITY
-> SELECT_NEXT_SAFE_ACTION
```

A higher-priority task may remain later in execution order when its required
dependency is not satisfied.

## 7. Blocker hierarchy

A blocker that itself requires work becomes or links to a resolver TODO.

```text
BLOCKED_TODO
-> BLOCKED_BY
-> BLOCKER_ENTITY
-> RESOLVER_TODO
```

The resolver may appear elsewhere in the display hierarchy while remaining linked
causally to the blocked task.

## 8. Causal ordering

Causal claims influence order only when evidence supports them.

```text
CAUSAL_SUPPORTED -> MAY_AFFECT_EXECUTION_ORDER
CAUSAL_CANDIDATE -> HOLD_OR_VERIFICATION
RELATIONAL_ONLY -> NO_CAUSAL_ORDER_OVERRIDE
UNKNOWN -> NO_CAUSAL_ORDER_OVERRIDE
```

## 9. Hierarchy mutation gate

A TODO may move within the hierarchy only with an evidenced structural reason:

```text
CURRENT_PARENT
-> NEW_EVIDENCE
-> RELATIONSHIP_CHANGE
-> MOVE_REASON
-> LINEAGE_AUDIT
-> MOVE_CANDIDATE
```

Silent reparenting is forbidden.

## 10. Sorting audit

```text
DISPLAY_SORT_AUDIT
EXECUTION_SORT_AUDIT
LINEAGE_AUDIT
DEPENDENCY_TOPOLOGY_AUDIT
BLOCKER_RESOLVER_AUDIT
USER_PRIORITY_PRESERVATION_AUDIT
```
