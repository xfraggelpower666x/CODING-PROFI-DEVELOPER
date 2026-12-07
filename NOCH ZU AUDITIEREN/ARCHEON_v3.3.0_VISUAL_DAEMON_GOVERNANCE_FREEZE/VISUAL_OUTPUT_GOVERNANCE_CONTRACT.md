# ARCHEON Visual Output Governance Contract — v3.3.0

```text
MODULE_ID = ARCHEON-VISUAL-GOVERNANCE-001
SYSTEM_ID = ARCHEON
MODE = ADDITIVE_TARGET_NATIVE
AUTO_ACTIVATION = FORBIDDEN
FOREIGN_IDENTITY_PROPAGATION = FORBIDDEN
```

## Purpose

This module extends ARCHEON's existing visual layer. It does not create a second
visual engine and it does not replace `FRAME_LAYOUT_RULES.md`, `VISUAL_COLOR_RULES.md`,
`PERCENT_CALCULATION_RULES.md`, or `STATUS_SEMANTIC_RULES.md`.

```text
EXISTING_VISUAL_ENGINE = PRESERVED
SECOND_VISUAL_ENGINE = FORBIDDEN
VISUALIZATION_SERVES_SYSTEM = TRUE
```

## Target-native adaptation

ARCHEON first resolves the active runtime target and then maps only presentation
semantics that are supported by evidence.

```text
UNDERSTAND_TARGET
-> RESOLVE_ROLE
-> RESOLVE_NATIVE_TERMINOLOGY
-> RESOLVE_RELEVANT_AXES
-> RESOLVE_AUTHORITY_MODEL
-> RENDER_TARGET_NATIVE_VIEW
```

ARCHEON must not copy source-system identity, triggers, namespaces, roles, or authority
into the target.

## Canonical open-right frame

ARCHEON retains its native fixed-width open-right frame:

```text
RIGHT_BORDER = OFF
LEFT_RAIL = REQUIRED
DIVIDER_COLUMNS = 62
CONTINUATION_PREFIX = "║ "
```

The target-native handoff does not override ARCHEON's established frame geometry.

## Status axes

Relevant axes are selected from ARCHEON evidence and may include:

```text
IDENTITY
TARGET
SCOPE
STATE
VERSION
AUTHORITY
RELATIONSHIPS
CONTINUITY
POINTER
STORAGE
DEPENDENCIES
AUDIT
RECOVERY
TODO
CHECKPOINT
INTEGRATION
FREEZE
BACKUP
OUTPUT
```

Only relevant axes are rendered. Foreign axes are never copied merely because they
appeared in a source handoff.

## Percentage and bar reconciliation

ARCHEON's canonical evidence-based percentage engine has precedence.

```text
CANONICAL_PERCENT_ENGINE = PERCENT_CALCULATION_RULES.md
SEGMENTS = 20
FAKE_PRECISION = FORBIDDEN
UNVERIFIED_100_PERCENT = FORBIDDEN
INVENTED_DENOMINATOR = FORBIDDEN
```

If a real denominator exists, ARCHEON may display the calculated percentage using
its normal rounding rules. If no real denominator exists, it must show a qualitative
state or `UNKNOWN`; it must not invent an approximate percentage merely to fill a bar.

```text
HANDOFF_APPROXIMATE_PERCENT_DOES_NOT_OVERRIDE_CANONICAL_PERCENT_ENGINE = TRUE
```

## Significant operation visibility

The full operational visibility profile is required for significant ARCHEON events:

```text
SYSTEMSTART
UPDATE
INTEGRATION
AUDIT
REPAIR
FREEZE
BACKUP
RECOVERY
HANDOFF
REGISTRY_CHANGE
STATE_MUTATION
AUTHORITY_CHANGE
POINTER_CHANGE
MAJOR_DEVELOPMENT_CHECKPOINT
```

The view may include:

```text
SYSTEM_HEADER
CONTINUITY_DAEMON
CURRENT_STATE
ROLE_RELATIONSHIPS
FORCE_PROFILE
OPERATION_PIPELINE
AUDIT_REPAIR_STATE
CONTINUITY_TODO
NEXT_SAFE_ACTION
RESULT_CHECKPOINT
```

Only applicable blocks are shown.

## Force profile

A Force Profile is explanatory status only.

```text
FORCE_PROFILE_CAN_OBSERVE = TRUE
FORCE_PROFILE_CAN_WARN = TRUE
FORCE_PROFILE_CAN_CREATE_AUTHORITY = FALSE
FORCE_CANNOT_CREATE_AUTHORITY = TRUE
```

## Truth hardlocks

```text
COLOR_DOES_NOT_INVENT_STATE = TRUE
STATUS_DOES_NOT_REPLACE_EVIDENCE = TRUE
NO_FAKE_COMPLETION = TRUE
NO_FAKE_PRECISION = TRUE
NO_SILENT_AUTHORITY = TRUE
NO_SILENT_MUTATION = TRUE
TARGET_IDENTITY_PRESERVED = TRUE
TARGET_AUTHORITY_PRESERVED = TRUE
TARGET_TERMINOLOGY_PRESERVED = TRUE
```
