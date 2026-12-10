# CODING PROFI 0.92.0 — mechanical regression evidence

Date: 2026-12-10. Tested candidate: dcecd7d46abf717686397cf402f3e6da7c2585af720b9ea23b42bcb3a3ffbcbf.
Scope: isolated local copies of six directly read GitHub files. Python 3.13.5; Git 2.47.3. No external dependencies installed; no third-party example executed. Repeated run performed for direct durable evidence because earlier stdout was not available as a persisted receipt.

## Source identity

Git SHA-256 blob hash (header `blob <byte-count>\0` plus exact bytes), not plain file SHA-256. All six matched connector blob IDs:

| Path | Git blob SHA-256 |
|---|---|
| skills/sceeri-coding-profi-livecircle/scripts/checkpoint_review.py | 3e27b16f092ba83c3ac353b718ddb4b174a938da6cc5db522d2b0f20a3f053cc |
| skills/sceeri-coding-profi-livecircle/tests/test_git_rehydration.py | 7f444087b9f7dd576e692b2987e5af93bef1f274ab73c80cee8f90dfe365f856 |
| skills/sceeri-evidence/scripts/acceptance_ledger.py | e346cbd2b3f9e572de5e5e31b1bbd3f8fdfb78d2fa5b53bf2592827f798872b7 |
| skills/sceeri-evidence/tests/test_acceptance_ledger.py | e53ba0e87876e92508c79f082763e9cad20c641e8e1507870090f601ccd3205b |
| skills/sceeri-repository-intelligence/scripts/cognitive_graph.py | c97c2fc5be77760a801d49e83a56f0fd6972ab278a1d04e29f6380454f5150aa |
| skills/sceeri-repository-intelligence/tests/test_cognitive_graph.py | e8146ff8c5eff829c6358f4ed4e21dd4726a77edfdca0134da76046f3b131805 |

## Observed execution

Command for each suite: `PYTHONDONTWRITEBYTECODE=1 python <test_path>` from isolated source root.

| Test module | Tests | Elapsed | Exit | Output |
|---|---:|---:|---:|---|
| test_git_rehydration.py | 14 | 2.211 s | 0 | OK |
| test_acceptance_ledger.py | 16 | 0.000 s (rounded) | 0 | OK |
| test_cognitive_graph.py | 17 | 0.005 s | 0 | OK |

Total 47/47 PASS. This is a transcribed observed tool-run receipt, not a signed attestation or independent host acceptance. Tested revision and exact blob identities govern reuse. Documentation-only evidence commit does not replace the tested revision. WB01–WB05 independent native host dialogue, full Whitebox audit, release/manifest parity and production promotion remain OPEN/HOLD. No additional paid service invoked.
