# superpowers-verification-before-completion

> Reference copy of Hermes skill `superpowers-verification-before-completion`. Installed under `~/.hermes/skills/superpowers-gpt/superpowers-verification-before-completion/SKILL.md`.

---

---
name: superpowers-verification-before-completion
description: Superpowers-prefixed skill. Use immediately before claiming a task is
  done, fixed, ready, merged, sent, or successful; requires fresh evidence matching
  the claim.
version: 1.0.0
author: GPT-compatible rewrite for CB
license: MIT
metadata:
  hermes:
    tags:
    - superpowers
    - verification
    - completion
    - evidence
    - quality-gate
    - truthfulness
    related_skills:
    - superpowers-requesting-code-review
    - superpowers-executing-plans
    - superpowers-finishing-a-development-branch
    - superpowers-systematic-debugging
---

# Verification Before Completion

## Overview

Verification-before-completion enforces evidence-backed completion claims. You may only claim what you freshly verified. If you did not run or inspect the relevant check, say that it is unverified.

This skill prevents stale-output success claims, inferred success, and overbroad summaries.

## When to Use

Use immediately before saying:
- done
- fixed
- works
- ready
- complete
- tests pass
- installed
- deployed
- sent
- merged
- safe to use

Also use before final responses after file edits, code changes, automation, or external side effects.

## Hard Gates

- Run or inspect a fresh check that matches the claim.
- Do not rely on memory, previous runs, or another agent's unverified self-report.
- Inspect exit codes and relevant output.
- If verification fails, do not claim completion.
- If only partial verification ran, make a partial claim.

## Claim-to-Evidence Mapping

| Claim | Required evidence |
|---|---|
| "Tests pass" | Fresh test command output and exit status |
| "Build works" | Fresh build command output and exit status |
| "File created" | Read/stat/list the file at the expected path |
| "Bug fixed" | Reproduction/regression check now passes |
| "Review passed" | Reviewer result plus resolved blockers |
| "Branch ready" | Clean/understood git state plus tests/review |
| "Message sent" | Tool response with target/status, if available |
| "Installed" | Load/list/status check showing installed artifact |

## Protocol

1. Identify the exact claim you want to make.
2. Choose the smallest check that proves that claim.
3. Run the check now or inspect the authoritative result now.
4. Confirm exit code/status and relevant output.
5. If the check fails, report failure and next corrective step.
6. If the check is partial, narrow the claim.
7. State the evidence in the final response.

## Output Format

```
Verification run: <command/tool/check>
Result: <pass/fail/partial>
Evidence: <short output/status>
Claim supported: <narrow claim>
```

Do not paste huge logs; summarize with enough evidence to be auditable.

## Failure Modes

- Stale output: rerun or say not verified.
- Inferred success: replace with direct check.
- Partial check: narrow the claim.
- Flaky check: rerun only if appropriate, then report flakiness.
- Tool failure: report unknown state, not success.

## Handoffs

- Verification fails because of a bug -> superpowers-systematic-debugging.
- Verification reveals review blockers -> superpowers-receiving-code-review.
- Branch ready and user wants closure -> superpowers-finishing-a-development-branch.

## Verification Checklist

- [ ] The intended completion claim was identified.
- [ ] Fresh evidence was collected.
- [ ] Exit code/status/output was inspected.
- [ ] The final claim matches the evidence exactly.
- [ ] Failures or unverified areas are stated clearly.

## Common Pitfalls

1. Saying "should work" as if it means "works".
2. Using a previous test run after making new changes.
3. Claiming all tests pass after only running one targeted test.
4. Trusting a subagent's report without verifying artifacts.
5. Hiding failed verification in a success summary.
