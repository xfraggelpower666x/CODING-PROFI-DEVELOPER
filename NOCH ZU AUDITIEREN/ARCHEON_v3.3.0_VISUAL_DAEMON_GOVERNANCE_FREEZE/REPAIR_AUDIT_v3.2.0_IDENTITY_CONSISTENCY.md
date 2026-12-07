# ARCHEON v3.2.0 — Pre-Publication Identity Consistency Repair

STATUS = PASS
DATE = 2026-08-18

## Defects repaired
- stale pre-repair core version metadata synchronized to `3.2.0`;
- stale pre-repair long-name token replaced by the canonical ARCHEON full name;
- stale startup/open-frame display wording synchronized;
- legacy migration chronology corrected so v3.0.0 remains first canonical ARCHEON baseline;
- golden recovery regenerated from repaired canonical identity content;
- all internal SHA-256 tables regenerated.

## Hard gates
CANONICAL_IDENTITY_CROSSCHECK = PASS
STALE_LONG_NAME_SCAN = ZERO
STALE_CORE_VERSION_SCAN = ZERO
GOLDEN_RECOVERY_CRC = PASS
GOLDEN_RECOVERY_INTERNAL_SHA = PASS
OUTER_INTERNAL_SHA = PASS
ZIP_CRC = PASS
