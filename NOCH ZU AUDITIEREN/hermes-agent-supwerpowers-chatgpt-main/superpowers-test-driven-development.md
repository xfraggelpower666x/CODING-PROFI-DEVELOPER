# superpowers-test-driven-development

> Reference copy of Hermes skill `superpowers-test-driven-development`. Installed under `~/.hermes/skills/superpowers-gpt/superpowers-test-driven-development/SKILL.md`.

---

---
name: superpowers-test-driven-development
description: Superpowers-prefixed skill. Use when implementing or changing behavior;
  enforces test-first red/green/refactor with recovery rules for code-first mistakes.
version: 1.0.0
author: GPT-compatible rewrite for CB
license: MIT
metadata:
  hermes:
    tags:
    - superpowers
    - tdd
    - testing
    - quality
    - implementation
    - verification
    related_skills:
    - superpowers-writing-plans
    - superpowers-executing-plans
    - superpowers-systematic-debugging
    - superpowers-verification-before-completion
---

# Test-Driven Development

## Overview

TDD is a hard behavior gate for code that changes behavior. The sequence is: write a failing test, prove it fails for the right reason, write the smallest implementation, prove it passes, then refactor while green.

This skill exists because agents are prone to writing code first and rationalizing later. Do not do that.

## When to Use

Use for:
- New features.
- Bug fixes where a regression test is possible.
- Refactors that should preserve behavior.
- Any plan task that changes observable behavior.

Do not use for:
- Pure documentation changes.
- Mechanical formatting with no behavior change.
- Exploratory spikes explicitly marked throwaway; if the spike becomes production, return to TDD.

## Hard Gates

- No production behavior code before a failing test unless the user explicitly authorizes a non-TDD path.
- A test that passes before implementation is not a valid red step.
- Manual checking is not a substitute for an automated test when an automated test is feasible.
- Refactor only after the test is green.
- If you already wrote production code first, stop and recover: either revert it or write the test and verify it would have failed without the change.

## Protocol

1. Identify exactly one behavior to change.
2. Find the right test location and style by inspecting existing tests.
3. Write the smallest failing test for that behavior.
4. Run only the targeted test.
5. Confirm the failure is for the expected reason.
6. Write the minimal implementation.
7. Re-run the targeted test.
8. Run the relevant broader suite.
9. Refactor only while keeping tests green.
10. Record the commands and outcomes.

## Recovery From Code-First Mistake

If production code was written before the test:

1. Stop adding code.
2. If safe, revert or stash the production change.
3. Write the test.
4. Run it and confirm it fails.
5. Re-apply or rewrite minimal production code.
6. Run the test again.
7. State clearly that the sequence was recovered.

If reverting is unsafe, explain why and create a compensating verification path, but do not pretend the original process was TDD.

## Test Quality Rules

A good test:
- Fails without the intended behavior.
- Tests externally visible behavior, not private implementation detail.
- Has clear arrange/act/assert structure.
- Uses meaningful names and minimal fixtures.
- Covers the edge case that matters for the requirement.

A weak test:
- Only checks that a function was called.
- Mirrors implementation logic.
- Passes before the change.
- Requires broad brittle setup unrelated to the behavior.

## User-Facing Output

Report TDD evidence as:

```
Behavior: ...
Red: <command> -> <expected failure>
Green: <command> -> <pass>
Broader check: <command> -> <pass/fail>
Refactor: <none or summary>
```

## Exceptions

If automated testing is not feasible, say so explicitly and explain why. Ask the user whether to proceed with a manual verification plan. Do not silently downgrade TDD.

## Handoffs

- Bug not understood -> superpowers-systematic-debugging before TDD.
- Plan task needs implementation -> use this inside superpowers-executing-plans.
- Tests pass and code complete -> superpowers-requesting-code-review.
- Before claiming done -> superpowers-verification-before-completion.

## Verification Checklist

- [ ] A failing test was written before production code or the recovery path was documented.
- [ ] The failure was inspected and was meaningful.
- [ ] The implementation was minimal.
- [ ] Targeted test passed after implementation.
- [ ] Relevant broader tests passed or failures were explained.
- [ ] Refactor happened only while green.

## Common Pitfalls

1. Writing a test after implementation and calling it TDD.
2. Accepting any failure as the red step without checking the reason.
3. Writing more code than needed to pass the test.
4. Testing private implementation instead of behavior.
5. Treating manual verification as equivalent to automated tests.
