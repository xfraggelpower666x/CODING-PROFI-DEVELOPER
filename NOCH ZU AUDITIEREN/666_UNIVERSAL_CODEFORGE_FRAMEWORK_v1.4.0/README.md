# 666 UNIVERSAL CODEFORGE FRAMEWORK v1.1.0

A repository-independent development-assistance framework extracted from the proven 666 RADIO-CODEFORGE principle.

It does **not** copy project identity, runtime code, deployment ownership, secrets, or authority from another project. Each target repository keeps its own identity and execution authority.

## Core chain

`Host/Chat rehydration -> repository topology -> current delta -> root cause -> owner/layer conflict audit -> minimal repair -> regression plan -> controlled authorized write -> local re-audit -> GitHub Force Daemon -> project verification -> promotion`

## Two independent layers

1. **Host / Chat Development Contract**
   - rehydrates current verified repository state
   - reads current branch/commit/delta before changing code
   - identifies authoritative owner of behavior
   - finds duplicate writers, stale layers and competing state owners
   - prefers cause-first minimal repair over overlays
   - plans regression coverage before promotion
   - performs repository writes only through the host's explicitly authorized GitHub/repository tools
   - reads back and re-audits after mutation

2. **GitHub Force Daemon**
   - runs independently on push / pull request
   - analyzes changed files and configured project domains
   - enforces non-infiltration and protected-path rules
   - requires configured validation commands to exist
   - emits findings/recommendations into the GitHub Step Summary
   - is read-only: it never edits production code

## Install in any repository

Copy `framework/` into `.666-codeforge/` and copy the workflow template to `.github/workflows/666-codeforge-force.yml`.

Then copy `examples/project-profile.example.json` to `.666-codeforge/project-profile.json` and adapt only the project-specific values.

Add to `package.json` when the project is Node-based:

```json
{
  "scripts": {
    "codeforge": "node .666-codeforge/force-daemon.mjs",
    "verify": "npm run codeforge && npm test"
  }
}
```

For non-Node projects, Node is only needed for the framework daemon. Project validation commands can call Python, PHP, Rust, Go, Java, shell scripts, Docker, etc.

## Project profile

The project profile defines target-native facts instead of hardcoding them into CodeForge:

- repository identity
- default / production branches
- production roots
- protected roots
- test roots
- deployment/workflow roots
- mirrors
- domain rules
- required project commands
- forbidden runtime references
- promotion gates

## Authority law

By default Universal CodeForge has:

- runtime authority: NONE
- autonomous source mutation authority: NONE
- deployment mutation authority: NONE
- secret authority: NONE
- project identity override: FORBIDDEN

A capable Chat/host may still make explicitly authorized repository changes for the user. That authority comes from the host/user/repository connection — never from the daemon itself.

## Important

The framework is deliberately additive and removable. Deleting `.666-codeforge/` and its workflow must not change application runtime behavior.


## v1.1.0 — Universal Repository Intake

New executable onboarding layer:

- `intake/repository-intake.mjs` — read-only repository discovery and generated target-native project card
- `intake/attach.mjs` — installs CodeForge development governance into a target repository
- generated profiles are review-gated, never treated as automatic production authority
- technology, test, CI and deployment topology discovery
- no application/runtime mutation during attach

Canonical attach command:

```bash
node intake/attach.mjs /path/to/repository
```

## v1.4.0 — GitHub URL Direct Attach

A repository can now be addressed directly by URL. The direct flow is intentionally two-phase:

`GitHub URL -> READ-ONLY discovery -> project card -> attach plan -> explicit authorization -> branch -> CodeForge files -> readback -> PR -> CI/diff verification`

See `GITHUB_URL_ATTACH.md`.


## v1.3 — Shared Domain + Continuity

Every attached project is published under `webradio.666soundsdesign-broadcaster.com/<route>/` while remaining an independent repository, runtime and deployment. See `SHARED_DOMAIN_ROUTING.md` and `REPOSITORY_CONTINUITY.md`.


## v1.4.0 — Cloudflare Governance

Adds registry-first safe subdomain automation with WebRadio HARDLOCK, live collision audits, create-only Worker Custom Domain execution, mandatory readback, and least-privilege token rules. See `CLOUDFLARE_GOVERNANCE.md`.
