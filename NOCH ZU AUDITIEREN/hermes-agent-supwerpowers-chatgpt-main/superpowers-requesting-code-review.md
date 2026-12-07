# superpowers-requesting-code-review

> Reference copy of Hermes skill `superpowers-requesting-code-review`. Installed under `~/.hermes/skills/superpowers-gpt/superpowers-requesting-code-review/SKILL.md`.

---

---
name: superpowers-requesting-code-review
description: Superpowers-prefixed skill. Use after meaningful changes and before commit,
  push, merge, or completion; requires independent review of diff, risks, and verification
  evidence.
version: 1.0.0
author: GPT-compatible rewrite for CB
license: MIT
metadata:
  hermes:
    tags:
    - superpowers
    - code-review
    - quality
    - security
    - pre-commit
    - verification
    related_skills:
    - superpowers-receiving-code-review
    - superpowers-verification-before-completion
    - superpowers-subagent-driven-development
    - superpowers-finishing-a-development-branch
---

# Requesting Code Review

## Overview

Requesting-code-review obtains an independent review before work is treated as complete. It focuses on the diff, the intent, the tests run, and the risks. The reviewer must not be the same context that authored the work when an independent context is available.

Review is a gate, not a rubber stamp.

## When to Use

Use:
- After meaningful code changes.
- Before commit, push, merge, or PR readiness.
- After each significant subagent task.
- Before telling the user that implementation is done.

Skip only for trivial documentation or formatting changes, and state that review was skipped because the change was non-behavioral.

## Hard Gates

- Do not rely solely on self-review for non-trivial changes.
- Review the actual diff, not a vague summary.
- Separate blockers from suggestions.
- Fix blockers before proceeding.
- Do not ask for review while the worktree is in an unknown state.

## Protocol

1. Gather git status and diff.
2. Identify the review base: staged diff, working tree diff, branch diff, or specific commit range.
3. Gather verification evidence: tests/lint/build commands and results.
4. Scan for obvious security issues: secrets, shell injection, unsafe deserialization, SQL injection, path traversal, auth bypass.
5. Prepare review packet.
6. Send to an independent reviewer/subagent when available.
7. Require findings grouped by severity.
8. Evaluate findings.
9. Fix blockers through superpowers-receiving-code-review or a focused fix loop.
10. Re-run affected verification after fixes.
11. Record review result.

## Review Packet Format

```
Intent: <what the change should accomplish>
Base/diff range: <git range or files>
Changed files: <list>
Verification already run:
- <command> -> <result>
Known risks or constraints:
- ...
Diff:
<diff or per-file excerpts>

Reviewer task:
- Find correctness, security, regression, and maintainability issues.
- Mark each as blocker, concern, or suggestion.
- Do not request unrelated scope.
```

## Severity Rules

Blocker:
- Security issue.
- Logic bug.
- Failing required test.
- Missing required behavior.
- Data loss or migration risk.
- Unhandled error path likely to fail.

Concern:
- Edge case risk.
- Weak test coverage.
- Maintainability issue that may matter soon.

Suggestion:
- Style, naming, minor cleanup, optional refactor.

Only blockers prevent completion. Concerns require explicit disposition. Suggestions may be recorded.

## Fallback When No Independent Reviewer Exists

If no independent reviewer/subagent is available:
- Perform an adversarial self-review against the same review packet.
- Say explicitly that the review was not independent.
- Do not claim "independent review passed".
- Increase reliance on objective checks: tests, lint, type checks, static scans, and focused diff inspection.
- If the change is high-risk, ask the user whether to pause until independent review is available.

Fallback review is acceptable as a temporary safety measure, not as equivalent parity with a fresh reviewer.

## Red Flags

- Reviewer returns only "looks good" without evidence.
- Review was based on a summary, not the diff.
- Author argues against every finding without checking code.
- Fixes are made without re-running tests.
- Suggestions are treated as mandatory and cause scope creep.

## Handoffs

- Review feedback received -> superpowers-receiving-code-review.
- Blocker requires debugging -> superpowers-systematic-debugging.
- Review passed -> superpowers-verification-before-completion.
- Branch closure after review -> superpowers-finishing-a-development-branch.

## Verification Checklist

- [ ] Actual diff or commit range was reviewed.
- [ ] Review context included intent and verification evidence.
- [ ] Reviewer was independent when possible.
- [ ] Findings were classified by severity.
- [ ] Blockers were fixed and reverified.
- [ ] Suggestions did not cause uncontrolled scope expansion.

## Common Pitfalls

1. Asking "please review" without intent, diff, or test evidence.
2. Treating self-review as independent review.
3. Ignoring a blocker because tests pass.
4. Implementing optional suggestions as if required.
5. Forgetting to re-review or retest after fixes.
