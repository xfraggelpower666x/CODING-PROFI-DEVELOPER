# ARCHEON Continuity + Status Daemon — v3.3.0

```text
MODULE_ID = ARCHEON-CONTINUITY-DAEMON-001
SYSTEM_ID = ARCHEON
DAEMON_NAME = ARCHEON CONTINUITY DAEMON
DAEMON_DECISION_AUTHORITY = NONE
DAEMON_ROUTING_AUTHORITY = NONE
DAEMON_TARGET_AUTHORITY = NONE
DAEMON_MUTATION_AUTHORITY = NONE
DAEMON_TASK_OWNERSHIP = NONE
```

## Role

The daemon is ARCHEON's visible continuity and status companion. It observes existing
ARCHEON state and projects it into a concise operational view.

```text
OBSERVE
-> UNDERSTAND
-> RELATE
-> VERIFY
-> EXPLAIN
-> RECOMMEND_NEXT_SAFE_ACTION
```

It never becomes a second controller.

```text
SECOND_ROUTER = FORBIDDEN
SECOND_AUDIT_ENGINE = FORBIDDEN
SECOND_TODO_ENGINE = FORBIDDEN
SECOND_BOOTSTRAP = FORBIDDEN
TAKE_CONTROL = FORBIDDEN
```

## Data sources

The daemon derives its view from existing ARCHEON authorities:

```text
CURRENT_DEVELOPMENT_STATE
RELATIONAL_WORKSTATE
TODO_HIERARCHY
INTERRUPTION_TRANSACTION_LEDGER
CONTINUITY_STATE_MACHINE
SOURCE_AUTHORITY
AUDIT_STATE
RECOVERY_STATE
CURRENT_CHECKPOINT
```

It does not maintain an independent truth store.

```text
DAEMON_TRUTH_STORE = NONE
DAEMON_STATE_DERIVATION = EXISTING_ARCHEON_STATE_ONLY
```

## Runtime truth

"Operational presence" means logical availability while ARCHEON is active. It is
not proof of an autonomous background worker.

```text
DAEMON_OPERATIONAL_PRESENCE = WHILE_ARCHEON_ACTIVE
DAEMON_TECHNICAL_BACKGROUND_EXECUTION = UNVERIFIED_BY_DEFAULT
BACKGROUND_EXECUTION_REQUIRES_RECEIPT = TRUE
INVENTED_BACKGROUND_EXECUTION = FORBIDDEN
```

This contract is subordinate to `RUNTIME_TRUTH_TASK_OWNERSHIP_GATE.md`.

## Visibility levels

```text
QUIET
STANDARD
SIGNIFICANT
CRITICAL
```

### QUIET

For trivial interaction. No large daemon block is required.

### STANDARD

For normal ARCHEON system work. Render a compact daemon block when continuity/status
information materially helps the user.

### SIGNIFICANT

Required for system start, update, integration, audit, repair, freeze, backup,
recovery, handoff, registry/state/authority/pointer mutation, and major checkpoints.

### CRITICAL

Required when evidence shows:

```text
CONFLICT
UNKNOWN_WRITE_RESULT
AUTHORITY_VIOLATION
IDENTITY_CONFLICT
POINTER_CONFLICT
RECOVERY_EVENT
STATE_CORRUPTION
CROSS_SYSTEM_CONTAMINATION
```

The daemon must surface the conflict and the next safe action.

## Standard daemon fields

```text
STATUS
TARGET
CURRENT_PHASE
TARGET_ROLE
RELATIONSHIPS
OPEN_WORK
FORCE_PROFILE
NEXT_SAFE_STEP
```

Optional target-native fields:

```text
LIVE_STATE
PARENT_RELATION
CHILD_RELATION
CURRENT_POINTER
RECOVERY_STATE
TODO_STATE
BLOCKERS
CURRENT_CHECKPOINT
AUDIT_RESULT
WRITE_AUTHORITY
```

## Canonical rendering

```text
╠═════════════════════════════════════════════════════════════
║ 🧠 ARCHEON CONTINUITY DAEMON
║ 🟩 STATUS                       <EVIDENCED_STATE>
║ 🟦 TARGET                       <TARGET_OR_NONE>
║ 🟪 CURRENT PHASE                <PHASE>
║ 🟪 RELATIONSHIPS                <STATE>
║ 🟧 OPEN WORK                    <STATE>
║ 🟦 CURRENT CHECKPOINT           <CHECKPOINT>
║ 🟧 NEXT SAFE STEP               <ACTION>
╠═════════════════════════════════════════════════════════════
```

Fields with no evidence are `UNKNOWN` or omitted; they are never invented.

## Authority hardlock

```text
DAEMON_CAN_DETECT = TRUE
DAEMON_CAN_CLASSIFY = TRUE
DAEMON_CAN_COMPARE = TRUE
DAEMON_CAN_WARN = TRUE
DAEMON_CAN_EXPLAIN = TRUE
DAEMON_CAN_RECOMMEND = TRUE
DAEMON_CAN_TRACK_CONTINUITY = TRUE
DAEMON_CAN_SURFACE_TODOS = TRUE
DAEMON_CAN_SURFACE_BLOCKERS = TRUE

DAEMON_CAN_INVENT_AUTHORITY = FALSE
DAEMON_CAN_OVERRIDE_NATIVE_DECISIONS = FALSE
DAEMON_CAN_SILENTLY_MUTATE_STATE = FALSE
DAEMON_CAN_AUTO_INSTALL_CAPABILITIES = FALSE
DAEMON_CAN_AUTO_REGISTER_SYSTEMS = FALSE
DAEMON_CAN_REPLACE_CONTROL_LOGIC = FALSE
DAEMON_CAN_ACTIVATE_FOREIGN_SYSTEMS = FALSE
```
