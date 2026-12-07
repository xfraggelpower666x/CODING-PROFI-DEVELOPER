# superpowers-finishing-a-development-branch

> Reference copy of Hermes skill `superpowers-finishing-a-development-branch`. Installed under `~/.hermes/skills/superpowers-gpt/superpowers-finishing-a-development-branch/SKILL.md`.

---

---
name: superpowers-finishing-a-development-branch
description: 'Superpowers-prefixed skill. Use when implementation and review are complete
  and the user needs a safe final branch decision: PR, merge, keep, or discard.'
version: 1.0.0
author: GPT-compatible rewrite for CB
license: MIT
metadata:
  hermes:
    tags:
    - superpowers
    - git
    - branch
    - release
    - pr
    - cleanup
    - verification
    related_skills:
    - superpowers-using-git-worktrees
    - superpowers-verification-before-completion
    - superpowers-requesting-code-review
    - superpowers-receiving-code-review
---

# Finishing a Development Branch

## Overview

Finishing-a-development-branch is the end-of-branch workflow. It verifies the branch state, presents clear end-state choices, executes the user's choice, and cleans up intentionally.

The branch is not finished just because implementation is done. It is finished when its state is verified and the user chooses what should happen to it.

## When to Use

Use when:
- Implementation, review, and verification are complete.
- The user asks to merge, PR, ship, finish, clean up, or discard work.
- A worktree/branch created for a task needs closure.

Do not use when:
- Tests or review have not run; use superpowers-requesting-code-review and superpowers-verification-before-completion first.
- The branch has unresolved blockers.

## Hard Gates

- Do not merge, delete, or discard without explicit user choice.
- Do not hide uncommitted or untracked changes.
- Do not claim branch readiness without fresh tests/review evidence.
- Do not remove a worktree before useful changes are preserved or intentionally discarded.

## Protocol

1. Identify repo root and current branch.
2. Check status:
   `git status --short --branch`
3. Check worktree list if applicable:
   `git worktree list`
4. Identify base branch and ahead/behind state.
5. Show uncommitted/untracked changes.
6. Confirm verification evidence: tests, review, build, lint as relevant.
7. If not verified, run superpowers-verification-before-completion first.
8. Present final options:
   - Open PR.
   - Merge locally.
   - Keep branch/worktree for later.
   - Discard branch/worktree.
   - Do nothing yet.
9. Execute only the selected option.
10. Verify the result and report final state.

## Option Details

### Open PR
- Ensure branch is pushed or ask before pushing.
- Use the repository's PR tool if available.
- Include summary, tests run, and review status.
- Report PR URL or failure.

### Merge Locally
- Confirm target branch.
- Ensure working tree is clean or intentionally staged.
- Switch to target branch.
- Pull/update if appropriate.
- Merge the feature branch.
- Run post-merge verification.

### Keep Branch
- State path, branch name, and remaining state.
- Do not clean up worktree.

### Discard Branch/Worktree
- Show what will be lost.
- Require explicit confirmation for destructive cleanup.
- Remove worktree and branch only after confirmation.

## Uncommitted Changes

If uncommitted changes exist:
- Ask whether to commit, stash, or leave them.
- Do not merge or delete until they are addressed.
- If they are generated artifacts, confirm before deleting.

## User-Facing Summary

```
Branch: <name>
Base: <target>
Status: <clean/dirty/ahead/behind>
Verification: <evidence>
Options:
1. Open PR
2. Merge locally
3. Keep for later
4. Discard/cleanup
```

## Verification Checklist

- [ ] Current branch and base branch are known.
- [ ] Working tree status is known.
- [ ] Tests/review/build evidence is fresh enough for the decision.
- [ ] User explicitly chose the end state.
- [ ] Any destructive action was confirmed.
- [ ] Final state was verified after action.

## Common Pitfalls

1. Merging just because tests passed.
2. Deleting a branch with unpushed useful commits.
3. Forgetting untracked files.
4. Cleaning up a worktree before confirming the user's desired end state.
5. Reporting "done" without showing what happened to the branch.
