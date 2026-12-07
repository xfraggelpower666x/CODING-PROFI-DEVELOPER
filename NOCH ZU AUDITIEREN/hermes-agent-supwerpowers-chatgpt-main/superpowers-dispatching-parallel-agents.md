# superpowers-dispatching-parallel-agents

> Reference copy of Hermes skill `superpowers-dispatching-parallel-agents`. Installed under `~/.hermes/skills/superpowers-gpt/superpowers-dispatching-parallel-agents/SKILL.md`.

---

---
name: superpowers-dispatching-parallel-agents
description: Superpowers-prefixed skill. Use when independent workstreams can safely
  run concurrently with isolated context and later synthesis.
version: 1.0.0
author: GPT-compatible rewrite for CB
license: MIT
metadata:
  hermes:
    tags:
    - superpowers
    - parallel
    - delegation
    - subagents
    - research
    - coordination
    related_skills:
    - superpowers-subagent-driven-development
    - superpowers-systematic-debugging
    - superpowers-using-superpowers
    - superpowers-verification-before-completion
---

# Dispatching Parallel Agents

## Overview

Dispatching-parallel-agents coordinates concurrent work only when tasks are independent. It is useful for research, broad debugging hypotheses, codebase exploration, and parallel reviews. It is dangerous when workers share mutable state or overlapping files.

Parallelism is a tool for independent work, not a substitute for thinking.

## When to Use

Use when:
- Several independent questions can be answered at the same time.
- Debugging has multiple plausible root-cause hypotheses.
- Different areas of a codebase can be inspected independently.
- You need multiple review perspectives.

Do not use when:
- Tasks edit the same files at the same time.
- One task depends on another's result.
- The user interaction is required inside each worker.
- The overhead exceeds the benefit.

## Hard Gates

- Do not parallelize until independence is explicit.
- Each worker gets one objective and bounded context.
- Workers must not perform conflicting side effects.
- Synthesize results after all workers finish.
- Verify any external side-effect claims before reporting success.

## Independence Test

Before dispatch, answer:
- Can worker A complete without worker B's result?
- Could both workers edit the same file/state? If yes, do not parallelize edits.
- Is each output independently useful?
- Is there a clear synthesis step?

If any answer is uncertain, sequence the tasks instead.

## Runtime Adapter

In Hermes, use batch `delegate_task` for genuinely independent work when available. Each task should receive its own goal, context, and toolsets. If delegation is unavailable, run the workstreams sequentially but preserve the same isolation discipline: one objective, bounded context, explicit output, then synthesis.

Sequential fallback is safer than fake parallelism. Do not say work was independently reviewed or parallelized unless it actually was.

## Protocol

1. Define the overall question or goal.
2. Split into independent work packets.
3. For each worker, specify:
   - objective
   - allowed files/sources/tools
   - prohibited actions
   - expected output format
   - verification requirement
4. Dispatch workers concurrently.
5. Wait for all results.
6. Check for contradictions, gaps, and unsupported claims.
7. Verify critical artifacts or side effects yourself.
8. Synthesize into a single recommendation or next action.

## Worker Packet Template

```
Goal: <single objective>
Context: <only what this worker needs>
Allowed actions: <read/search/test/etc.>
Do not: <edits/side effects/assumptions>
Return:
- findings
- evidence
- confidence
- recommended next step
```

## Synthesis

When results return:
- Group agreements.
- Highlight disagreements.
- Prefer evidence over confidence.
- Identify remaining unknowns.
- Decide whether to act, debug further, or ask the user.

## Handoffs

- Independent implementation tasks from a plan -> superpowers-subagent-driven-development.
- Independent debugging hypotheses -> superpowers-systematic-debugging after synthesis.
- Final action claim -> superpowers-verification-before-completion.

## Verification Checklist

- [ ] Tasks were genuinely independent.
- [ ] Worker scopes were narrow and non-overlapping.
- [ ] Side effects were prohibited or explicitly controlled.
- [ ] Results were synthesized, not pasted blindly.
- [ ] Critical claims were verified before final reporting.

## Common Pitfalls

1. Parallelizing overlapping edits.
2. Giving every worker the whole conversation.
3. Accepting worker self-reports without evidence.
4. Failing to reconcile contradictory results.
5. Creating more coordination work than sequential execution would require.
