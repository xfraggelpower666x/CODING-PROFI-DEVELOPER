# Superpowers Parity Matrix — Prefixed Install Draft

This matrix maps the 14 original workflow concepts to the expanded GPT/Hermes-compatible draft. "Expanded parity draft" means the skill now has install-style structure and operational behavior coverage, but it should still be human-reviewed before installation.

| Original workflow concept | Expanded draft skill | Status | Notes |
|---|---|---|---|
| superpowers-using-superpowers | skills/superpowers-using-superpowers/SKILL.md | expanded parity draft | Bootstrap routing, skill selection, red flags, phase handoffs. |
| superpowers-brainstorming | skills/superpowers-brainstorming/SKILL.md | expanded parity draft | Clarification, design artifact, approval gate, handoff to planning. |
| superpowers-writing-plans | skills/superpowers-writing-plans/SKILL.md | expanded parity draft | Executable plan contract with tasks, files, commands, validation. |
| superpowers-executing-plans | skills/superpowers-executing-plans/SKILL.md | expanded parity draft | Stepwise execution, task tracking, blocker handling, review handoff. |
| superpowers-test-driven-development | skills/superpowers-test-driven-development/SKILL.md | expanded parity draft | Hard red/green/refactor gate and code-first recovery. |
| superpowers-systematic-debugging | skills/superpowers-systematic-debugging/SKILL.md | expanded parity draft | Evidence-first root cause protocol and failed-fix reassessment. |
| superpowers-subagent-driven-development | skills/superpowers-subagent-driven-development/SKILL.md | expanded parity draft | Controller/worker/reviewer loop with spec and quality gates. |
| superpowers-requesting-code-review | skills/superpowers-requesting-code-review/SKILL.md | expanded parity draft | Independent diff review, severity handling, blocker resolution. |
| superpowers-receiving-code-review | skills/superpowers-receiving-code-review/SKILL.md | expanded parity draft | Understand/evaluate/fix feedback one item at a time. |
| superpowers-verification-before-completion | skills/superpowers-verification-before-completion/SKILL.md | expanded parity draft | Fresh evidence gate and claim-to-evidence mapping. |
| superpowers-using-git-worktrees | skills/superpowers-using-git-worktrees/SKILL.md | expanded parity draft | Git status, branch/path selection, creation, verification, cleanup. |
| superpowers-finishing-a-development-branch | skills/superpowers-finishing-a-development-branch/SKILL.md | expanded parity draft | Branch status, verification, PR/merge/keep/discard choices. |
| superpowers-dispatching-parallel-agents | skills/superpowers-dispatching-parallel-agents/SKILL.md | expanded parity draft | Independence test, worker packets, synthesis, side-effect checks. |
| superpowers-writing-skills | skills/superpowers-writing-skills/SKILL.md | expanded parity draft | Behavior-first skill design, pressure tests, Hermes metadata. |

## Remaining Review Standard

Do not call this installed or active until:

- every `SKILL.md` passes Hermes frontmatter validation,
- a human approves the rewritten behavior,
- the chosen install location/category is confirmed,
- the pack is loaded in a fresh session and smoke-tested.

## Known Runtime Differences

- GPT/Hermes uses explicit skill loading/routing rather than Claude Code plugin hooks.
- Subagent behavior depends on available Hermes tools such as `delegate_task`.
- Tool availability may vary by session; skills describe the workflow even when a tool must be substituted.
