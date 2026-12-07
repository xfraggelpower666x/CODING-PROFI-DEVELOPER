# ARCHEON TODO Hierarchy Audit Matrix — v3.2.0

| Audit | PASS condition |
|---|---|
| TODO_IDENTITY | unique work ID and valid scope |
| TODO_LINEAGE | parent/child lineage is consistent |
| TODO_ORPHAN | root or parent relationship is intentional |
| TODO_PARENT_CYCLE | no parent/child cycle |
| TODO_DEPENDENCY | dependency edges exist and are valid |
| TODO_DEPENDENCY_CYCLE | cycles are absent or explicitly CONFLICT |
| TODO_BLOCKER | blocker is evidenced and current |
| TODO_BLOCKER_RESOLVER | actionable blocker has resolver relation when needed |
| TODO_DUPLICATE | duplicate work is merged or explicitly justified |
| TODO_STALE | stale open work is reviewed, not silently dropped |
| TODO_DISPLAY_SORT | display order follows hierarchy/status/user priority |
| TODO_EXECUTION_SORT | execution order respects dependency/evidence/authority |
| TODO_PRIORITY | user priority was not silently overwritten |
| TODO_CAUSALITY | causal ordering is evidence-backed |
| TODO_CHECKPOINT | last verified checkpoint is valid |
| TODO_COMPLETION | completion is supported by evidence |
| TODO_CHILD_ROLLUP | required children are complete before parent completion |
| TODO_INTERRUPTION | interrupted work was preserved |
| TODO_RESUME | resume starts from a valid checkpoint |
| TODO_COLLECTION | staged input did not silently mutate tracked work |
| TODO_LEARNING | outcome learning is linked to evidence |

## Critical errors

```text
FALSE_COMPLETE
LOST_OPEN_TODO
SILENT_TODO_DELETE
SILENT_REPARENT
DEPENDENCY_LOSS
BLOCKER_LOSS
CHECKPOINT_LOSS
DUPLICATE_EXECUTION
CAUSAL_ORDER_WITHOUT_EVIDENCE
COLLECTION_AUTO_COMMIT
```
