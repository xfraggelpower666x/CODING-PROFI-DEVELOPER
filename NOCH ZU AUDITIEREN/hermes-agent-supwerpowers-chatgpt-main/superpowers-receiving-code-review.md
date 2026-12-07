# superpowers-receiving-code-review

> Reference copy of Hermes skill `superpowers-receiving-code-review`. Installed under `~/.hermes/skills/superpowers-gpt/superpowers-receiving-code-review/SKILL.md`.

---

---
name: superpowers-receiving-code-review
description: Superpowers-prefixed skill. Use when review feedback arrives; requires
  understanding, evidence-based evaluation, focused fixes, and re-verification.
version: 1.0.0
author: GPT-compatible rewrite for CB
license: MIT
metadata:
  hermes:
    tags:
    - superpowers
    - code-review
    - feedback
    - quality
    - collaboration
    - fix-loop
    related_skills:
    - superpowers-requesting-code-review
    - superpowers-systematic-debugging
    - superpowers-test-driven-development
    - superpowers-verification-before-completion
---

# Receiving Code Review

## Overview

Receiving-code-review handles feedback without performative agreement or defensive dismissal. Each comment must be understood, checked against the code, classified, and resolved with evidence.

The goal is to improve the work while preserving scope and technical correctness.

## When to Use

Use when:
- A reviewer comments on your diff, PR, branch, or implementation.
- An independent review reports blockers, concerns, or suggestions.
- The user challenges an implementation decision.

Do not use when:
- No actual feedback exists; use superpowers-requesting-code-review if review is needed.

## Hard Gates

- Do not agree before understanding the comment.
- Do not reject feedback without checking the code or evidence.
- Do not implement multiple unrelated review comments in one unverified batch.
- Do not expand scope to satisfy optional suggestions unless the user approves.
- If feedback is unclear, ask for clarification or state the ambiguity.

## Protocol

1. List all review items.
2. For each item, restate the claim in your own words.
3. Locate the relevant code, test, or requirement.
4. Classify the item: valid blocker, valid concern, optional suggestion, unclear, or technically incorrect.
5. For valid blockers, plan the smallest fix.
6. Apply one focused fix at a time.
7. Run targeted verification.
8. Mark the item resolved with evidence.
9. For incorrect feedback, respond with technical evidence and proposed disposition.
10. After all required items are resolved, run broader verification and request re-review if needed.

## Response Formats

Valid issue:

```
Accepted. The issue is <restated issue>.
Fix: <what changed>
Verification: <command/result>
```

Incorrect or not applicable:

```
I do not think this applies because <evidence>.
Relevant code/test: <path or behavior>
Suggested disposition: no change / alternative change.
```

Unclear:

```
I need clarification before changing this. I see two possible interpretations: ... Which did you mean?
```

## Fix Discipline

- Fix blockers first.
- Keep commits or checkpoints aligned with review items when practical.
- Avoid opportunistic refactors.
- Re-run tests that prove the comment is addressed.
- If a fix uncovers a deeper bug, switch to superpowers-systematic-debugging.

## Handoffs

- Feedback points to an unknown failure -> superpowers-systematic-debugging.
- Feedback requires behavior change -> superpowers-test-driven-development.
- All feedback resolved -> superpowers-requesting-code-review for re-review when needed.
- Before claiming resolved -> superpowers-verification-before-completion.

## Verification Checklist

- [ ] Every feedback item was listed and classified.
- [ ] Valid issues were fixed with targeted changes.
- [ ] Incorrect feedback was answered with evidence, not emotion.
- [ ] Unclear feedback was clarified before action.
- [ ] Each fix was verified.
- [ ] Broader verification ran after required fixes.

## Common Pitfalls

1. Saying "good catch" automatically without checking.
2. Arguing from preference instead of evidence.
3. Fixing five comments at once and not knowing which change broke tests.
4. Letting optional suggestions turn into unplanned scope.
5. Forgetting to close the loop with the reviewer/user.
