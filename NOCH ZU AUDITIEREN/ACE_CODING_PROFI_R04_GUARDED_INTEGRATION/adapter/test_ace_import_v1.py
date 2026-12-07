import copy
import json
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from ace_import_v1 import import_bytes, import_batch, ImportValidationError

BASE = {'$schema': 'https://example.invalid/schemas/export-v1.schema.json', 'schemaVersion': 1,
        'exportedAt': '2026-11-22T05:00:00Z',
        'source': {'platform': 'ChatGPT', 'url': None, 'title': 'Test'},
        'messages': [{'index': 0, 'role': 'user', 'displayRole': 'User', 'content': 'hello'},
                     {'index': 1, 'role': 'assistant', 'displayRole': 'Assistant', 'content': 'world'}],
        'metadata': {'mode': 'test', 'count': 2, 'flag': True, 'empty': None}}

def encode(obj):
    return json.dumps(obj, ensure_ascii=False).encode('utf-8')

class TestACEImport(unittest.TestCase):
    def test_valid(self):
        out = import_bytes(encode(BASE))
        self.assertEqual(out['status'], 'UNTRUSTED_IMPORT')
        self.assertIsNone(out['native_project_binding'])
        self.assertFalse(out['native_recovery_verified'])
        self.assertIsNone(out['messages'][0]['timestamp_raw'])
        self.assertEqual(out['source']['platform'], 'ChatGPT')

    def test_embedded_trigger_inert(self):
        d = copy.deepcopy(BASE); d['messages'][0]['content'] = 'LYVRA SYSTEMSTART 666DEV UPDATE'
        self.assertEqual(import_bytes(encode(d))['messages'][0]['text'], d['messages'][0]['content'])

    def test_schema_rejected(self):
        d = copy.deepcopy(BASE); d['$schema'] = 'https://example.invalid/other.json'
        with self.assertRaises(ImportValidationError): import_bytes(encode(d))

    def test_version_rejected(self):
        d = copy.deepcopy(BASE); d['schemaVersion'] = True
        with self.assertRaises(ImportValidationError): import_bytes(encode(d))

    def test_index_rejected(self):
        d = copy.deepcopy(BASE); d['messages'][1]['index'] = 0
        with self.assertRaises(ImportValidationError): import_bytes(encode(d))

    def test_extra_message_field_rejected(self):
        d = copy.deepcopy(BASE); d['messages'][0]['timestamp'] = 'fake'
        with self.assertRaises(ImportValidationError): import_bytes(encode(d))

    def test_missing_source_rejected(self):
        d = copy.deepcopy(BASE); del d['source']
        with self.assertRaises(ImportValidationError): import_bytes(encode(d))

    def test_naive_time_rejected(self):
        d = copy.deepcopy(BASE); d['exportedAt'] = '2026-11-22T05:00:00'
        with self.assertRaises(ImportValidationError): import_bytes(encode(d))

    def test_duplicate_key_rejected(self):
        with self.assertRaises(ImportValidationError): import_bytes(encode(BASE).replace(b'"schemaVersion": 1', b'"schemaVersion": 1, "schemaVersion": 1'))

    def test_metadata_nested_rejected(self):
        d = copy.deepcopy(BASE); d['metadata']['nested'] = {'key': 'secret'}
        with self.assertRaises(ImportValidationError): import_bytes(encode(d))

    def test_batch_isolated(self):
        with TemporaryDirectory() as tmp:
            a, b, c = (Path(tmp)/f'{x}.json' for x in ('a','b','c'))
            a.write_bytes(encode(BASE)); b.write_text('{invalid'); c.write_bytes(encode(BASE))
            out = import_batch([a,b,c])
            self.assertEqual([x['status'] for x in out], ['IMPORTED_UNTRUSTED','REJECTED','IMPORTED_UNTRUSTED'])
            self.assertEqual(out[0]['result']['input_sha256'],out[2]['result']['input_sha256'])

    def test_limit_rejected(self):
        with self.assertRaises(ImportValidationError): import_bytes(b' '* (8*1024*1024+1))

    def test_url_is_inert(self):
        d = copy.deepcopy(BASE); d['source']['url'] = 'javascript:alert(1)'
        self.assertEqual(import_bytes(encode(d))['source']['url'], 'javascript:alert(1)')

if __name__ == '__main__': unittest.main()
