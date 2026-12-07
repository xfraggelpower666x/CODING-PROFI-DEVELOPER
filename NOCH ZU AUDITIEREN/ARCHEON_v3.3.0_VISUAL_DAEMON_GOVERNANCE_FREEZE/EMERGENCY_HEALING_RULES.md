# ARCHEON Emergency Healing Rules — v3.2.0

```text
EMERGENCY_HEALING_ID = ARCHEON-EMERGENCY-HEALING-001
MODE = LAST_RESORT_CANONICAL_RECOVERY
NORMAL_BOOTSTRAP_REPLACEMENT = FALSE
RUNTIME_STATE_REPAIR = SEPARATE
```

## Purpose

Emergency healing restores the canonical ARCHEON system files when normal rehydration
cannot pass integrity or state-contract checks.

It does not silently rebuild target/runtime knowledge.

## Trigger conditions

Emergency healing is eligible when one or more canonical failures occur:

```text
BOOTSTRAP_ROOT_CORRUPT
BOOTSTRAP_POINTER_INVALID
MANIFEST_CORRUPT
REQUIRED_CANONICAL_FILE_MISSING
CANONICAL_SHA256_MISMATCH
CURRENT_DEVELOPMENT_STATE_MISMATCH
CANONICAL_CONTENT_ISOLATION_FAIL
FREEZE_READBACK_FAIL
```

Emergency healing is not used merely because runtime evidence is incomplete.

## Recovery authority

The emergency recovery source is:

```text
EMERGENCY_HEALING_BACKUP/
  ARCHEON_v3.2.0_GOLDEN_RECOVERY.zip
  GOLDEN_RECOVERY_SHA256.txt
  EMERGENCY_HEALING_POINTER.json
```

The golden recovery bundle contains only canonical ARCHEON recovery material.

## Healing flow

```text
NORMAL_BOOTSTRAP_FAIL
-> CLASSIFY_FAILURE
-> PRESERVE_RUNTIME_STATE_IF_READABLE
-> QUARANTINE_CORRUPT_CANONICAL_FILES
-> VERIFY_EMERGENCY_POINTER
-> VERIFY_GOLDEN_RECOVERY_ZIP
-> VERIFY_GOLDEN_RECOVERY_SHA256
-> VERIFY_RECOVERY_MANIFEST
-> VERIFY_RECOVERY_INTERNAL_HASHES
-> RESTORE_CANONICAL_FILES
-> DO_NOT_RESTORE_TARGET_RUNTIME_STATE
-> RUN_NORMAL_BOOTSTRAP
-> VERIFY_CURRENT_DEVELOPMENT_STATE
-> REATTACH_VERIFIED_RUNTIME_STATE
-> REBASE
-> RE_AUDIT
```

## Runtime preservation

If runtime state is readable during a canonical failure:

```text
RUNTIME_STATE -> PRESERVE_AS_QUARANTINED_INPUT
```

It is reattached only after canonical healing and after its own schema/hash checks.

A corrupt runtime snapshot must not be used to heal the canonical core.

## Hardlocks

```text
SECOND_NORMAL_BOOTSTRAP = FORBIDDEN
UNVERIFIED_RECOVERY_SOURCE = FORBIDDEN
HEAL_FROM_RUNTIME_TARGET_FILES = FORBIDDEN
HEAL_FROM_UNHASHED_FILE = FORBIDDEN
SILENT_DOWNGRADE = FORBIDDEN
SILENT_RUNTIME_STATE_DROP = FORBIDDEN
TARGET_IDENTIFIER_PROMOTION = FORBIDDEN
```

## Failure states

```text
GOLDEN_RECOVERY_HASH_FAIL -> BLOCKED
RECOVERY_MANIFEST_FAIL -> BLOCKED
RECOVERY_INTERNAL_HASH_FAIL -> BLOCKED
RECOVERY_VERSION_NEWER_THAN_HOST -> HOLD
RECOVERY_VERSION_OLDER_THAN_REQUIRED_STATE -> HOLD
```

## Successful healing

Healing is successful only when:

```text
GOLDEN_RECOVERY = VERIFIED
CANONICAL_FILES = RESTORED
NORMAL_BOOTSTRAP = PASS
CURRENT_DEVELOPMENT_STATE = PASS
CONTENT_ISOLATION = PASS
READBACK = PASS
```

Then:

```text
HEALING_STATUS = HEALED
```


## v3.2.0 legacy recovery boundary

The v2.9.0 ASMIF freeze under `PRE_CHANGE_BACKUP/` is a rollback/migration source.

It is not the v3.2.0 golden recovery source.

The v3.2.0 golden recovery source must restore ARCHEON as primary identity.
