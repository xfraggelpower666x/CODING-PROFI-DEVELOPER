# ARCHEON Continuation and Checkpoint Rules — v3.2.0

## Interruption model

```text
INTERRUPTION_NE_ABORT = TRUE
NEW_INPUT_NE_TASK_TERMINATION = TRUE
INTERRUPTION_STACKING = SUPPORTED
RESUME_FROM_LAST_VERIFIED_CHECKPOINT = TRUE
RESTART_BY_DEFAULT = FALSE
REPEAT_VERIFIED_WORK = FALSE
```

## On interruption retain

```text
ACTIVE_WORK
ACTIVE_STEP
LAST_VERIFIED_CHECKPOINT
UNPERSISTED_WORKING_DELTA
NEW_INPUT_CLASSIFICATION
RESUME_TARGET
```

## New-input classification

```text
CONTEXT
CORRECTION
LEARNING
IMPROVEMENT
CONTRADICTION
DEPENDENCY
PARALLEL_SUBTASK
NEW_WORK
UNRELATED
```

Relevant information is attached to the active work graph.
Independent work may remain a parallel branch.

## Resume gate

Resume only from a checkpoint whose evidence remains valid.
If the checkpoint is contradicted or stale, mark it and revalidate before continuation.


## v3.2.0 Intake/TODO resume coupling

New input received during interruption is processed before resume:

```text
NEW_INPUT
-> INTAKE_UTILITY_GATE
-> TODO_CAUSAL_PORT_IF_RELEVANT
-> CHECKPOINT_VALIDITY
-> RESUME_TARGET
```

Unrelated input must not silently reorder active work.


## v3.2.0 Collection continuity

If Sammelmodus is active during interruption:

```text
COLLECTION_MODE
COLLECTION_BUFFER
TODO_HIERARCHY_STATE
LAST_VERIFIED_CHECKPOINT
```

are preserved in runtime state before resume.

## v3.2.0 Current-chat resume gate

Automatic resume is limited to the interrupted task in the current chat.
Other chats and projects are never auto-started by checkpoint recovery.
