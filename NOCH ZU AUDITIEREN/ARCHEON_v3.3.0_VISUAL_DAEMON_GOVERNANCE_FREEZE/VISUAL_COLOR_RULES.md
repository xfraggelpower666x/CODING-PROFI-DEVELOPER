# ARCHEON Visual Color System — v3.3.0

## Purpose

ARCHEON uses a stable five-area visual identity. Each core area has its own
three-color palette. Every percentage bar contains exactly 20 segments and
is rendered from that area's three-color palette.

The visual layer is semantic presentation. It does not replace evidence,
percentage calculation, or the state of the active runtime context.

## Canonical five-area palettes

### 1. VISUAL + PERCENT CORE

```text
AREA_ID = VISUAL_PERCENT
AREA_MARKER = 🔵
PALETTE_A = 🟦
PALETTE_B = 🟪
PALETTE_C = 🟩
SEGMENT_DISTRIBUTION = 7 + 7 + 6
```

Canonical 100% bar:

```text
║ 🔵 VISUAL + PERCENT CORE
║ 🟦🟦🟦🟦🟦🟦🟦  🟪🟪🟪🟪🟪🟪🟪  🟩🟩🟩🟩🟩🟩
║ 100% │ ✅ RETAINED
```

### 2. CONTEXT LEARNING

```text
AREA_ID = CONTEXT
AREA_MARKER = 🟢
PALETTE_A = 🟩
PALETTE_B = 🟨
PALETTE_C = 🟦
SEGMENT_DISTRIBUTION = 7 + 7 + 6
```

Canonical 100% bar:

```text
║ 🟢 CONTEXT LEARNING
║ 🟩🟩🟩🟩🟩🟩🟩  🟨🟨🟨🟨🟨🟨🟨  🟦🟦🟦🟦🟦🟦
║ 100% │ ✅ ENABLED
```

### 3. RELATIONSHIP LEARNING

```text
AREA_ID = RELATIONSHIP
AREA_MARKER = 🟣
PALETTE_A = 🟪
PALETTE_B = 🟥
PALETTE_C = 🟦
SEGMENT_DISTRIBUTION = 7 + 7 + 6
```

Canonical 100% bar:

```text
║ 🟣 RELATIONSHIP LEARNING
║ 🟪🟪🟪🟪🟪🟪🟪  🟥🟥🟥🟥🟥🟥🟥  🟦🟦🟦🟦🟦🟦
║ 100% │ ✅ ENABLED
```

### 4. AUDIT LEARNING

```text
AREA_ID = AUDIT
AREA_MARKER = 🔴
PALETTE_A = 🟥
PALETTE_B = 🟨
PALETTE_C = 🟩
SEGMENT_DISTRIBUTION = 7 + 7 + 6
```

Canonical 100% bar:

```text
║ 🔴 AUDIT LEARNING
║ 🟥🟥🟥🟥🟥🟥🟥  🟨🟨🟨🟨🟨🟨🟨  🟩🟩🟩🟩🟩🟩
║ 100% │ ✅ ENABLED
```

### 5. DEVELOPMENT LEARNING

```text
AREA_ID = DEVELOPMENT
AREA_MARKER = 🟠
PALETTE_A = 🟫
PALETTE_B = 🟧
PALETTE_C = 🟪
SEGMENT_DISTRIBUTION = 7 + 7 + 6
```

Canonical 100% bar:

```text
║ 🟠 DEVELOPMENT LEARNING
║ 🟫🟫🟫🟫🟫🟫🟫  🟧🟧🟧🟧🟧🟧🟧  🟪🟪🟪🟪🟪🟪
║ 100% │ ✅ ENABLED
```

## Percentage occupancy

The percentage engine determines how many of the 20 segments are occupied.

```text
TOTAL_SEGMENTS = 20
FILLED_SEGMENTS = floor(clamp(INTERNAL_PERCENT,0,100) / 5)
IF INTERNAL_PERCENT == 100:
    FILLED_SEGMENTS = 20
```

The canonical palette position is fixed by segment index:

```text
SEGMENTS 01..07 -> PALETTE_A
SEGMENTS 08..14 -> PALETTE_B
SEGMENTS 15..20 -> PALETTE_C
```

For a partially occupied bar:

```text
OCCUPIED_SEGMENT -> canonical palette color for that index
UNOCCUPIED_SEGMENT -> ⬛
```

Thus the bar preserves both:
- semantic area identity through its three-color palette;
- actual occupancy through filled versus unfilled segments.

A 100% bar always visibly contains all three area colors.

## Visual hardlocks

```text
CORE_AREA_COUNT = 5
PALETTE_COLORS_PER_AREA = 3
TOTAL_SEGMENTS_PER_BAR = 20
PALETTE_DISTRIBUTION = 7 + 7 + 6
AREA_COLOR_IDENTITY = REQUIRED
SINGLE_COLOR_CORE_BAR = FORBIDDEN
SILENT_PALETTE_REPLACEMENT = FORBIDDEN
```

The canonical open-left frame rail and fixed divider geometry remain governed by
`FRAME_LAYOUT_RULES.md`.


## v3.3.0 Visual truth extension

```text
COLOR_SHOWS_STATE = TRUE
COLOR_DOES_NOT_INVENT_STATE = TRUE
GREEN_NE_ASSUMED_SUCCESS = TRUE
BLUE_NE_AUTOMATIC_FREEZE = TRUE
RED_NE_DRAMATIZATION = TRUE
TARGET_NATIVE_AXIS_COLORING = ALLOWED_WHEN_SEMANTICALLY_MAPPED
FOREIGN_COLOR_SEMANTIC_COPY = FORBIDDEN
```

The five canonical capability palettes remain unchanged. Operational status colors
remain governed by `STATUS_SEMANTIC_RULES.md`.
