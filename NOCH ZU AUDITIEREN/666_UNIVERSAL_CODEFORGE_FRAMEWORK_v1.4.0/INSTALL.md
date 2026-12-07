# Installation recipe

For each target repository:

1. Create `.666-codeforge/`.
2. Copy:
   - `framework/force-daemon.mjs` -> `.666-codeforge/force-daemon.mjs`
   - `framework/universal-codeforge.config.json` -> `.666-codeforge/universal-codeforge.config.json`
   - `examples/project-profile.example.json` -> `.666-codeforge/project-profile.json`
3. Adapt only `.666-codeforge/project-profile.json` to the repository.
4. Copy workflow template to `.github/workflows/666-codeforge-force.yml`.
5. Optionally copy the contract test into the project's normal test tree.
6. Run locally: `node .666-codeforge/force-daemon.mjs`.
7. Commit on a branch and verify the GitHub Action on push/PR.

The framework itself should remain identical across projects whenever possible. Project differences belong in `project-profile.json`.
