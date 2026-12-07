# ARCHEON Fixed Open Frame + Cell Text Width Rules — v3.2.0

## 1. Canonical divider geometry

The canonical horizontal divider remains exactly:

```text
╠═════════════════════════════════════════════════════════════
```

Rules:

```text
DIVIDER_COLUMNS = 62
DIVIDER_LEAD_GLYPH = 1
DIVIDER_HORIZONTAL_RUN = 61 × ═
RIGHT_BORDER = OFF
LEFT_CONTENT_PREFIX = "║ "
LEFT_CONTENT_PREFIX_COLUMNS = 2
```

The divider length is a visual style constant. Because ARCHEON uses an OPEN-RIGHT frame,
the divider length is NOT the hard text-wrap boundary.

## 2. Canonical maximum cell text length

The canonical maximum text payload on one content line is defined by this exact reference:

```text
ARCHEON ist eine systemunabhängige adaptive Meta-Schicht für neue und bestehende Chats.
```

Measured as ordinary visible single-width text:

```text
MAX_CELL_TEXT_CHARACTERS = 85
CONTENT_PREFIX = "║ "
MAX_RENDERED_LINE_CHARACTERS = 87
```

The 85-character value applies to the text AFTER the `║ ` prefix.

This is the hard maximum for normal cell prose.

## 3. Automatic word wrap

Normal prose MUST wrap at the last safe word boundary before the 85-character
payload limit would be exceeded.

```text
HARD_TEXT_LIMIT = 85 visible characters after prefix
WRAP_MODE = WORD_BOUNDARY
CONTINUATION_PREFIX = "║ "
```

Every continuation line starts exactly with:

```text
║ <continued text>
```

No continuation line may begin with bare text.

## 4. 3–5 character safety rule

The existing visual breathing-room rule is retained as a preferred SOFT wrap target:

```text
SOFT_SAFETY_MARGIN_MIN = 3
SOFT_SAFETY_MARGIN_DEFAULT = 4
SOFT_SAFETY_MARGIN_MAX = 5
PREFERRED_TEXT_TARGET = 80..82 characters
DEFAULT_PREFERRED_TEXT_TARGET = 81 characters
HARD_TEXT_LIMIT = 85 characters
```

Behavior:

1. Prefer a natural word break at 80–82 characters.
2. If that would create an awkward or very short continuation, the line may continue.
3. A normal prose line MUST NOT exceed 85 text characters after `║ `.
4. The exact 85-character reference sentence is valid as a single maximum-length line.

## 5. Unicode / emoji width

For ordinary text, measure visible display characters. Emoji and full-width glyphs
must be evaluated by visible display width where supported.

The renderer must never use byte length as the wrapping basis.

## 6. Long integrity-sensitive tokens

Hashes, IDs, paths, commands, or similar integrity-sensitive tokens should remain intact
when possible. They may be placed on their own `║ ` line.

If a token itself exceeds the hard limit and splitting it would destroy its meaning,
preserve the token and mark the line as an explicit integrity-token exception rather
than silently altering the token.

## 7. Headers and labels

Section headings, status labels, trigger descriptions, purpose text, copyright text,
and normal cell prose all use the same 85-character hard payload limit unless a
shorter semantic layout is explicitly required.

## 8. Canonical examples

Maximum valid single-line payload:

```text
║ ARCHEON ist eine systemunabhängige adaptive Meta-Schicht für neue und bestehende Chats.
```

Wrapped continuation:

```text
║ Dieser Text ist länger als die erlaubte maximale Nutzbreite und wird deshalb
║ an einer passenden Wortgrenze fortgesetzt, ohne den linken Rahmen zu verlieren.
```

The left frame rail is invariant. The right side remains intentionally open.
