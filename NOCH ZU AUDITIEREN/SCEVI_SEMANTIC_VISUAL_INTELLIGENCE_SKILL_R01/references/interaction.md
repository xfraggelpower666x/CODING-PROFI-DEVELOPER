# Interactive guidance & actions

## Principles
- Controls must perform the action advertised. Do not present static text as a real button.
- Use a native chat action only on click or submit; never silently issue requests.
- A selected mode or color in a rendered answer is temporary UI state unless a real save occurs.
- Do not submit secrets through suggestions, URL query strings, or fictional hacker games.
- Keep free response always available; use native text input when supported, or chat composer fallback.

## Navigation example
`SCEVI DASHBOARD`, `SCEVI HELP`, `SCEVI AUDIT`, `SCEVI VISUAL`, `SCEVI SAVEGAME MONITOR`.
Suggest one action best matched to intent; provide other reasonable paths. For roleplay, choose friendly, serious, chaos. For savegame, choose inspect, export, restore only if files exist.

## DE/EN routing
Menu labels translate, while JSON keys, IDs, URLs, hashes, timezone identifiers and file names remain exact. User-authored original content is not silently rewritten.

## Clock requirements
Berlin = IANA `Europe/Berlin`; Chicago = `America/Chicago`; automatically handle DST via appropriate runtime. Do not print fictitious live seconds. If only a snapshot, mark its retrieval timestamp.
