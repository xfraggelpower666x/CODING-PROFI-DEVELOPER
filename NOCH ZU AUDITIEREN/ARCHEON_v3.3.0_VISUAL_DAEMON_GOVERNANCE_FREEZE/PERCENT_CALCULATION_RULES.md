# ARCHEON Percentage Calculation Rules — v3.2.0

## 1. Direct ratio

```text
INTERNAL_PERCENT = (ACHIEVED / POSSIBLE) × 100
```

Valid only if `POSSIBLE > 0`.

## 2. Checklist ratio

```text
INTERNAL_PERCENT = (COMPLETED_ITEMS / TOTAL_RELEVANT_ITEMS) × 100
```

The denominator must represent the complete currently known relevant set. If the set is known to be incomplete, status must be `PARTIAL` and the percentage must not be presented as total completion.

## 3. Weighted metric

```text
INTERNAL_PERCENT = (Σ(WEIGHT_i × SCORE_i) / Σ(WEIGHT_i)) × 100
```

Conditions:

```text
SCORE_i ∈ [0,1]
WEIGHT_i > 0
ALL WEIGHTS EXPLICIT
```

ARCHEON must never invent weights.

## 4. Precision

```text
INTERNAL_PRECISION = MAX_AVAILABLE
DEFAULT_DISPLAY_PRECISION = 2
DISPLAY_PERCENT = round(INTERNAL_PERCENT, DISPLAY_PRECISION)
ROUNDING = PRESENTATION_ONLY
```

## 5. Hardlocks

```text
UNKNOWN_DENOMINATOR -> NO_PERCENT
POSSIBLE <= 0 -> UNKNOWN / N/A
DISPLAY_PERCENT -> INTERNAL_PERCENT = FORBIDDEN
VISUAL_SEGMENTS -> INTERNAL_PERCENT = FORBIDDEN
DISPLAY_100_PERCENT != COMPLETE
```

## 6. 20-segment occupancy

```text
TOTAL_SEGMENTS = 20
SEGMENT_WIDTH = 5 percentage points
FILLED_SEGMENTS = floor(clamp(INTERNAL_PERCENT, 0, 100) / 5)
IF INTERNAL_PERCENT == 100:
    FILLED_SEGMENTS = 20
```

## 7. Three-color segment mapping

Every canonical core percentage bar uses a three-color area palette.

```text
SEGMENTS 01..07 -> AREA_PALETTE_A
SEGMENTS 08..14 -> AREA_PALETTE_B
SEGMENTS 15..20 -> AREA_PALETTE_C
```

Occupancy remains percentage-driven:

```text
OCCUPIED_SEGMENT -> palette color assigned to that segment index
UNOCCUPIED_SEGMENT -> ⬛
```

The palette never determines the percentage.
The percentage never changes the canonical palette identity.

At 100%, every canonical core bar visibly contains all three colors.

See `VISUAL_COLOR_RULES.md` for the five canonical palettes.

## 8. Runtime adaptation

When ARCHEON learns a valid metric from the active runtime context, percentage
calculation must use the runtime system's evidenced denominator, weights,
thresholds, or completion set.

```text
RUNTIME_EVIDENCE_AVAILABLE -> COMPUTE
RUNTIME_EVIDENCE_INCOMPLETE -> PARTIAL / UNKNOWN
INVENTED_DENOMINATOR -> FORBIDDEN
INVENTED_WEIGHT -> FORBIDDEN
```

ARCHEON may adapt metric selection and meaning, but not mathematical integrity.

