import importlib.util
from pathlib import Path
import unittest
import json
import subprocess
import sys
import tempfile

spec = importlib.util.spec_from_file_location("ledger", Path(__file__).parents[1]/"scripts"/"acceptance_ledger.py")
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)

def record(**changes):
    c = dict(id="a",kind="unit",expected="ok",outcome="pass",revision="r1",observed="ok",evidence="log:1")
    c.update(changes)
    return dict(revision="r1",cases=[c])

class LedgerTests(unittest.TestCase):
    def test_pass(self): self.assertEqual(m.evaluate(record())["status"],"declared_pass")
    def test_stale(self): self.assertEqual(m.evaluate(record(revision="r0"))["pending"],["a"])
    def test_fail(self): self.assertEqual(m.evaluate(record(outcome="fail"))["status"],"failed")
    def test_blocked(self): self.assertEqual(m.evaluate(record(outcome="blocked"))["status"],"pending")
    def test_not_run(self): self.assertEqual(m.evaluate(record(outcome="not_run"))["status"],"pending")
    def test_missing_evidence(self):
        with self.assertRaises(ValueError): m.evaluate(record(evidence=""))
    def test_malformed_outcome(self):
        with self.assertRaises(ValueError): m.evaluate(record(outcome=[]))
    def test_empty(self):
        with self.assertRaises(ValueError): m.evaluate(dict(revision="r1",cases=[]))
    def test_duplicate(self):
        r=record();r["cases"]*=2
        with self.assertRaises(ValueError): m.evaluate(r)
    def test_dialog_needs_context(self):
        with self.assertRaises(ValueError): m.evaluate(record(kind="dialog"))
    def test_dialog(self):
        self.assertEqual(m.evaluate(record(kind="dialog",host="fixture",model="fixture",context="fixture"))["status"],"declared_pass")
    def test_failure_dominates_pending(self):
        r=record(outcome="fail");r["cases"].append(dict(id="b",kind="host",expected="ok",outcome="not_run"))
        self.assertEqual(m.evaluate(r)["status"],"failed")
    def test_exact_contradiction(self):
        with self.assertRaises(ValueError):
            m.evaluate(record(comparison="exact", observed="error"))
    def test_exact_agreement(self):
        self.assertEqual(m.evaluate(record(comparison="exact"))["status"], "declared_pass")
    def test_exact_failure(self):
        self.assertEqual(m.evaluate(record(comparison="exact", outcome="fail", observed="error"))["status"], "failed")
    def test_unknown_comparison(self):
        with self.assertRaises(ValueError):
            m.evaluate(record(comparison="unsupported"))
    def test_json_duplicate_fields_cli(self):
        valid = json.dumps(record())
        fixtures = [
            valid.replace('"outcome": "pass"', '"outcome": "fail", "outcome": "pass"'),
            valid.replace('"outcome": "pass"', '"outcome": "pass", "outcome": "pass"'),
            valid.replace('"outcome": "pass"', r'"outcome": "fail", "\u006futcome": "pass"'),
            valid.replace('"revision": "r1"', '"revision": "r0", "revision": "r1"', 1),
            valid.replace('"evidence": "log:1"', '"evidence": "a", "evidence": "b"'),
            valid.replace('"evidence": "log:1"', '"evidence": "log:1", "extra": {"x": 1, "x": 2}'),
        ]
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "record.json"
            for fixture in fixtures:
                with self.subTest(fixture=fixture):
                    path.write_text(fixture, encoding="utf-8")
                    run = subprocess.run([sys.executable, spec.origin, str(path)], capture_output=True, text=True, timeout=10)
                    self.assertEqual(run.returncode, 2)
                    self.assertIn("duplicate JSON field", run.stderr)
                    self.assertEqual(run.stdout, "")
            for outcome, status in [("pass", "declared_pass"), ("fail", "failed"), ("blocked", "pending")]:
                with self.subTest(outcome=outcome):
                    path.write_text(json.dumps(record(outcome=outcome)), encoding="utf-8")
                    run = subprocess.run([sys.executable, spec.origin, str(path)], capture_output=True, text=True, timeout=10)
                    self.assertEqual(run.returncode, 0, run.stderr)
                    self.assertEqual(json.loads(run.stdout)["status"], status)

if __name__=="__main__": unittest.main()
