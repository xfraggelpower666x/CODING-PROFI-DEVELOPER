# ARCHEON Content Isolation Rules — v3.2.0

## Purpose

This rule set keeps the frozen ARCHEON package self-contained and system-neutral.

## Hardlock

No external system identifier, project name, namespace, product-specific rule, host-specific name, or historical foreign-system reference may be stored in ARCHEON package content.

The prohibition applies to every internal artifact, including:

- core documents
- manifests
- changelogs
- examples
- templates
- comments
- migration notes
- handoffs
- historical sections
- test fixtures stored inside the package

The canonical creator/copyright attribution is explicitly allowed and is not treated as a foreign system identifier.

## Runtime boundary

ARCHEON may analyze user-provided runtime content from the active chat. Runtime names and project terms remain contextual evidence only. They must not be copied into the frozen ARCHEON framework as hardcoded package content unless the user explicitly creates a separate project-specific derivative outside the canonical ARCHEON freeze.

```text
PACKAGE_IDENTITY = ARCHEON_ONLY
PACKAGE_FOREIGN_IDENTIFIERS = 0_REQUIRED
PACKAGE_FOREIGN_HISTORY = 0_REQUIRED
CREATOR_ATTRIBUTION = ALLOWED
RUNTIME_CONTEXT = CONTEXT_ONLY
CANONICAL_FREEZE_CONTAMINATION = FORBIDDEN
```

## Freeze gate

Before a canonical ARCHEON freeze, scan every textual package file for non-ARCHEON system/project identifiers. Any detected foreign identifier blocks the freeze until removed or quarantined outside the canonical package.


## Adaptive runtime exception boundary

Adaptive alignment does not weaken package isolation.

ARCHEON may learn target names, identifiers, terminology, relationships, and metrics
during runtime. These are permitted only in runtime state and outputs for the active
context.

```text
RUNTIME_TARGET_DATA = ALLOWED
CANONICAL_TARGET_DATA = FORBIDDEN
RUNTIME_RELATION_GRAPH = ALLOWED
CANONICAL_FOREIGN_RELATION_GRAPH = FORBIDDEN
RUNTIME_VISUAL_LABEL_ADAPTATION = ALLOWED
CANONICAL_FOREIGN_LABEL_PERSISTENCE = FORBIDDEN
```


## Bootstrap/runtime separation — v3.2.0

```text
CANONICAL_BOOTSTRAP_TARGET_IDENTIFIERS = FORBIDDEN
RUNTIME_SNAPSHOT_TARGET_IDENTIFIERS = ALLOWED
AUTOMATIC_RUNTIME_TO_CORE_PROMOTION = FORBIDDEN
BOOTSTRAP_MUST_NOT_LEARN_CANONICAL_FOREIGN_HISTORY = TRUE
```

Portable runtime state is stored under the dedicated `RUNTIME_STATE` contract and
is not canonical package identity.


## v3.2.0 Emergency healing isolation

The golden recovery bundle contains only canonical ARCHEON recovery files.

```text
GOLDEN_RECOVERY_FOREIGN_IDENTIFIER = FORBIDDEN
GOLDEN_RECOVERY_RUNTIME_TARGET_DATA = FORBIDDEN
RUNTIME_SNAPSHOT_IN_GOLDEN_RECOVERY = FORBIDDEN
```

Runtime state is preserved and reattached separately after canonical healing.


## v3.2.0 external-source integration rule

External source names, project identities, visual registries, and host-specific
identifiers are not copied into canonical ARCHEON modules.

Only generic evidence-backed capabilities may be integrated.
