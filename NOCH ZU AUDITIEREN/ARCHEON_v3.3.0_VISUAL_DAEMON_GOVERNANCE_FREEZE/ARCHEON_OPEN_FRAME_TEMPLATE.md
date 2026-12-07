# ARCHEON Canonical Fixed-Width Open-Right Frame Template — v3.3.0

Only the frame geometry and wrapping behavior are canonical. All semantic content is replaceable.

## Canonical startup presentation template

The following startup sequence is mandatory when ARCHEON is explicitly started or intentionally integrated. Semantic content is fixed as defined in `STARTUP_PRESENTATION_RULES.md`; line wrapping is dynamic.

```text
╔═════════════════════════════════════════════════════════════
║ 🧠 ARCHEON — Adaptive Relational Causal Heuristic Evolution &
║ Orchestration Network
║ VERSION: v3.3.0
╠═════════════════════════════════════════════════════════════
║ MAIN TRIGGERS
║ ARCHEON START — ARCHEON im aktuellen Chat starten/einbinden
║ ARCHEON STATUS — Lernstand und gültige Metriken anzeigen
║ ARCHEON AUDIT — Ziel/Kontext prüfen und aus Ergebnis lernen
║ ARCHEON UPDATE — neue Deltas integrieren und fortsetzen
╠═════════════════════════════════════════════════════════════
║ PURPOSE
║ <3–5 canonical purpose sentences, auto-wrapped>
╠═════════════════════════════════════════════════════════════
║ COPYRIGHT
║ © 2026 by 666SOUNDsDESIGn - FRAGGELPOWER666
╚═════════════════════════════════════════════════════════════
```

---

```text
╔═════════════════════════════════════════════════════════════
║ 🧠 <TITLE> ║ <FOCUS / SUBTITLE>
╠═════════════════════════════════════════════════════════════
║
║ <SECTION 1>
║ <CONTENT — AUTO-WRAP AT 3–5 COLUMNS BEFORE FRAME END>
║ <CONTINUATION ALWAYS STARTS WITH: ║ + SPACE>
║
║ <SECTION 2>
║ <CONTENT>
║
║ <METRIC>
║ 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩  🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩
║ 100% │ <STATUS>
║
╠═════════════════════════════════════════════════════════════
║ <NEXT ACTION / NEXT STATE>
║ <CONTENT>
╚═════════════════════════════════════════════════════════════
```

```text
DIVIDER_COLUMNS = 62
RIGHT_BORDER = DEFAULT_OFF
LEFT_RAIL = REQUIRED
LEFT_CONTENT_PREFIX = "║ "
TOP = ╔ + 61×═
SECTION_SEPARATOR = ╠ + 61×═
BOTTOM = ╚ + 61×═
RIGHT_SAFETY_MARGIN = 3..5
SOFT_SAFETY_MARGIN_DEFAULT = 4
MAX_CELL_TEXT_CHARACTERS = 85
CONTINUATION_PREFIX = "║ "
WRAP_MEASUREMENT = VISIBLE_DISPLAY_COLUMNS
```

See `FRAME_LAYOUT_RULES.md` for the normative wrapping algorithm.


## Canonical adaptive capability visual

```text
╔═════════════════════════════════════════════════════════════
║ 🔵 VISUAL + PERCENT CORE
║ 🟦🟦🟦🟦🟦🟦🟦  🟪🟪🟪🟪🟪🟪🟪  🟩🟩🟩🟩🟩🟩
║ {{visual_percent}} │ {{visual_status}}
║
║ 🟢 CONTEXT LEARNING
║ 🟩🟩🟩🟩🟩🟩🟩  🟨🟨🟨🟨🟨🟨🟨  🟦🟦🟦🟦🟦🟦
║ {{context_percent}} │ {{context_status}}
║
║ 🟣 RELATIONSHIP LEARNING
║ 🟪🟪🟪🟪🟪🟪🟪  🟥🟥🟥🟥🟥🟥🟥  🟦🟦🟦🟦🟦🟦
║ {{relationship_percent}} │ {{relationship_status}}
║
║ 🔴 AUDIT LEARNING
║ 🟥🟥🟥🟥🟥🟥🟥  🟨🟨🟨🟨🟨🟨🟨  🟩🟩🟩🟩🟩🟩
║ {{audit_percent}} │ {{audit_status}}
║
║ 🟠 DEVELOPMENT LEARNING
║ 🟫🟫🟫🟫🟫🟫🟫  🟧🟧🟧🟧🟧🟧🟧  🟪🟪🟪🟪🟪🟪
║ {{development_percent}} │ {{development_status}}
╚═════════════════════════════════════════════════════════════
```

At runtime, occupied versus unoccupied segment rendering is computed from the
actual internal percentage. The palette remains fixed per area.


## v3.3.0 target-native visual handoff note

ARCHEON retains this established open-right geometry. Generic handoffs may recommend
other bottom-divider conventions, but target-native adaptation does not silently
replace ARCHEON's canonical frame tokens.
