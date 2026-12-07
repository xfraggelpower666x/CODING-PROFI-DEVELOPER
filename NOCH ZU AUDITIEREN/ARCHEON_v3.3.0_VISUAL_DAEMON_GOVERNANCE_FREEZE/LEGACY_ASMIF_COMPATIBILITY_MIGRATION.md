# ARCHEON Legacy ASMIF Compatibility and Migration — v3.2.0

## Purpose

ARCHEON is the canonical successor identity of the final ASMIF v2.9.0 legacy line; v3.2.0 is the current canonical ARCHEON baseline.

ASMIF remains a legacy alias so older freezes, runtime snapshots, handoffs,
bootstrap references, and trigger language can be recognized and migrated.

## Identity mapping

```text
ASMIF -> ARCHEON
ASMIF SYSTEM_ID -> ARCHEON SYSTEM_ID
ASMIF v2.9.0 -> final legacy baseline
ARCHEON v3.0.0 -> first canonical ARCHEON baseline
ARCHEON v3.1.0 -> causal TODO hierarchy + collection baseline
ARCHEON v3.2.0 -> current production continuity baseline
```

## Trigger aliases

Legacy trigger input is accepted as an alias:

```text
ASMIF START -> ARCHEON START
ASMIF STATUS -> ARCHEON STATUS
ASMIF AUDIT -> ARCHEON AUDIT
ASMIF UPDATE -> ARCHEON UPDATE
```

The rendered canonical identity after alias routing is always ARCHEON.

## Identifier migration

```text
ASMIF-BOOTSTRAP-ROOT-001 -> ARCHEON-BOOTSTRAP-ROOT-001
ASMIF-STATE-2.9.0 -> ARCHEON-STATE-3.2.0
ASMIF-REHYDRATION-001 -> ARCHEON-REHYDRATION-001
ASMIF-EMERGENCY-HEALING-001 -> ARCHEON-EMERGENCY-HEALING-001
ASMIF-TODO-CAUSAL-PORT-001 -> ARCHEON-TODO-CAUSAL-PORT-001
ASMIF-INTAKE-UTILITY-001 -> ARCHEON-INTAKE-UTILITY-001
ASMIF-DUAL-UTILITY-001 -> ARCHEON-DUAL-UTILITY-001
ASMIF-SELF-EVOLUTION-001 -> ARCHEON-SELF-EVOLUTION-001
```

## Runtime snapshot migration

Accepted formats:

```text
PRIMARY = ARCHEON_RUNTIME_STATE_V1
LEGACY_ACCEPTED = ASMIF_RUNTIME_STATE_V1
```

Legacy snapshot migration:

```text
VERIFY_LEGACY_SNAPSHOT
-> VERIFY_LEGACY_HASH
-> VERIFY_LEGACY_SCHEMA
-> MAP_LEGACY_IDENTIFIERS
-> PRESERVE_RUNTIME_EVIDENCE
-> PRESERVE_CONFLICTS
-> WRITE_RUNTIME_MODEL_AS_ARCHEON
-> REBASE_CURRENT_CHAT
-> AUDIT
```

A legacy snapshot is never rewritten in place.

## Legacy package handling

Older ASMIF freezes remain read-only migration sources.

```text
LEGACY_FREEZE_MUTATION = FORBIDDEN
LEGACY_FREEZE_DELETE = FORBIDDEN
LEGACY_PRIMARY_REACTIVATION = FORBIDDEN
```

## parent child migration requirement

The external parent registry/child identity is not changed by this package.

```text
PARENT_CHILD_MIGRATION_REQUIRED = TRUE
PARENT_CHILD_MIGRATION_EXECUTED_HERE = FALSE
```

The parent-side child migration must be performed by the parent's own controlled
update lifecycle.
