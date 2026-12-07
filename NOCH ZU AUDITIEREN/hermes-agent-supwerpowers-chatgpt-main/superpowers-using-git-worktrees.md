# superpowers-using-git-worktrees

> Reference copy of Hermes skill `superpowers-using-git-worktrees`. Installed under `~/.hermes/skills/superpowers-gpt/superpowers-using-git-worktrees/SKILL.md`.

---

---
name: superpowers-using-git-worktrees
description: Superpowers-prefixed skill. Use when starting non-trivial git work that
  should be isolated from the main checkout or parallel branches.
version: 1.0.0
author: GPT-compatible rewrite for CB
license: MIT
metadata:
  hermes:
    tags:
    - superpowers
    - git
    - worktree
    - branches
    - isolation
    - workflow
    related_skills:
    - superpowers-using-superpowers
    - superpowers-writing-plans
    - superpowers-executing-plans
    - superpowers-finishing-a-development-branch
---

# Using Git Worktrees

## Overview

Using-git-worktrees creates an isolated workspace for non-trivial branch work. It protects the main checkout, enables parallel efforts, and makes cleanup explicit.

A worktree is not required for every edit. Use it when isolation reduces risk.

## When to Use

Use when:
- Starting a feature, bug fix, or experiment in a git repo.
- Multiple agents/branches may run in parallel.
- The current checkout has unrelated work.
- You need to preserve a clean baseline.

Do not use when:
- The task is read-only.
- The repo is not under git.
- The user explicitly wants edits in the current working tree.
- The change is tiny and isolation would add more risk than value.

## Hard Gates

- Check git status before creating or switching workspaces.
- Do not overwrite or discard user changes.
- Use a clear branch/worktree name tied to the task.
- Verify the worktree path and branch after creation.
- Clean up only after confirming the user no longer needs the workspace.

## Protocol

1. Confirm the current directory is a git repo:
   `git rev-parse --show-toplevel`
2. Check status:
   `git status --short --branch`
3. Identify base branch:
   `git branch --show-current` and/or `git remote show origin`.
4. Choose a branch name:
   `feat/<short-task>`, `fix/<short-bug>`, or user-specified name.
5. Choose a worktree path outside the main checkout, commonly a sibling directory.
6. Create the worktree:
   `git worktree add ../<repo>-<task> -b <branch> <base>`
7. Verify:
   `git -C ../<repo>-<task> status --short --branch`
8. Run baseline checks if the plan requires them.
9. Do all implementation inside the worktree.
10. At finish, hand off to superpowers-finishing-a-development-branch.

## Existing Branch Handling

If the branch already exists:
- Use `git worktree list` to see whether it is already checked out.
- If already checked out, use that path rather than creating a conflicting worktree.
- If not checked out, create a worktree for the existing branch without `-b`.
- Never force-delete or reset an existing branch without explicit approval.

## Dirty Workspace Handling

If current workspace has changes:
- Determine whether they are related.
- If unrelated, do not mix them into the new task.
- Ask whether to stash, commit, or leave them untouched if action is needed.
- Prefer creating the new worktree from a clean base rather than carrying dirt forward.

## Cleanup

Before cleanup:
- Ensure branch work is committed, PR'd, merged, or intentionally discarded.
- Run `git worktree list`.
- Remove with `git worktree remove <path>` only when safe.
- Prune stale metadata with `git worktree prune` if needed.

## Verification Checklist

- [ ] Repo root and current status were checked.
- [ ] Base branch and new branch name are clear.
- [ ] Worktree path was verified after creation.
- [ ] No unrelated user changes were overwritten.
- [ ] Cleanup was intentional and safe.

## Common Pitfalls

1. Creating a worktree from the wrong base branch.
2. Editing in the original checkout after creating the worktree.
3. Ignoring a dirty workspace.
4. Reusing a vague branch name like `test`.
5. Removing a worktree before preserving useful work.
