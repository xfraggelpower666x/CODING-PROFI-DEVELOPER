# CHANGELOG

## v1.0.0 — 2026-09-04

### Added

- Integrated Code Reviewer Audit + Repair Agent prompt.
- Severity and priority model.
- Line-reference fallback when line numbers are absent.
- Minimal-invasive repair policy.
- Secret redaction and credential-safety rules.
- Extended security checklist.
- Performance and resource-review checklist.
- Structured review dashboard and scoring table.
- Integration → Audit → Repair → Re-Audit → Freeze → Systemsicherung workflow.
- Freeze state, backup markdown, manifest, SHA256 checksum inventory, and file inventory.

### Preserved

- Original Expert AI Code Reviewer prompt and its core review categories.

### Fixed

- Under-specified patch behavior.
- Missing severity classification.
- Missing no-invented-line-number fallback.
- Missing explicit secret handling.
- Missing artifact/backup readiness.
