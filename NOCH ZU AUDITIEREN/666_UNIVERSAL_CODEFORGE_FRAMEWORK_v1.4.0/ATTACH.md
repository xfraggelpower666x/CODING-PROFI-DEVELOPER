# 666 UNIVERSAL CODEFORGE — ATTACH

Attach to any local Git repository without changing application/runtime code:

```bash
node intake/attach.mjs /path/to/repository
```

This installs only development-governance files:

- `.666-codeforge/force-daemon.mjs`
- `.666-codeforge/universal-codeforge.config.json`
- `.666-codeforge/repository-intake.mjs`
- `.666-codeforge/project-profile.json`
- `.666-codeforge/attachment.json`
- `.github/workflows/666-codeforge-force.yml`

The generated project profile is intentionally marked `AUTO_DISCOVERY_REVIEW_REQUIRED`. Auto-discovery may infer facts, but it may not silently invent production authority, deployment authority, protected paths, mirrors, or promotion rules.
