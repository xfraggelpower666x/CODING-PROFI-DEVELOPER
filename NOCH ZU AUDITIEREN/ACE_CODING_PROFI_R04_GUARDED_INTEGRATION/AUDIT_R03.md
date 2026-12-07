# ACE → CODING PROFI R03: Additive bridge audit

## Current verified source
- Plugin `sceeri-intelligence`, v0.87.5, release `pluginrel_6b0268d75ee48191ad8db59c3f7a0d57`, read via Plugin Creator.
- Inventory: 267 paths. Referenced current contracts: `references/chat-framework-evidence.md`, `references/coding-profi-zusammenspiel.md`, `references/checkpoint.md`, `references/coding-profi-development.md`, and `skills/sceeri-coding-profi-livecircle/SKILL.md`.
- Existing engine, native current and LiveCircle untouched. No `plugin.json` change.
- Source R02 package `ACE_CODING_PROFI_R02_ISOLATED_ADAPTER.zip` (read locally) and original uploaded ACE v1.26.0 archive. R02 used as-is (no changes to importer).

## Contract integration
- NEW `adapter/contract_bridge.py`: transforms validated ACE-v1 JSON to untrusted `coding-profi.external-chat-import.v1` candidate, no implicit project authority.
- NEW `overlay/references/ace-external-chat-import-r03.md`: proposed addition to existing evidence workflow, explicitly separate from executable host adapter.
- PRESERVED `adapter/ace_import_v1.py`: R02 importer; imported ACE JSON remains inert.
- Required external follow-up: verify project identity independently against native current, then apply existing checkpoint/LiveCircle gates. No authority inferred from chat content.

## Tests observed in current container
- `python -m unittest discover -s tests -v` → 5 tests, PASS.
- `cd adapter && python -m unittest -v test_ace_import_v1` → 13 tests, PASS.
- No subprocesses triggered by imported content; no network, provider login, auto-send, or repo mutation in the new bridge.

## Open caveats
- R02's `import_file` uses a filesystem read and does not protect against a size change between the preliminary stat and read; the 8 MiB bound is rechecked by `import_bytes`, but source file read size may transiently exceed it. The R03 bridge uses `prepare_import(raw)` for controlled byte input; `prepare_file` is intended only for user-supplied trusted local paths.
- This is a local candidate, not installed into the plugin. The plugin's actual host can't execute arbitrary Python based solely on a Markdown contract.
- Current release guard and release readback will need revalidation before an authorized deployment; no runtime host acceptance has been performed.
- No separate native LYVRA repo readback; no native project authority used.

## Conclusion
`LOCAL_R03_BRIDGE_VERIFIED` / `18_OF_18_PASS` / `PLUGIN_NO_WRITE` / `RELEASE_READBACK_PENDING` / `HOST_ACCEPTANCE_PENDING`.
