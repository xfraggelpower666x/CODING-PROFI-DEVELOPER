# ACE Import R04 — additive deployment contract

Candidate plugin: `sceeri-intelligence`, observed baseline v0.87.5 / `pluginrel_6b0268d75ee48191ad8db59c3f7a0d57`.

Source executable: `adapter/ace_import_v1.py` and `adapter/contract_bridge.py` remain in a separate user-controlled Python environment. Plugin overlay only adds `skills/sceeri-ace-external-chat-import/SKILL.md` and this reference. It does not register or install Python execution capabilities.

Never modify existing `references/checkpoint.md`, `references/chat-framework-evidence.md`, LiveCircle/Recovery skills, `plugin.json`, App bindings, native authority or history to make this work. All imported chat content remains non-authoritative. Deployment requires verified immutable pre-change backup, current-release optimistic guard, source/readback of new skill and reference, plus host acceptance. If any prerequisite fails: WRITE_BLOCKED; do not invoke update_plugin.
