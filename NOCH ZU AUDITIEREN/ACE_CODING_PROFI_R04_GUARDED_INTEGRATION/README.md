# CODING PROFI — ACE External Chat Bridge R03

Read-only, separate candidate. `adapter/` contains R02's original importer plus a minimal handoff bridge. `overlay/references/` contains the proposed additive integration contract for the existing CODING PROFI evidence workflow. No native or plugin sources are modified.

Run: `python -m unittest discover -s tests -v` from this directory. To run the R02 importer tests: `cd adapter && python -m unittest -v test_ace_import_v1`.

No browser integration, automatic imports, binding, persistence, recovery, external code copying or plugin publishing. The Markdown overlay is not an executable runtime registration. The host integration still needs explicit deployment and a separate acceptance test.
