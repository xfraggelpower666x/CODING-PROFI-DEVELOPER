"""Isolated ACE export-v1 JSON importer; not a native recovery implementation.

Original implementation, Python standard library only. Inputs are untrusted DATA.
"""
from __future__ import annotations

import hashlib
import json
import re
from datetime import datetime
from pathlib import Path
from typing import Any

MAX_BYTES = 8 * 1024 * 1024
MAX_MESSAGES = 10000
MAX_CONTENT_CHARS = 250000
ROLES = frozenset({'user', 'assistant', 'system', 'tool', 'artifact', 'unknown'})
TOP_FIELDS = {'$schema', 'schemaVersion', 'exportedAt', 'source', 'messages', 'metadata'}
SOURCE_FIELDS = {'platform', 'url', 'title'}
MESSAGE_FIELDS = {'index', 'role', 'displayRole', 'content'}
SCHEMA_PATTERN = re.compile(r'(^|/)export-v1\.schema\.json$', re.I)

class ImportValidationError(ValueError):
    """Input contract violation; errors never echo user-supplied content."""


def _object_pairs_no_duplicates(pairs: list[tuple[str, Any]]) -> dict[str, Any]:
    result = {}
    for key, value in pairs:
        if key in result:
            raise ImportValidationError('duplicate JSON object key')
        result[key] = value
    return result


def _required_exact(value: Any, fields: set[str], context: str) -> None:
    if not isinstance(value, dict) or set(value) != fields:
        raise ImportValidationError(f'{context}: required/allowed fields mismatch')


def _string(value: Any, label: str, *, allow_empty: bool = False) -> None:
    if not isinstance(value, str) or len(value) > MAX_CONTENT_CHARS or (not allow_empty and not value.strip()):
        raise ImportValidationError(f'{label}: invalid string')


def _date(value: Any) -> None:
    _string(value, 'exportedAt')
    try:
        parsed = datetime.fromisoformat(value.replace('Z', '+00:00'))
    except ValueError as e:
        raise ImportValidationError('exportedAt: invalid ISO timestamp') from e
    if parsed.tzinfo is None or parsed.utcoffset() is None:
        raise ImportValidationError('exportedAt: timezone required')


def import_bytes(raw: bytes) -> dict[str, Any]:
    """Read ACE v1 bytes and return inert normalized data, not a project binding."""
    if not isinstance(raw, bytes) or len(raw) > MAX_BYTES:
        raise ImportValidationError('input exceeds byte limit or is not bytes')
    digest = hashlib.sha256(raw).hexdigest()
    try:
        doc = json.loads(raw.decode('utf-8-sig'), object_pairs_hook=_object_pairs_no_duplicates,
                         parse_constant=lambda _: (_ for _ in ()).throw(ImportValidationError('nonfinite JSON number')))
    except (UnicodeDecodeError, json.JSONDecodeError) as e:
        raise ImportValidationError('invalid UTF-8 or JSON') from e
    _required_exact(doc, TOP_FIELDS, 'export')
    _string(doc['$schema'], '$schema')
    if not SCHEMA_PATTERN.search(doc['$schema'].split('?', 1)[0]):
        raise ImportValidationError('unsupported export schema')
    if type(doc['schemaVersion']) is not int or doc['schemaVersion'] != 1:
        raise ImportValidationError('unsupported schemaVersion')
    _date(doc['exportedAt'])
    source = doc['source']
    _required_exact(source, SOURCE_FIELDS, 'source')
    for field in ('platform', 'title'):
        _string(source[field], f'source.{field}')
    if source['url'] is not None:
        _string(source['url'], 'source.url', allow_empty=True)
    metadata = doc['metadata']
    if not isinstance(metadata, dict):
        raise ImportValidationError('metadata: expected object')
    for key, val in metadata.items():
        if len(key) > 200 or isinstance(val, (dict, list)) or not (val is None or type(val) in (str, float, int, bool)):
            raise ImportValidationError('metadata: invalid scalar')
        if isinstance(val, str) and len(val) > MAX_CONTENT_CHARS:
            raise ImportValidationError('metadata: value too long')
    messages = doc['messages']
    if not isinstance(messages, list) or len(messages) > MAX_MESSAGES:
        raise ImportValidationError('messages: invalid list or length')
    result = []
    for i, msg in enumerate(messages):
        _required_exact(msg, MESSAGE_FIELDS, f'message[{i}]')
        if type(msg['index']) is not int or msg['index'] != i:
            raise ImportValidationError(f'message[{i}]: nonsequential index')
        if not isinstance(msg['role'], str) or msg['role'] not in ROLES:
            raise ImportValidationError(f'message[{i}]: unsupported role')
        _string(msg['displayRole'], f'message[{i}].displayRole')
        _string(msg['content'], f'message[{i}].content', allow_empty=True)
        result.append({'source_index': i, 'role': msg['role'],
                       'display_role': msg['displayRole'], 'text': msg['content'],
                       'timestamp_raw': None})
    return {'adapter': 'ace-export-v1', 'status': 'UNTRUSTED_IMPORT',
            'input_sha256': digest, 'source': source.copy(),
            'exported_at_raw': doc['exportedAt'], 'messages': result,
            'metadata': metadata.copy(), 'warnings': [],
            'native_project_binding': None, 'native_recovery_verified': False}


def import_file(path: Path | str) -> dict[str, Any]:
    path = Path(path)
    if path.stat().st_size > MAX_BYTES:
        raise ImportValidationError('input exceeds byte limit')
    with path.open('rb') as stream:
        raw = stream.read(MAX_BYTES + 1)
    return import_bytes(raw)


def import_batch(files: list[Path | str]) -> list[dict[str, Any]]:
    """Per-file failure isolation; returns receipts without error-text leakage."""
    receipts = []
    for index, path in enumerate(files):
        try:
            value = import_file(path)
            receipts.append({'item': index, 'status': 'IMPORTED_UNTRUSTED', 'result': value})
        except (ImportValidationError, OSError, ValueError) as exc:
            receipts.append({'item': index, 'status': 'REJECTED', 'error_code': type(exc).__name__})
    return receipts
