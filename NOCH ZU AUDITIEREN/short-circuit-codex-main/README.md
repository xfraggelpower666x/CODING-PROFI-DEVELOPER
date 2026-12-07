# Short Circuit Codex

Codex plugin wrapper for the `short-circuit` skill.

## Install from GitHub

Install the repo-scoped marketplace from GitHub, then install the plugin from that marketplace:

```bash
codex plugin marketplace add fswair/short-circuit-codex --ref main
codex plugin add short-circuit-codex@short-circuit
```

Name mapping:

- marketplace name: `short-circuit`
- plugin name: `short-circuit-codex`

If you push new commits after the marketplace has already been added, refresh the marketplace snapshot before reinstalling or re-testing:

```bash
codex plugin marketplace upgrade short-circuit
codex plugin add short-circuit-codex@short-circuit
```

## Invoke the skill

Use the skill explicitly when you want Codex to steer planning, implementation, review, or fresh judgement with the Short Circuit workflow:

```text
Use $short-circuit to inspect this repo and plan this project.
```

More examples:

```text
Use $short-circuit to review this implementation against the expected behavior and report gaps before editing.
```

```text
Use $short-circuit to design the Python package structure, quality gates, and execution plan.
```

```text
Use $short-circuit to audit this Python repo against the expected engineering standard, then propose the smallest safe implementation plan.
```

## What it does

`short-circuit` is a Codex-first but portable engineering operating mode for:

- implementation planning and system design planning
- phase-based execution and fresh-context judgement
- Python repo structure, typing, tests, coverage, and release hygiene
- agentic engineering, evaluation loops, and cost-aware orchestration

The skill itself lives under [plugins/short-circuit-codex/skills/short-circuit](./plugins/short-circuit-codex/skills/short-circuit/).

Repository layout:

- marketplace file: [`.agents/plugins/marketplace.json`](./.agents/plugins/marketplace.json)
- plugin root: [`plugins/short-circuit-codex`](./plugins/short-circuit-codex/)
