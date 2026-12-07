import sys, unittest, tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from adapter.ace_import_v1 import import_file, MAX_BYTES, ImportValidationError
from adapter.contract_bridge import prepare_file

class TestGuardedFile(unittest.TestCase):
    def test_oversized_file_denied(self):
        with tempfile.TemporaryDirectory() as tmp:
            f = Path(tmp) / "large.json"
            f.write_bytes(b"x" * (MAX_BYTES + 2))
            with self.assertRaises(ImportValidationError): import_file(f)
            with self.assertRaises(ImportValidationError): prepare_file(f)

    def test_overlay_does_not_register_runtime(self):
        s = (Path(__file__).resolve().parents[1] / "plugin_overlay/skills/sceeri-ace-external-chat-import/SKILL.md").read_text()
        self.assertIn("not** an executable importer", s)
        self.assertIn("UNTRUSTED_INPUT", s)
