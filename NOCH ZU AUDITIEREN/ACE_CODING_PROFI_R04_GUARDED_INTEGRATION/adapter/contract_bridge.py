"""Read-only ACE import handoff into the *existing* CODING PROFI evidence workflow.

No project binding, recoveries or executable calls happen in this module.
"""
from __future__ import annotations
from pathlib import Path
from typing import Any
from .ace_import_v1 import import_bytes, import_file

CONTRACT = 'coding-profi.external-chat-import.v1'

def prepare_import(raw: bytes, *, origin_label: str = 'user-supplied-file') -> dict[str, Any]:
    """Prepare a non-authoritative import receipt and inert content for review."""
    if not isinstance(origin_label, str) or not origin_label or len(origin_label) > 128:
        raise ValueError('invalid origin label')
    record = import_bytes(raw)
    return {
        'contract': CONTRACT,
        'authority': 'NONE',
        'trust': 'UNTRUSTED_INPUT',
        'phase': 'CANDIDATE_FOR_REVIEW',
        'origin_label': origin_label,
        'input_sha256': record['input_sha256'],
        'source': record['source'],
        'exported_at_raw': record['exported_at_raw'],
        'messages': record['messages'],
        'metadata': record['metadata'],
        'native_project_binding': None,
        'native_recovery_verified': False,
        'writes_performed': False,
        'required_next_gates': [
            'independent_source_and_project_verification',
            'native_current_revision_readback',
            'existing_checkpoint_and_rehydration_gates',
            'explicit_write_authorization_if_requested',
        ],
    }

def prepare_file(path: str | Path, *, origin_label: str = 'user-supplied-file') -> dict[str, Any]:
    from .ace_import_v1 import MAX_BYTES
    with Path(path).open('rb') as stream:
        raw = stream.read(MAX_BYTES + 1)
    return prepare_import(raw, origin_label=origin_label)
