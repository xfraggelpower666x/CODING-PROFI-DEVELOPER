#!/usr/bin/env python3
"""Offline static validation. Run from anywhere: python tests/test_package.py"""
from pathlib import Path
import json, re, hashlib
R=Path(__file__).resolve().parents[1]
palette=['#00F5FF','#FFE600','#FF1493','#BA55FF','#247CFF','#FF244A','#39FF14']
theme=json.loads((R/'assets/theme.json').read_text(encoding='utf-8'))
board=json.loads((R/'assets/dashboard_schema.json').read_text(encoding='utf-8'))
skill=(R/'SKILL.md').read_text(encoding='utf-8')
assert len(theme['palette'])==7
assert [c['hex'] for c in theme['palette']]==palette
assert len(set(palette))==7
assert all(re.fullmatch(r'#[0-9A-F]{6}',h) for h in palette)
assert all(h in (R/'references/color-semantics.md').read_text(encoding='utf-8') for h in palette)
assert board['system_id']=='CHAOS-MASTER-PRO-2.0'
assert board['free_response_enabled'] is True
assert board['clock']['berlin']['timezone']=='Europe/Berlin'
assert board['clock']['chicago']['timezone']=='America/Chicago'
assert board['savegames']==[] and board['active_user'] is None
assert all(s in skill for s in ['SEMANTIC','CAUSAL','RELATIONAL','EMERGENT','VISUAL'])
assert all((R/p).is_file() for p in ['README.md','SOURCE_AUDIT.md','references/dashboard.md','references/interaction.md'])
manifest=json.loads((R/'MANIFEST.json').read_text(encoding='utf-8'))
for rec in manifest['files']:
 data=(R/rec['path']).read_bytes()
 assert len(data)==rec['bytes'] and hashlib.sha256(data).hexdigest()==rec['sha256'],rec['path']
print('PASS: 13 structural/color/schema/hash checks; %d files verified' % len(manifest['files']))
