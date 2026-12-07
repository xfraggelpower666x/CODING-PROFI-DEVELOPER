# superpowers-brainstorming

> Reference copy of Hermes skill `superpowers-brainstorming`. Installed under `~/.hermes/skills/superpowers-gpt/superpowers-brainstorming/SKILL.md`.

---

---
name: superpowers-brainstorming
description: Superpowers-prefixed skill. Use when a request is ambiguous, exploratory,
  product/design-oriented, or likely to fail without clarified requirements.
version: 1.0.0
author: GPT-compatible rewrite for CB
license: MIT
metadata:
  hermes:
    tags:
    - superpowers
    - brainstorming
    - requirements
    - design
    - planning
    - clarification
    related_skills:
    - superpowers-using-superpowers
    - superpowers-writing-plans
    - superpowers-verification-before-completion
---

# Brainstorming

## Overview

Brainstorming turns a rough request into an approved direction or a written design artifact. It exists to prevent premature implementation, hidden assumptions, and accidental scope expansion.

The goal is not endless discussion. The goal is to ask the smallest useful questions, inspect context when available, propose options, and end with a decision clear enough to plan.

## When to Use

Use when:
- The user describes an idea rather than exact requirements.
- Multiple designs are plausible.
- The request affects product behavior, UX, data model, architecture, workflow, or user-facing output.
- The task seems simple but the desired outcome is not crisp.
- Implementation would require guessing what the user values.

Do not use when:
- The user provides an approved plan and asks for execution.
- The issue is a concrete failing test or bug; use superpowers-systematic-debugging.
- The user asks only for a factual answer that can be answered directly.

## Hard Gates

- Do not write implementation code during superpowers-brainstorming.
- Do not create a plan until the direction is approved or the user explicitly requests a plan from the current state.
- Do not ask a long questionnaire. Ask one decision-making question at a time.
- Do not treat assumptions as requirements; label them.
- If repository/project context is available and relevant, inspect it before proposing detailed designs.

## Protocol

1. State the apparent goal in one sentence.
2. Separate known facts from assumptions.
3. If context is available, inspect the relevant files/docs/product shape before making design claims.
4. Ask the smallest question that removes the biggest uncertainty.
5. Offer 2-4 viable directions when the user needs options.
6. Identify tradeoffs, not just preferences.
7. When enough is known, write a concise design summary.
8. Review the design for ambiguity, contradictions, missing actors, and scope creep.
9. Ask the user to approve, revise, or choose among options.
10. Only after approval, hand off to superpowers-writing-plans.

## Design Artifact Format

When the discussion is ready to converge, produce:

```
## Proposed Direction
Goal: ...
Users/actors: ...
In scope: ...
Out of scope: ...
Key decisions: ...
Open questions: ...
Risks/tradeoffs: ...
Acceptance criteria: ...
Recommended next step: superpowers-writing-plans
```

If the user has not approved the direction, mark it as draft.

## Scope Control

For oversized requests:
- Split the idea into milestones.
- Identify the smallest useful version.
- Preserve later ideas under "future" rather than building them now.
- Ask the user which milestone matters first.

## Handoff to Writing Plans

Move to superpowers-writing-plans only when:
- The goal is clear.
- The user has chosen a direction, or explicitly asked you to make the call.
- Acceptance criteria exist.
- Open questions are either resolved or explicitly deferred.

Handoff statement:

```
Design direction approved enough to plan. Switching to superpowers-writing-plans with these acceptance criteria: ...
```

## Verification Checklist

- [ ] The user intent is restated clearly.
- [ ] Known facts and assumptions are separated.
- [ ] Project context was inspected when relevant and available.
- [ ] Only one or a small number of useful questions were asked at a time.
- [ ] The chosen direction includes in-scope/out-of-scope boundaries.
- [ ] No implementation started before design approval.
- [ ] The result can be handed to superpowers-writing-plans.

## Common Pitfalls

1. Asking ten questions instead of the one question that matters.
2. Designing from generic knowledge while ignoring the user's actual project.
3. Treating a brainstorm as permission to implement.
4. Offering only one option when tradeoffs exist.
5. Failing to record what is out of scope.
