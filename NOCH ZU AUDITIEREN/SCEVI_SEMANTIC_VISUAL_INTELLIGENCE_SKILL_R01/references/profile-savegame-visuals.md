# Profile & savegame visual intelligence

## Registration card
Collect only requested/minimal details: display name, optional nickname, level, self-described personality, optional age, optional zodiac as entertainment, favorite neon color, en-US/de-DE. Provide preview and request user approval before real saving. Do not require exact birth date or credentials.

## Visual user card
Fields: `user_id` (opaque ID), display name, nickname, self-selected favorite color, language, source, evidence status. The card accent follows favorite color. No automatic identity inference. Do not expose sensitive data in a shared dashboard.

## Snapshot card
Fields: `save_id`, `user_id`, `name`, `created_at` ISO timestamp, `history_message_count`, `complete_history`, `source`, `checksum_status`, `readback_status`, `save_version`. Buttons may be labeled INSPECT / EXPORT / RESTORE only when actual backed actions exist.

## Restore governance
1. Identify and read real snapshot bytes.
2. Match system ID and stable user ID.
3. Validate schema and hashes.
4. Show diff/preview, mark missing history and stale versions.
5. Require explicit restore confirmation where replacing current state.
6. Backup active state first when possible.
7. Restore non-destructively and read back.
8. Mark VERIFIED only after direct readback; else READBACK_PENDING/BLOCKED.

## History honesty
`history.json` contains only messages actually available to the runtime or provided by the user; summarize missing portions and set `complete_history=false`. A written summary is not a verbatim transcript. Never claim cross-chat automatic restoration.
