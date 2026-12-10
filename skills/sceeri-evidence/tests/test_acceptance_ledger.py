import importlib.util
from pathlib import Path
import unittest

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
if __name__=="__main__": unittest.main()
