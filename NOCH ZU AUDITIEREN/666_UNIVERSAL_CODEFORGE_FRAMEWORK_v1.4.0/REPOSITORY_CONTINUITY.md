# Repository Continuity

Each attached repository may keep a development-only continuity record in `.666-codeforge/`.

The continuity layer records only verified state:

- repository identity
- verified branch and HEAD commit
- open task
- last PR
- CI state
- public route
- handoff/next action

A continuity file never grants write authority. On `WEITER`, CodeForge must first read the current GitHub state and compare it with the stored verified HEAD. Newer verified GitHub state always supersedes older handoffs.
