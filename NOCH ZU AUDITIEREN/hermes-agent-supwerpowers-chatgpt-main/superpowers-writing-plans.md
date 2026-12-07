# superpowers-writing-plans

> Reference copy of Hermes skill `superpowers-writing-plans`. Installed under `~/.hermes/skills/superpowers-gpt/superpowers-writing-plans/SKILL.md`.

---

---
name: superpowers-writing-plans
description: Superpowers-prefixed skill. Use when an approved design or multi-step
  change needs an executable implementation plan with exact tasks, files, tests, and
  verification.
version: 1.0.0
author: GPT-compatible rewrite for CB
license: MIT
metadata:
  hermes:
    tags:
    - superpowers
    - planning
    - implementation
    - tdd
    - handoff
    - documentation
    related_skills:
    - superpowers-brainstorming
    - superpowers-executing-plans
    - superpowers-subagent-driven-development
    - superpowers-test-driven-development
    - superpowers-verification-before-completion
---

# Writing Plans

## Overview

Writing-plans converts an approved direction into an executable plan that another agent can follow without reading your mind. The plan must include exact files, small tasks, test strategy, commands, expected outcomes, and verification gates.

A good plan removes guessing. It does not merely say what to build; it says how to know each step worked.

## When to Use

Use when:
- A feature or fix has more than one meaningful step.
- Work may be delegated to subagents or a future session.
- The user approved a design and wants implementation.
- The task touches multiple files, tests, or systems.

Do not use when:
- The user asked only for exploration; use superpowers-brainstorming.
- A failing bug has not been diagnosed; use superpowers-systematic-debugging first.
- The change is truly one trivial edit and the user wants immediate execution.

## Hard Gates

- Do not start implementation while writing the plan.
- Do not write vague tasks like "add auth" or "update UI".
- Every code-producing task must include a validation step.
- Prefer TDD tasks for behavior changes: failing test -> minimal implementation -> passing test -> refactor.
- If file paths are unknown, inspect the project before writing the plan.

## Protocol

1. Restate the approved goal and acceptance criteria.
2. Inspect relevant project structure and similar patterns.
3. Identify files to create, modify, or test.
4. Choose the implementation sequence.
5. Break work into tasks that can be completed independently in a short focused pass.
6. For each task, specify objective, files, exact steps, commands, and expected result.
7. Add review and verification tasks near the end.
8. Save the plan if the user wants durable execution.
9. Hand off to superpowers-executing-plans or superpowers-subagent-driven-development.

## Required Plan Format

```
# <Feature/Fix> Implementation Plan

Goal: <one sentence>
Approved direction: <summary or link>
Acceptance criteria:
- ...
Out of scope:
- ...

## Project Context
Relevant files:
- path: why it matters
Existing patterns to follow:
- ...

## Task 1: <small objective>
Objective: ...
Files:
- Create/modify/test: path
Steps:
1. Write/modify the test for <behavior>.
2. Run: <exact command>
   Expected: <specific failure or pass>
3. Implement the minimal change.
4. Run: <exact command>
   Expected: <specific pass/output>
5. Commit or checkpoint: <message or artifact>

## Task N: Review and verification
...
```

## Task Quality Rules

Each task must be:
- Small enough to review.
- Ordered after its prerequisites.
- Specific about files.
- Specific about commands.
- Specific about expected results.
- Free of hidden design decisions.

If a task contains multiple unrelated decisions, split it.

## Tool Expectations

Use file/search tools to inspect the codebase before planning. Use terminal only for commands that reveal project structure, test commands, dependency scripts, or git state. Do not fabricate file paths.

## Plan Review

Before presenting the plan, review it against:
- Can a fresh worker execute this with no extra context?
- Are all acceptance criteria covered?
- Does each behavior change have a test or validation?
- Are risks and rollback points clear?
- Is the plan smaller than the problem, or did it grow scope?

## Handoffs

- If one agent will execute sequentially: superpowers-executing-plans.
- If tasks can be delegated independently: superpowers-subagent-driven-development.
- If tests must be written first: superpowers-test-driven-development within each task.
- If plan reveals unresolved product ambiguity: return to superpowers-brainstorming.

## Verification Checklist

- [ ] Goal and acceptance criteria are explicit.
- [ ] Relevant project files/patterns were inspected.
- [ ] Every task has exact file paths or a discovery step.
- [ ] Every task has validation commands and expected results.
- [ ] TDD is included for behavior changes.
- [ ] Review and final verification are included.
- [ ] Handoff path is stated.

## Common Pitfalls

1. Writing a plan that says what but not how to verify.
2. Creating tasks too large for isolated review.
3. Omitting paths because they are inconvenient to look up.
4. Treating tests as optional for behavior changes.
5. Letting a plan silently expand beyond the approved scope.
