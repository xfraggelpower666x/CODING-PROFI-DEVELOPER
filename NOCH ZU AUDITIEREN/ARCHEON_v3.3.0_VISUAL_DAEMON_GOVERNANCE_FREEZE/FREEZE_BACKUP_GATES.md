# ARCHEON Freeze + Backup Gates — v3.2.0

```text
MODULE_ID = ARCHEON-FREEZE-BACKUP-001
CLEAN_FREEZE = STRICT
ACCEPTED_RISK_FREEZE = EXPLICITLY_LABELED
```

## Critical TODO resolution

The source conflict is resolved into two distinct freeze classes.

### Clean freeze

```text
UNRESOLVED_CRITICAL_BLOCKERS = 0
AUDIT = PASS
REAUDIT_IF_REQUIRED = PASS
READBACK = PASS
```

Only then may status be:

```text
CLEAN_FREEZE
```

### Accepted-risk freeze

An explicit authority waiver may permit a freeze with a still-open critical item
only when doing so does not bypass an integrity, identity, security, or unrecoverable
corruption failure.

Required:

```text
EXPLICIT_AUTHORITY_WAIVER
WAIVED_TODO_ID
WAIVER_REASON
RESIDUAL_RISK
RECOVERY_PATH
STATUS = FREEZE_WITH_ACCEPTED_RISK
AUDIT_STATUS = PASS_WITH_NOTES
```

It must never be rendered as a clean PASS.

## Backup completeness

A canonical systemsicherung includes, as applicable:

```text
CURRENT_CANONICAL_STATE
CURRENT_TODO_AND_WORKSTATE_CONTRACT
CURRENT_REHYDRATION_STATE
AUDIT_RESULTS
REPAIR_AND_REAUDIT_RESULTS
MANIFEST
INTERNAL_HASHES
EMERGENCY_RECOVERY
PRE_CHANGE_BACKUP
READBACK_REPORT
```

When an external persisted write is requested and supported:

```text
WRITE
-> READBACK
-> VERIFY
```

A local artifact does not become externally persisted merely because it exists.
