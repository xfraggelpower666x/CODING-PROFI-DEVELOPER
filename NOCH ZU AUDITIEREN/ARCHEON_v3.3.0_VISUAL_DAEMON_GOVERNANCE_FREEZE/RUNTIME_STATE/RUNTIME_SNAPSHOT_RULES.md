# ARCHEON Portable Runtime Snapshot Rules — v1.1.0

## Separation

```text
CANONICAL_ARCHEON = SYSTEM_CAPABILITY
RUNTIME_SNAPSHOT = LEARNED_CONTEXT
AUTOMATIC_CORE_PROMOTION = FORBIDDEN
```

## Primary bundle

```text
ARCHEON_RUNTIME_SNAPSHOT/
  RUNTIME_STATE.json
  RUNTIME_STATE_SHA256.txt
  RUNTIME_HANDOFF.md
```

## Creation

```text
COLLECT_RUNTIME_MODEL
-> CLASSIFY_EVIDENCE
-> PRESERVE_UNKNOWN
-> PRESERVE_CONFLICT
-> CAPTURE_TODO_HIERARCHY
-> CAPTURE_COLLECTION_STATE
-> CAPTURE_LAST_VERIFIED_CHECKPOINT
-> VALIDATE_SCHEMA
-> WRITE_RUNTIME_STATE
-> HASH_RUNTIME_STATE
-> WRITE_HANDOFF
-> READBACK
```

## Rehydration

```text
READ_RUNTIME_STATE
-> VALIDATE_SCHEMA
-> VERIFY_HASH
-> VERIFY_ARCHEON_COMPATIBILITY
-> LOAD_AS_BASELINE
-> COMPARE_CURRENT_CHAT
-> REBASE_NEWER_EVIDENCE
-> PRESERVE_CONFLICTS
-> CONTINUE_LEARNING
```

## Version compatibility

```text
SNAPSHOT_ARCHEON_VERSION == CURRENT -> DIRECT_REHYDRATION
SNAPSHOT_ARCHEON_VERSION < CURRENT -> MIGRATE_OR_REBASE
SNAPSHOT_ARCHEON_VERSION > CURRENT -> HOLD
```

## Legacy compatibility

Verified legacy snapshots using `ASMIF_RUNTIME_STATE_V1` may be read through the
dedicated legacy migration contract. They are never rewritten in place.

## Safety

Runtime snapshots must not store raw passwords, secrets, credentials, or tokens.
Target-specific identifiers may exist in runtime state but must not be promoted
into canonical ARCHEON files automatically.
