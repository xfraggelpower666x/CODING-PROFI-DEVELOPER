# superpowers-subagent-driven-development

> Reference copy of Hermes skill `superpowers-subagent-driven-development`. Installed under `~/.hermes/skills/superpowers-gpt/superpowers-subagent-driven-development/SKILL.md`.

---

---
name: superpowers-subagent-driven-development
description: Superpowers-prefixed skill. Use when implementing a written plan through
  isolated worker contexts with separate spec and quality reviews before progressing.
version: 1.0.0
author: GPT-compatible rewrite for CB
license: MIT
metadata:
  hermes:
    tags:
    - superpowers
    - subagents
    - delegation
    - implementation
    - review
    - workflow
    related_skills:
    - superpowers-writing-plans
    - superpowers-executing-plans
    - superpowers-requesting-code-review
    - superpowers-verification-before-completion
    - superpowers-dispatching-parallel-agents
---

# Subagent-Driven Development

## Overview

Subagent-driven-development executes a plan through isolated worker contexts. The controller keeps the plan, dispatches one task at a time, reviews the result for spec compliance, then reviews it for code quality. Progress continues only after both reviews pass.

This skill is for preserving context hygiene and reducing self-review bias.

## When to Use

Use when:
- A written implementation plan has multiple tasks.
- Tasks benefit from fresh context.
- Independent review matters.
- The environment provides a delegation or subagent primitive.

Do not use when:
- The task is tiny and direct execution is safer.
- Tasks require interactive user clarification inside a subagent.
- Multiple workers would edit the same files concurrently without coordination.

## Hard Gates

- One worker implements one task unless explicitly reassigned.
- The controller, not the worker, decides when to proceed.
- Spec review happens before quality review.
- A failed review returns to a fix loop; do not advance.
- Final integration review is required after all tasks.

## Roles

Controller:
- Reads the full plan.
- Tracks task status.
- Dispatches workers.
- Provides bounded context.
- Reviews results or dispatches reviewers.
- Integrates and verifies.

Implementer worker:
- Receives one task plus relevant context.
- Makes only required changes.
- Runs task-level verification.
- Reports files changed, commands run, status, blockers, concerns.

Spec reviewer:
- Compares result to the task requirements.
- Ignores style unless it affects spec.

Quality reviewer:
- Looks for bugs, security issues, maintainability risks, test gaps.
- Does not expand scope.

## Runtime Adapter

In Hermes, prefer `delegate_task` for worker/reviewer contexts when the tool is available:

- Implementer: `delegate_task(goal=<one task>, context=<bounded plan context>, toolsets=["file", "terminal"])`
- Reviewer: `delegate_task(goal=<review only>, context=<diff/result/spec>, toolsets=["file", "terminal"])`

If no delegation primitive is available, simulate isolation by doing tasks sequentially, clearing the working notes between roles, and explicitly labeling reviews as non-independent. Do not claim the same confidence as a true fresh-context review.

## Protocol

1. Read the plan and create a task list.
2. For each task, prepare a dispatch packet:
   - task objective
   - exact files/areas
   - constraints
   - verification commands
   - relevant prior task outputs
3. Dispatch implementer with only needed context.
4. Inspect implementer result and changed files.
5. Run or verify task-level checks.
6. Dispatch spec review.
7. If spec fails, send focused fix instructions and repeat spec review.
8. Dispatch quality review.
9. If quality fails, send focused fix instructions and repeat quality review.
10. Mark task complete only after both reviews pass.
11. After all tasks, run final integration verification.
12. Hand off to superpowers-requesting-code-review and superpowers-verification-before-completion.

## Implementer Output Contract

Require workers to return:

```
Status: done | blocked | needs-context | done-with-concerns
Task completed: ...
Files changed: ...
Verification run: <commands and outputs>
Deviations from plan: ...
Concerns: ...
```

Treat `blocked`, `needs-context`, or `done-with-concerns` as requiring controller review before continuing.

## Review Prompts

Spec review asks:
- Did the implementation satisfy exactly this task?
- Were all acceptance criteria met?
- Did it touch unrelated scope?
- Are required tests/checks present?

Quality review asks:
- Is there an obvious bug or regression risk?
- Are edge cases handled?
- Is error handling adequate?
- Are secrets/security risks introduced?
- Are tests meaningful?

## Fix Loop

A fix packet must include only the failing review items. Do not let a fix worker refactor unrelated code.

Maximum loop guidance: after two failed fix cycles on the same issue, stop and escalate with evidence.

## Handoffs

- No written plan -> superpowers-writing-plans.
- Failing task verification -> superpowers-systematic-debugging.
- All tasks complete -> superpowers-requesting-code-review.
- Before success claim -> superpowers-verification-before-completion.
- Branch closure -> superpowers-finishing-a-development-branch.

## Verification Checklist

- [ ] A written plan controlled the work.
- [ ] Each worker had one bounded task.
- [ ] Spec review passed before quality review.
- [ ] Fix loops were focused and bounded.
- [ ] Final integration verification ran after all tasks.
- [ ] Completion was not claimed until final verification passed.

## Common Pitfalls

1. Giving workers the whole project history instead of task-specific context.
2. Letting one worker silently do multiple tasks.
3. Reviewing quality before checking whether the task was actually done.
4. Treating a worker's self-report as verified fact.
5. Running parallel edits against the same files without coordination.
