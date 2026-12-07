# 666 CODEFORGE — Cloudflare Governance

## Goal
Create one exact project subdomain under `webradio.666soundsdesign-broadcaster.com` without turning Cloudflare into an uncontrolled second source of truth.

## Hard rules
- Registry first; Cloudflare is the live execution state, not the memory layer.
- WebRadio root, existing radio Workers, routes and DNS are HARDLOCKED.
- Create-only automation for a previously unused exact hostname.
- No automatic delete, reassignment, root-domain mutation or wildcard creation.
- Every mutation requires live preflight reads and a post-write readback.
- Registry may be updated only after verified Cloudflare readback.
- One repository owns one primary project hostname.
- Use a least-privilege API token. Never use a Global API Key.

## Preferred target
For a Worker that is the application origin, use a Worker Custom Domain. Cloudflare manages the DNS record and certificate for the exact hostname.

## Automatic chain
`PROJECT -> REGISTRY CHECK -> LIVE WORKER DOMAIN READ -> LIVE DNS READ -> COLLISION AUDIT -> EXACT CUSTOM DOMAIN CREATE -> LIVE READBACK -> REGISTRY COMMIT`

## Safe CLI flow
1. `node cloudflare-governance/validate-domain-registry.mjs`
2. `node cloudflare-governance/plan-subdomain.mjs owner/repository my-project > plan.json`
3. Host performs/reconfirms live Cloudflare preflight.
4. Set narrowly scoped environment values and `CODEFORGE_CF_EXPLICIT_WRITE=YES`.
5. `node cloudflare-governance/cloudflare-apply.mjs plan.json`
6. Only after `CODEFORGE_CF_APPLY=PASS`, update the registry entry from PLANNED to ACTIVE_VERIFIED.

The executor deliberately contains no delete or update path for existing domains.
