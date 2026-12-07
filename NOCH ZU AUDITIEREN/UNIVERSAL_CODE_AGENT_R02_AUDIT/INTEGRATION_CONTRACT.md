# R02 — Universal Code Agent Integration Contract (proposed, not deployed)

## Authority and isolation

UCA is a standalone scoped agent/plugin **without a separate foreign master system**. It may own its internal ephemeral project state, checkpoints and evidence ledger, but has no authority over its source systems. Peer capabilities are adopted by principle, after source verification and local tests, not imported as root controllers or foreign identities.

Every adapter has `source_id`, `owner_namespace`, `current_pointer_ref`, `source_commit`, `source_blob`, `evidence_level`, `permissions`, `scope`, `host_capability`, `can_write=false` by default, `return_anchor`, and `readback_proof`. Unknown or contradictory fields fail closed.

## Source/CI/delivery/adoption/host gate

`SOURCE` means original source read/hashed; `CI` means exact commit relevant CI verified; `DELIVERY` means packaged artifact arrived and was read back; `ADOPTION` means the target applied capability in native scope; `HOST` means actual independent host invocation succeeded. No gate implies the next. Test fixtures never become live provider evidence.

## Execution lifecycle

1. Verify exact current project authority and user-approved scope.
2. Rehydrate own UCA code/state and project-specific adapter; preserve prior context without promoting history.
3. Collect requirements (preserve A, B, F, T) and inspect current architecture and why it works.
4. Construct multi-layer causal graph with evidence URLs/file+line/commit refs.
5. Classify structural, semantic, concurrency, security and lifecycle risks.
6. Propose minimal reversible patch. Absent confirmed defect, do not rewrite merely for style.
7. Schedule independent read-only tasks concurrently; serialize shared writes using repository locks/leases.
8. Execute actual authorized action only through available host tools; never simulate subprocess or provider receipt.
9. Run targeted + regression tests, independent readback, compare baseline and persist scoped checkpoint only when authorized.
10. Produce visual, accessible status with honest `VERIFIED`, `PARTIAL`, `BLOCKED`, `READBACK_PENDING` and per-strand return anchors.

## Capability priorities

`code_graph` > `impact_analysis` > `safe_patch` > `test_evidence` > `continuity` > `parallel_scheduling` > `bridge_transport` > `host_plugin`. Unknown dependencies never become invented edges. Every bridge requires actual need and verified transport; one canonical bridge per destination owner, not a new bridge for every operation.

## User preferences preserved

- Preserve all required functions; no cosmetic rewriting or unnecessary architectural shortening.
- Independent HTML/JS/TS, Java, Python, C/C++ adapters (future implementation and tests required).
- Modular subfacets, each with own lifecycle and sub-rehydration; own visual intelligence is presentation, not an authority.
- Audit -> Repair -> Re-audit; interruption resume; controlled parallel work; no fake autonomous agents.
- No additional cost without owner approval, no secrets in output, and no productive writes in R02.
