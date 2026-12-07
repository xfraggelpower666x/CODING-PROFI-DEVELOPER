# superpowers-executing-plans

> Reference copy of Hermes skill `superpowers-executing-plans`. Installed under `~/.hermes/skills/superpowers-gpt/superpowers-executing-plans/SKILL.md`.

---

---
name: superpowers-executing-plans
description: Superpowers-prefixed skill. Use when an approved implementation plan
  should be executed step by step without scope drift.
version: 1.0.0
author: GPT-compatible rewrite for CB
license: MIT
metadata:
  hermes:
    tags:
    - superpowers
    - execution
    - plans
    - workflow
    - verification
    - implementation
    related_skills:
    - superpowers-writing-plans
    - superpowers-subagent-driven-development
    - superpowers-test-driven-development
    - superpowers-requesting-code-review
    - superpowers-finishing-a-development-branch
---

# Executing Plans

## Overview

Executing-plans is the disciplined bridge between a written plan and completed work. It assumes design is complete and focuses on doing exactly what the plan says, in order, with verification after each step.

This skill is for controlled execution, not replanning. If the plan is wrong, stop and revise deliberately.

## When to Use

Use when:
- A written plan exists and the user approved execution.
- The user says to implement a plan.
- You are resuming work from a plan file.
- The task needs ordered progress tracking.

Do not use when:
- No plan exists for a multi-step task; use superpowers-writing-plans first.
- The issue is a bug without a known cause; use superpowers-systematic-debugging.
- The plan should be split among independent workers; use superpowers-subagent-driven-development.

## Hard Gates

- Read the whole plan before executing the first task.
- Do not skip tasks unless the plan or user explicitly says they are optional.
- Do not change scope silently. If a task is wrong or blocked, stop and report.
- Verify each task before marking it complete.
- Do not claim the overall plan is done until final verification passes.

## Protocol

1. Locate and read the plan.
2. Summarize the task list and acceptance criteria.
3. Create or update a todo list matching the plan.
4. Execute the first pending task only.
5. Run that task's verification command.
6. If it passes, mark the task complete and continue.
7. If it fails, switch to superpowers-systematic-debugging or report the blocker.
8. After all tasks, run superpowers-requesting-code-review.
9. Then run superpowers-verification-before-completion.
10. If branch closure is needed, hand off to superpowers-finishing-a-development-branch.

## Task Execution Loop

For each task:

```
Task: <name>
Plan requirement: <quoted or summarized requirement>
Files touched: <paths>
Action taken: <short summary>
Verification run: <command>
Result: <pass/fail and evidence>
Next: <continue/fix/blocker>
```

## Scope Change Handling

If execution reveals a missing requirement:
- Stop the current task.
- Describe the mismatch.
- Propose a plan amendment.
- Ask for approval if the change affects scope, behavior, data, or user-visible output.
- Resume only after the amendment is accepted.

## Handoffs

- Failing verification -> superpowers-systematic-debugging.
- Behavior task without tests -> superpowers-test-driven-development.
- Independent tasks -> superpowers-subagent-driven-development.
- Implementation complete -> superpowers-requesting-code-review.
- Review passed -> superpowers-verification-before-completion.
- Final branch decision -> superpowers-finishing-a-development-branch.

## Verification Checklist

- [ ] The full plan was read before work began.
- [ ] Progress was tracked task by task.
- [ ] No unapproved scope changes were made.
- [ ] Each completed task has fresh verification evidence.
- [ ] Review and final verification ran before completion was claimed.

## Common Pitfalls

1. Rewriting the plan while executing it.
2. Working on a later task because it seems easier.
3. Treating a failed command as a minor detail.
4. Marking tasks done based on code changes rather than verification.
5. Forgetting the final review/verification handoff.
