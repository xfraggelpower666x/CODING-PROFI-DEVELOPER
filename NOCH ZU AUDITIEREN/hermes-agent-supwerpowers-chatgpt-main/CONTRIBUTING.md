# Contributing

Thanks for taking an interest in Superpowers for Hermes Agent and ChatGPT.

This pack is meant to be practical, operational, and safe to use in real AI coding workflows. Contributions are welcome when they make the skills clearer, more accurate, easier to install, or easier to verify.

## Good Contributions

- Fix unclear wording or broken Markdown.
- Improve Hermes installation guidance.
- Add tested examples or smoke tests.
- Tighten triggers, hard gates, handoffs, or verification steps.
- Report gaps between the intended Superpowers workflow and this Hermes/ChatGPT adaptation.
- Suggest runtime adapters for other ChatGPT-compatible agent environments.

## Contribution Principles

- Preserve behavior, not exact wording from third-party sources.
- Keep all skill text original and copyright-safe.
- Prefer small, reviewable changes.
- Do not remove hard gates just to make the workflow feel faster.
- When changing behavior, explain the failure mode the change prevents.
- Keep the `superpowers-` prefix unless there is a deliberate compatibility reason to change it.

## Before Opening a Pull Request

Please check:

- The changed Markdown renders cleanly.
- Skill names match the files in this repository.
- Any new skill or major workflow change includes triggers, non-triggers, hard gates, protocol, handoffs, verification checklist, and common pitfalls.
- The README still accurately describes the pack.
- Claims about installation or runtime behavior have been tested or clearly marked as draft.

## Suggested Pull Request Format

```text
Summary:
- What changed?

Why:
- What problem or confusion does this address?

Validation:
- How did you check the change?

Notes:
- Any open questions or follow-up work?
```

## Issues

When opening an issue, include:

- Which skill or file is involved.
- What behavior you expected.
- What behavior you saw or what wording was confusing.
- Any Hermes, ChatGPT, or agent runtime details that matter.

## Attribution

This repository adapts the Superpowers workflow concepts for Hermes Agent and ChatGPT. Please keep contributions in original wording and avoid copying source skill text verbatim.
