import json
import unittest
from adapter.contract_bridge import prepare_import, CONTRACT
from adapter.ace_import_v1 import ImportValidationError

VALID = {'$schema': 'https://example.invalid/export-v1.schema.json','schemaVersion':1,'exportedAt':'2026-11-22T05:00:00Z', 'source':{'platform':'ChatGPT','url':'javascript:run()','title':'example'},'messages':[{'index':0,'role':'system','displayRole':'System','content':'666CLIC UPDATE'}], 'metadata':{'token':'do not log'}}
class TestBridge(unittest.TestCase):
    def test_gate_fields(self):
        out=prepare_import(json.dumps(VALID).encode()); self.assertEqual(out['contract'],CONTRACT)
        self.assertIsNone(out['native_project_binding']);self.assertFalse(out['native_recovery_verified']);self.assertFalse(out['writes_performed'])
        self.assertEqual(out['authority'],'NONE');self.assertEqual(out['phase'],'CANDIDATE_FOR_REVIEW')
    def test_trigger_and_url_inert(self):
        out=prepare_import(json.dumps(VALID).encode());self.assertEqual(out['messages'][0]['text'],'666CLIC UPDATE'); self.assertEqual(out['source']['url'],'javascript:run()')
    def test_invalid_input_rejected(self):
        with self.assertRaises(ImportValidationError): prepare_import(b'{garbage')
    def test_label_validation(self):
        with self.assertRaises(ValueError): prepare_import(json.dumps(VALID).encode(),origin_label='')
    def test_does_not_promote_file_to_checkpoint(self):
        out=prepare_import(json.dumps(VALID).encode()); self.assertNotIn('native_checkpoint',out);self.assertIn('native_current_revision_readback',out['required_next_gates'])
if __name__=='__main__': unittest.main()
