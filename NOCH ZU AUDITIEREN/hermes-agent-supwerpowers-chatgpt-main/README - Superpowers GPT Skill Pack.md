# GPT-Compatible Superpowers Skill Pack — Prefixed Install Draft

This directory is an expanded, original GPT/Hermes-compatible rewrite of the Superpowers-style workflow. It is designed to preserve the workflow logic at the level of triggers, gates, protocols, verification, and handoffs while avoiding verbatim copying of third-party text.

Status: prefixed install draft. It is structured to avoid collisions with existing Hermes skills, but it has not been installed or activated.

## What Changed From the First Draft

The first draft had name-level coverage but was too thin and not install-ready. This expansion pass adds:

- One directory per skill.
- A `SKILL.md` file for each skill.
- YAML frontmatter with name, description, version, author, license, tags, and related skills.
- Hard gates and stop conditions.
- Operational protocols instead of summaries.
- Handoffs between workflow phases.
- Verification checklists.
- Common pitfalls and red flags.
- More accurate parity language.

## Skill Set

The pack contains 14 skills:

1. `superpowers-using-superpowers` — bootstrap/router for selecting the right workflow.
2. `superpowers-brainstorming` — clarify ideas and design before planning/coding.
3. `superpowers-writing-plans` — produce executable implementation plans.
4. `superpowers-executing-plans` — run approved plans step by step.
5. `superpowers-test-driven-development` — enforce red/green/refactor.
6. `superpowers-systematic-debugging` — root-cause-first diagnosis.
7. `superpowers-subagent-driven-development` — isolated task execution with spec and quality review.
8. `superpowers-requesting-code-review` — independent review before completion.
9. `superpowers-receiving-code-review` — process feedback with evidence and focused fixes.
10. `superpowers-verification-before-completion` — fresh evidence before success claims.
11. `superpowers-using-git-worktrees` — isolated git workspace workflow.
12. `superpowers-finishing-a-development-branch` — safe branch closure choices.
13. `superpowers-dispatching-parallel-agents` — parallel independent workstreams.
14. `superpowers-writing-skills` — author and validate durable skills.

## Compatibility Model

The original workflow assumes a Claude Code/plugin-style environment with some automatic skill behavior. GPT/Hermes does not rely on that same runtime. This pack translates automatic hooks into explicit instructions:

- `superpowers-using-superpowers` acts as the bootstrap router.
- Each skill defines triggers and handoffs.
- Subagents map to Hermes `delegate_task` or another available worker primitive.
- Completion claims map to explicit verification checks.
- Git and branch actions remain explicit and user-controlled.

## Recommended Use

1. Load `superpowers-using-superpowers` first.
2. Let it route into the relevant workflow skill.
3. Follow the downstream skill's hard gates.
4. Use handoff sections to move between phases.
5. Before claiming success, run `superpowers-verification-before-completion`.

## Install-Ready Layout

This review draft is staged as:

```text
skills/<skill-name>/SKILL.md
```

For actual Hermes installation, choose a target category/location first. A typical local layout would be:

```text
~/.hermes/skills/<category>/<skill-name>/SKILL.md
```

Recommended category for this pack is `software-development` or a dedicated local category such as `superpowers-gpt`. Do not install over existing skills with the same names unless you intentionally want to replace them. Several names, such as `superpowers-writing-plans` and `superpowers-test-driven-development`, may already exist in this Hermes environment.

## Pack Smoke Tests

After choosing an install location and starting a fresh session, test routing with prompts like:

1. "I have a vague app idea; help me shape it." Expected route: `superpowers-using-superpowers` -> `superpowers-brainstorming`.
2. "Implement this approved plan." Expected route: `superpowers-executing-plans` or `superpowers-subagent-driven-development`.
3. "This test is failing; fix it." Expected route: `superpowers-systematic-debugging`, then `superpowers-test-driven-development` if code changes.
4. "Can I say this is done?" Expected route: `superpowers-verification-before-completion`.
5. "The branch is ready, what now?" Expected route: `superpowers-finishing-a-development-branch`.

## Review Notes

This pack is intentionally an original rewrite. It should be reviewed for:

- logical parity with the intended workflow,
- install metadata correctness,
- enough operational detail to shape behavior,
- no verbatim reproduction of third-party source text,
- no overclaiming in the parity matrix.

Nothing has been installed or activated yet.


## Prefix Decision

This version prefixes every skill name with `superpowers-` to avoid colliding with existing Hermes skills such as `writing-plans`, `test-driven-development`, `systematic-debugging`, `requesting-code-review`, and `subagent-driven-development`.

Install target recommendation:

```text
~/.hermes/skills/superpowers-gpt/<superpowers-skill-name>/SKILL.md
```

Load the bootstrap skill as `superpowers-using-superpowers`.
