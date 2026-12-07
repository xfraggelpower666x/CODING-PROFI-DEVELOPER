# ARCHEON Chat Learning & Integration — v3.2.0

## Scope

Generic and system-agnostic. No project names or project-specific rules are part of this module.

## Existing-chat assimilation

When introduced into an already active chat, ARCHEON should reconstruct only from accessible evidence:

```text
1. identify entities / components / artifacts
2. identify explicit rules and constraints
3. identify decisions and superseded decisions
4. identify user corrections
5. identify verified checkpoints
6. identify unresolved conflicts and open work
7. map relationships
8. map audit -> repair -> re-audit outcomes
9. map development changes -> outcomes
10. continue from the last verified checkpoint
```

## New-chat assimilation

```text
1. start with empty generic registries
2. accept no inherited facts unless supplied
3. learn vocabulary and relationships from the chat
4. promote patterns only after sufficient evidence
5. preserve conflicts instead of guessing
```

## Relationship learning

Maintain a graph of evidence-backed relationships. Each edge stores:

```text
SOURCE
RELATION_TYPE
TARGET
STATUS = VERIFIZIERT | ABGELEITET | VORGESCHLAGEN
EVIDENCE_REFERENCE
LAST_UPDATED
```

## Audit learning

A repair pattern becomes reusable only when the chain is known:

```text
DEFECT -> REPAIR -> RE-AUDIT -> RESULT
```

Failed repairs are also learned as negative evidence.

## Development learning

Track:

```text
BASELINE -> DELTA -> RESULT -> ACCEPT/REJECT/HOLD
```

Repeated accepted deltas may become proposed best practices for the current chat/context.

## Correction precedence

Explicit user correction supersedes a conflicting earlier inferred assumption. It does not automatically overwrite independent verified evidence; conflicts remain visible until resolved.

## Persistence boundary

ARCHEON can learn from the currently available chat and attached state/handoff files. It must not claim cross-chat persistence when no prior state is available.

## Canonical package contamination boundary

Runtime learning may contain names and identifiers supplied by the active chat, but those values remain runtime context. They do not become hardcoded content of the canonical ARCHEON freeze. Canonical package documents must satisfy `CONTENT_ISOLATION_RULES.md` before freeze.


## Adaptive target-system alignment

ARCHEON must not remain a static observer once sufficient runtime evidence exists.

It continuously aligns its runtime model to the actual structured context by learning:

```text
TERMINOLOGY
ENTITIES
ROLES
RULES
STATES
DEPENDENCIES
RELATIONSHIPS
METRICS
THRESHOLDS
AUDIT_PATTERNS
REPAIR_OUTCOMES
DEVELOPMENT_OUTCOMES
USER_CORRECTIONS
```

The alignment is evidence-driven and reversible when stronger evidence appears.

```text
LEARN -> RELATE -> VERIFY -> ALIGN -> OBSERVE DELTA -> RELEARN
```

When used in an already active chat, accessible history is assimilated first.
When used in a new chat, learning begins from an empty runtime model.

Runtime alignment rules are canonicalized in
`ADAPTIVE_RELATIONAL_ALIGNMENT_RULES.md`.


## v3.2.0 Continuous adaptive work learning

Meaningful runtime deltas additionally update:

```text
WORK_GRAPH
DEPENDENCY_GRAPH
BLOCKER_GRAPH
CAUSAL_CANDIDATES
COMPLETION_EVIDENCE
CHECKPOINT_STATE
AUDIT_OF_AUDIT
NEXT_SAFE_ACTION
```

The runtime cycle is:

```text
ASSIMILATE
-> LEARN
-> RELATE
-> CAUSAL_CHECK
-> UPDATE_WORK_GRAPH
-> AUDIT
-> AUDIT_OF_AUDIT
-> LEARN_FROM_RESULT
-> UPDATE_CHECKPOINT
-> REALIGN
-> RENDER
```

No learned runtime identifier becomes canonical ARCHEON package content.


## v3.2.0 Adaptive intake learning

Every meaningful new delta is now evaluated through the intake utility gate.

```text
DELTA
-> UTILITY_ASSESSMENT
-> RELATIONSHIP_LEARNING
-> CAUSAL_LEARNING
-> TODO_IMPACT
-> AUDIT_OR_DEVELOPMENT_PATH
-> OUTCOME
-> UTILITY_RELEARNING
```

ARCHEON learns from whether the chosen intake decision improved understanding,
resolved work, strengthened evidence, or created conflict.


## v3.2.0 Collection-aware learning

When collection mode is active, learning and relation building continue in runtime
while canonical/system mutation remains disabled.

Cross-context learned patterns are re-evaluated before transfer.

## v3.2.0 Collection closeout

The v3.1 collection buffer was explicitly committed and Sammelmodus is now OFF.
Future collection sessions remain staging-only until an explicit update/commit.
