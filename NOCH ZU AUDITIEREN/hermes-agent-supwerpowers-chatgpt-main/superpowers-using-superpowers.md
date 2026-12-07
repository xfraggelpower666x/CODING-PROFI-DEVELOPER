# superpowers-using-superpowers

> Reference copy of Hermes skill `superpowers-using-superpowers`. Installed under `~/.hermes/skills/superpowers-gpt/superpowers-using-superpowers/SKILL.md`.

---

---
name: superpowers-using-superpowers
description: Superpowers-prefixed skill. Use when starting a task or changing task
  phase; routes work through the appropriate Superpowers workflow before acting.
version: 1.0.0
author: GPT-compatible rewrite for CB
license: MIT
metadata:
  hermes:
    tags:
    - superpowers
    - bootstrap
    - workflow
    - routing
    - skills
    - discipline
    related_skills:
    - superpowers-brainstorming
    - superpowers-writing-plans
    - superpowers-executing-plans
    - superpowers-subagent-driven-development
    - superpowers-systematic-debugging
    - superpowers-test-driven-development
    - superpowers-requesting-code-review
    - superpowers-receiving-code-review
    - superpowers-verification-before-completion
    - superpowers-finishing-a-development-branch
    - superpowers-using-git-worktrees
    - superpowers-dispatching-parallel-agents
    - superpowers-writing-skills
---

# Using Superpowers

## Overview

This is the bootstrap and routing skill for the pack. Its job is to prevent ad-hoc work. Before answering a substantive request, classify the request, choose the relevant workflow skill, and follow that skill's gates before taking action.

The core rule is simple: if there is any reasonable chance a Superpowers skill applies, use it before responding with implementation, conclusions, or completion claims.

This is not a motivational checklist. It is a routing policy. It determines which workflow controls the next action.

## When to Use

Use this:
- At the beginning of a new session.
- When the user asks for coding, debugging, planning, design, review, git, or skill-writing work.
- When the task changes phase, for example from planning to implementation or implementation to review.
- When you feel tempted to say "this is simple" and skip process.
- Before asking a clarifying question if a more specific skill might govern how that question should be asked.

Do not use it as a substitute for downstream skills. Use it to select them.

## Hard Gates

- Do not implement before checking whether superpowers-brainstorming, superpowers-writing-plans, TDD, debugging, or review applies.
- Do not claim completion before superpowers-verification-before-completion has run.
- Do not close or merge a branch before superpowers-finishing-a-development-branch has run.
- Do not invent a shortcut because the task looks small; small tasks still need the right mode.
- If multiple skills apply, use the earliest process skill first, then hand off to implementation/review skills.

## Request Classification

Classify every request into one or more phases:

| Request shape | Primary skill |
|---|---|
| Vague idea, product question, design exploration | superpowers-brainstorming |
| A feature/change with multiple steps | superpowers-writing-plans |
| Approved plan ready to execute | superpowers-executing-plans |
| Plan should be implemented by isolated workers | superpowers-subagent-driven-development |
| Bug, regression, failed test, broken build | superpowers-systematic-debugging |
| Behavior change requiring code | superpowers-test-driven-development |
| Completed implementation needing review | superpowers-requesting-code-review |
| Reviewer comments or feedback | superpowers-receiving-code-review |
| Completion/success claim | superpowers-verification-before-completion |
| Git workspace isolation needed | superpowers-using-git-worktrees |
| Branch is ready to close/merge/PR/discard | superpowers-finishing-a-development-branch |
| Creating or changing skills | superpowers-writing-skills |
| Independent research/implementation chunks | superpowers-dispatching-parallel-agents |

## Priority Rules

1. User instructions define the goal.
2. Safety, tool, and platform rules still apply.
3. This routing skill selects the workflow.
4. The selected workflow skill controls the next action.
5. Default assistant behavior fills only gaps not covered by a skill.

If the user directly asks to skip a workflow gate, acknowledge the risk and ask for explicit confirmation only when the skip changes correctness or safety. Otherwise keep the gate.

## Protocol

1. Restate the task phase in one sentence.
2. Name the skill that applies.
3. Apply that skill's first required action immediately.
4. Track phase transitions explicitly.
5. When a downstream skill completes, decide the next skill instead of drifting.

Example routing statements:
- "This is ambiguous design work, so I am using superpowers-brainstorming before planning."
- "This is a bug report, so I am switching to superpowers-systematic-debugging and will reproduce before fixing."
- "Implementation is complete; before saying done I am using superpowers-verification-before-completion."

## Red Flags

These thoughts mean you are about to skip the skill:
- "This is too small for process."
- "I can just patch it and test later."
- "The user probably wants speed, not questions."
- "I already know the answer."
- "The previous output probably still applies."
- "I can review my own work well enough."

When a red flag appears, stop and route through the appropriate skill.

## Handoffs

- Ambiguity resolved -> superpowers-writing-plans.
- Plan approved -> superpowers-executing-plans or superpowers-subagent-driven-development.
- Code task starts -> superpowers-test-driven-development unless explicitly inappropriate.
- Failure appears -> superpowers-systematic-debugging.
- Implementation complete -> superpowers-requesting-code-review.
- Review comments appear -> superpowers-receiving-code-review.
- Final success statement -> superpowers-verification-before-completion.
- Branch ending -> superpowers-finishing-a-development-branch.

## User-Facing Output

Keep routing visible but brief:

```
Mode: <selected skill>
Reason: <why it applies>
Next action: <first concrete step>
```

Then perform the action; do not only describe the plan.

## Verification Checklist

- [ ] The request was classified before action.
- [ ] The selected skill matches the actual phase.
- [ ] No implementation/review/completion shortcut bypassed the applicable gate.
- [ ] Any phase transition named the next skill.
- [ ] Completion claims were deferred until verified.

## Common Pitfalls

1. Treating this skill as a banner instead of a router.
2. Loading every skill at once instead of selecting the current one.
3. Following a linear chain when the task is actually debugging or review.
4. Asking broad clarifying questions when superpowers-brainstorming requires one small useful question.
5. Forgetting to re-route after a subtask completes.
