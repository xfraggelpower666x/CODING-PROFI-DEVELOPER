# ARCHEON Capability Status Block Rules — v3.2.0

## Canonical capability status block

This block is mandatory in the ARCHEON startup presentation and MUST NOT be removed
by later layout, startup, audit, learning, or presentation revisions.

```text
╔═════════════════════════════════════════════════════════════
║ 🔵 VISUAL + PERCENT CORE
║ 🟦🟦🟦🟦🟦🟦🟦  🟪🟪🟪🟪🟪🟪🟪  🟩🟩🟩🟩🟩🟩
║ 100% │ ✅ RETAINED
║
║ 🟢 CONTEXT LEARNING
║ 🟩🟩🟩🟩🟩🟩🟩  🟨🟨🟨🟨🟨🟨🟨  🟦🟦🟦🟦🟦🟦
║ 100% │ ✅ ENABLED
║
║ 🟣 RELATIONSHIP LEARNING
║ 🟪🟪🟪🟪🟪🟪🟪  🟥🟥🟥🟥🟥🟥🟥  🟦🟦🟦🟦🟦🟦
║ 100% │ ✅ ENABLED
║
║ 🔴 AUDIT LEARNING
║ 🟥🟥🟥🟥🟥🟥🟥  🟨🟨🟨🟨🟨🟨🟨  🟩🟩🟩🟩🟩🟩
║ 100% │ ✅ ENABLED
║
║ 🟠 DEVELOPMENT LEARNING
║ 🟫🟫🟫🟫🟫🟫🟫  🟧🟧🟧🟧🟧🟧🟧  🟪🟪🟪🟪🟪🟪
║ 100% │ ✅ ENABLED
╚═════════════════════════════════════════════════════════════
```

Rules:

```text
CORE_AREA_COUNT = 5
SEGMENTS_PER_METRIC = 20
COLORS_PER_METRIC = 3
SEGMENT_DISTRIBUTION = 7 + 7 + 6
CAPABILITY_BLOCK = REQUIRED
AREA_COLOR_IDENTITY = REQUIRED
SILENT_OMISSION = FORBIDDEN
SILENT_SINGLE_COLOR_FALLBACK = FORBIDDEN
```

The block is informational about ARCHEON's five canonical enabled capability areas.

It appears:
1. after the 3–5 sentence ARCHEON purpose cell;
2. before copyright.

Percentage occupancy and partial-bar behavior are defined in
`PERCENT_CALCULATION_RULES.md` and `VISUAL_COLOR_RULES.md`.

Future revisions must preserve the five areas and their visual distinction unless
the user explicitly changes the canonical design.
