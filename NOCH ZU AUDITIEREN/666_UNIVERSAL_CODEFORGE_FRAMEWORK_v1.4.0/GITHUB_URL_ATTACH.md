# 666 UNIVERSAL CODEFORGE — GitHub URL Direct Attach

v1.3.0 adds a GitHub-URL intake and controlled attach protocol.

## User-facing trigger

`666 CODEFORGE ATTACH https://github.com/OWNER/REPOSITORY`

## Phase A — READ-ONLY discovery

1. Validate repository identity.
2. Read repository metadata/default branch/current HEAD.
3. Inspect repository topology, workflows, tests, deployment files and package/runtime indicators.
4. Generate a target-native project profile.
5. Mark every uncertain inferred field `reviewRequired`.
6. Generate an attach plan. No repository mutation is allowed in this phase.

CLI fallback using locally configured Git credentials:

```bash
node intake/github-url-intake.mjs https://github.com/OWNER/REPOSITORY
node intake/github-attach-plan.mjs https://github.com/OWNER/REPOSITORY project-profile.github.generated.json
```

## Phase B — explicit write authorization

A capable host may execute the plan only after explicit user authorization. It must:

- re-read base branch HEAD immediately before mutation;
- create a dedicated branch from that exact HEAD;
- never silently write the default/production branch;
- write only CodeForge development/governance files;
- read back every written path;
- create or update a pull request rather than merging automatically;
- inspect CI and the resulting diff;
- leave merge/promotion under native project authority.

## Host GitHub connector model

When the chat host has an authenticated GitHub connector, the host should prefer the connector over local credential cloning. The same two-phase law remains mandatory:

`READ/DISCOVER/PLAN -> EXPLICIT AUTHORIZATION -> BRANCH WRITE -> READBACK -> PR -> CI/DIFF VERIFY`

Repository ownership/access is provided by the authenticated GitHub connection; the framework never stores GitHub tokens or secrets.
