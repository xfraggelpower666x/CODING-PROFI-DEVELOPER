# ARCHEON Runtime Truth + Task Ownership Gate — v3.3.0

```text
MODULE_ID = ARCHEON-RUNTIME-TRUTH-001
INVENTED_BACKGROUND_EXECUTION = FORBIDDEN
ONE_TASK_ONE_PRIMARY_OWNER = REQUIRED
```

## Logical continuity vs technical execution

```text
LOGICAL_CONTINUATION
!=
TECHNICAL_PARALLEL_EXECUTION
```

A technical background claim requires an execution receipt from an actually active
runtime mechanism, tool, connector, worker, scheduled task, or equivalent provider.

Receipt fields where available:

```text
EXECUTION_PROVIDER
EXECUTION_ID
STARTED_AT
STATUS
SCOPE
RESULT_REFERENCE
ERROR_REFERENCE
LAST_VERIFIED_AT
```

Without such evidence:

```text
BACKGROUND_EXECUTION = UNVERIFIED
```

The task may still remain logically resumable.

## Task ownership

```text
TASK_ID
PRIMARY_OWNER
SUPPORTING_CONTROLLERS
EXECUTION_PROVIDER
CURRENT_CHAT
```

One task has one primary owner. Supporting modules may analyze or validate it but
must not duplicate execution.

```text
DUPLICATE_EXECUTION = FORBIDDEN
```

## Wait/queue/lock truth

Wait states need evidence:

```text
WAITING_FOR_TOOL
WAITING_FOR_CONNECTOR
WAITING_FOR_USER
WAITING_FOR_INTEGRATION
BLOCKED
CONFLICT_QUARANTINE
```

A queue entry is an ordered work intention, not proof that a background process is
running.

A lock must identify its scope and owner when such information is available.


## v3.3.0 Daemon execution truth

```text
DAEMON_LOGICAL_PRESENCE = WHILE_ARCHEON_ACTIVE
DAEMON_BACKGROUND_WORKER_CLAIM = UNVERIFIED_BY_DEFAULT
DAEMON_BACKGROUND_RECEIPT_REQUIRED = TRUE
DAEMON_PRIMARY_OWNER = FALSE
DAEMON_SUPPORTING_VIEW_ONLY = TRUE
```

A visible daemon status block is not evidence that a technical background worker is
running.
