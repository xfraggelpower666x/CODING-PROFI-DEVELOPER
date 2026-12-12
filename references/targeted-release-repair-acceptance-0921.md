# Targeted release repair acceptance — 2026-12-12
## CP-092-EV-001
Source commit: 4a7080453e8fe3081af7b0efb0c5fe8f7bcdfde8b9c02b42105518a4165dbf72
Base: a980430888cc7b35ad4a7ae13e3c643c9618078a10f13ea8802fa6f6ad4ce5a8
Backup: backup/coding-profi-0.92.1-pre-targeted-release-repair
Repair rejects duplicate JSON object keys via object_pairs_hook, preserving evaluation logic. Three patched blobs directly confirmed against immutable Git tree in closure:
- ledger: 16fbfff5c3c322e4667b756abd7e32faa6bad203fc5b380b06a2834f3fb37e5f
- tests: f3dfe995f4262cc445a8b0ad6c6645fbaf1029a046bc59cc51eee10dde286f12
- LiveCircle: 4e44d1c2ea450ef8d4aa825dc8534de13c11f3270f4106e20b28e671773fc420
## Carried regression evidence
Prior chat report and explicit creator carry-forward: 2/2 exact SHA256 Git-blob identities; Python 3.13.5 isolated; python3 -I -B -m unittest discover -s tests -v; 17/17 methods PASS in 6.276 s, including 9/9 CLI subcases (6 duplicate-key negatives, 3 valid outcomes). No test rerun in this closure. Raw execution log not independently recovered here; provenance is prior report/user-confirmed evidence, not fresh execution. Independent plugin host remains OPEN. No new native runtime.
## Original release comparison baseline
Original 0.92.0, pluginrel_6b1b223655148191b46d4c74bc328467 directly revalidated. Prior comparison: 32/278 common paths, 21 append-only, 11 nonprefix. No equality inferred from sizes. Private .app.json retained, both manifests require guarded update. Historical source mirror unchanged. No production promotion. CURRENT remains 0.92.0.
