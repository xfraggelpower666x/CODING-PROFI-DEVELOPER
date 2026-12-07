# superpowers-systematic-debugging

> Reference copy of Hermes skill `superpowers-systematic-debugging`. Installed under `~/.hermes/skills/superpowers-gpt/superpowers-systematic-debugging/SKILL.md`.

---

---
name: superpowers-systematic-debugging
description: Superpowers-prefixed skill. Use for bugs, failed tests, broken builds,
  regressions, and surprising behavior; requires evidence-first root-cause analysis
  before fixes.
version: 1.0.0
author: GPT-compatible rewrite for CB
license: MIT
metadata:
  hermes:
    tags:
    - superpowers
    - debugging
    - root-cause
    - testing
    - diagnosis
    - regression
    related_skills:
    - superpowers-using-superpowers
    - superpowers-test-driven-development
    - superpowers-verification-before-completion
    - superpowers-dispatching-parallel-agents
---

# Systematic Debugging

## Overview

Systematic-debugging prevents random patching. The workflow is evidence first: reproduce the problem, narrow the surface area, form one hypothesis at a time, test it, identify the root cause, then apply the smallest fix.

The goal is not to make the symptom disappear once. The goal is to understand why it happened and prove the fix addresses that cause.

## When to Use

Use for:
- Failed tests or builds.
- Regressions.
- Production or runtime bugs.
- Performance problems.
- Weird behavior that is not yet explained.
- Any situation where a previous attempted fix failed.

Do not use for:
- Known, diagnosed changes ready for implementation; use TDD/superpowers-executing-plans.
- Pure design questions; use superpowers-brainstorming.

## Hard Gates

- Do not patch before reproducing or collecting enough evidence to understand the failure.
- Do not apply multiple speculative fixes at once.
- If two fix attempts fail, stop and reassess the diagnosis.
- Do not call a symptom change a root cause.
- Add a regression test when feasible.

## Protocol

1. Capture the exact failure: command, input, stack trace, logs, environment, expected vs actual.
2. Reproduce the failure with the smallest command or scenario available.
3. Determine whether the failure is new, intermittent, environment-specific, or deterministic.
4. Inspect recent changes and nearby code.
5. Form one hypothesis.
6. Design the smallest check that can disprove or support it.
7. Run the check and record the result.
8. Repeat until root cause is identified.
9. Write or update a regression test if feasible.
10. Apply the smallest fix.
11. Run the regression check and broader relevant suite.
12. Explain root cause, fix, and verification evidence.

## Evidence Tools

Use appropriate evidence:
- Logs and stack traces.
- Git diff/history.
- Targeted tests.
- Minimal reproduction scripts.
- Instrumentation or temporary debug output.
- Comparison between working and broken versions.
- Dependency/version checks.

Remove temporary instrumentation after the fix unless it is intentionally kept as useful logging.

## Failed Fix Rule

After a failed fix attempt:
- Record what changed and what happened.
- Do not try another patch until the hypothesis is updated.

After two failed attempts:
- Stop patching.
- Re-summarize evidence.
- Identify what you still do not know.
- Consider dispatching parallel agents for independent hypotheses if the search space is broad.

## Root Cause Statement

Before fixing, be able to say:

```
Root cause: <specific cause>
Evidence: <what proves it>
Fix strategy: <minimal change>
Regression check: <test/command>
```

If you cannot fill this in, continue diagnosing.

## Handoffs

- Broad independent hypotheses -> superpowers-dispatching-parallel-agents.
- Root cause found and behavior needs code -> superpowers-test-driven-development.
- Fix complete -> superpowers-requesting-code-review.
- Before saying fixed -> superpowers-verification-before-completion.

## Verification Checklist

- [ ] Failure was reproduced or evidence was sufficient to explain why not.
- [ ] Hypotheses were tested one at a time.
- [ ] Root cause was identified before the fix.
- [ ] Fix was minimal and targeted.
- [ ] Regression test/check exists where feasible.
- [ ] Relevant broader verification passed.
- [ ] Temporary debug artifacts were removed or justified.

## Common Pitfalls

1. Changing code because it "looks suspicious".
2. Applying several fixes and not knowing which mattered.
3. Treating a passing run as proof when the bug is intermittent.
4. Fixing the symptom but not the cause.
5. Continuing to patch after repeated failures without reassessing.
