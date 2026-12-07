# superpowers-writing-skills

> Reference copy of Hermes skill `superpowers-writing-skills`. Installed under `~/.hermes/skills/superpowers-gpt/superpowers-writing-skills/SKILL.md`.

---

---
name: superpowers-writing-skills
description: Superpowers-prefixed skill. Use when creating or revising workflow skills;
  requires behavior-first design, pressure tests, metadata, and install/readiness
  validation.
version: 1.0.0
author: GPT-compatible rewrite for CB
license: MIT
metadata:
  hermes:
    tags:
    - superpowers
    - skills
    - authoring
    - documentation
    - workflow
    - testing
    related_skills:
    - superpowers-using-superpowers
    - superpowers-brainstorming
    - superpowers-verification-before-completion
---

# Writing Skills

## Overview

Writing-skills creates durable workflow instructions that reliably change agent behavior. A skill is not just prose. It is a reusable operating procedure with triggers, gates, protocol, outputs, pitfalls, and verification.

Write skills in original wording. Do not copy third-party skill text verbatim. Preserve concepts by re-expressing behavior and adapting it to the target runtime.

## When to Use

Use when:
- Creating a new skill pack.
- Revising an existing skill.
- Capturing a workflow the user will reuse.
- Porting a workflow from another agent/runtime.
- A previous skill was too vague to guide behavior.

Do not use when:
- The knowledge is temporary task progress; use session notes, not memory/skills.
- The task belongs in a one-off plan rather than a durable workflow.

## Hard Gates

- Define the behavior before writing the prose.
- Include triggers and non-triggers.
- Include hard gates or stop conditions where mistakes are costly.
- Include an output contract when the skill produces user-facing artifacts.
- Validate installation format before calling the skill done.
- Pressure-test with adversarial scenarios.

## Protocol

1. Identify the recurring problem.
2. Identify the failure mode the skill prevents.
3. Define when the skill must load.
4. Define when it must not load.
5. Write the protocol as numbered actions.
6. Add hard gates and red flags.
7. Add handoffs to related skills.
8. Add verification checklist.
9. Add common pitfalls.
10. Test the skill against scenarios that tempt the agent to skip it.
11. Revise until the correct behavior is hard to miss.

## Skill Design Protocol

Use the protocol above as the minimum. For complex skills, add examples, templates, or references that make the desired behavior testable in future sessions.

## Required Hermes Structure

For an installable Hermes skill, use:

```
skills/<category>/<skill-name>/SKILL.md
```

Each SKILL.md starts with YAML frontmatter:

```
---
name: skill-name
description: "Use when <trigger>; <behavior>."
version: 1.0.0
author: ...
license: MIT
metadata:
  hermes:
    tags: [tag1, tag2]
    related_skills: [other-skill]
---
```

Then include a non-empty body with actionable content.

## Recommended Sections

- Overview
- When to Use
- Hard Gates
- Protocol
- Output Format or Artifact Contract
- Tool Expectations, if relevant
- Handoffs
- Verification Checklist
- Common Pitfalls

Add examples or references when the skill is complex.

## Pressure Tests

Test the draft against scenarios like:
- User asks to skip the process.
- Task looks trivial but has hidden ambiguity.
- Tool output is stale.
- Review feedback is wrong.
- A worker claims success without evidence.
- The skill conflicts with another skill.

For each scenario, ask: would the skill force the right behavior?

## Porting From Another Runtime

When adapting a workflow from another agent:
- Preserve behavior, not exact wording.
- Replace runtime-specific primitives with target-runtime equivalents.
- Explicitly define what was automatic in the source runtime.
- Avoid claiming full parity until triggers, gates, protocols, and validation are all represented.
- Document known differences.

## Verification Checklist

- [ ] The skill solves a recurring class of work.
- [ ] Triggers and non-triggers are clear.
- [ ] Hard gates prevent the main failure modes.
- [ ] Protocol is executable without hidden context.
- [ ] Handoffs are explicit.
- [ ] Frontmatter is valid for Hermes.
- [ ] The skill passed pressure tests.
- [ ] Wording is original and copyright-safe.

## Common Pitfalls

1. Writing inspirational guidance instead of operational rules.
2. Omitting the situations where the skill should not be used.
3. Forgetting install metadata.
4. Copying source material too closely when porting.
5. Claiming parity based on filenames rather than behavior.
