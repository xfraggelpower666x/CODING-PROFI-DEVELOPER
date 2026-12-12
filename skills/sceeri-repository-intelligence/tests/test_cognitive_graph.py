import importlib.util
from pathlib import Path
import unittest
import json
import subprocess
import sys
import tempfile

spec=importlib.util.spec_from_file_location("cognitive_graph",Path(__file__).parents[1]/"scripts"/"cognitive_graph.py")
m=importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)

def node(i):
    return dict(id=i,kind="rule",scope="fixture",source="rules.md:1",revision="r1",status="documented")
def edge(i,a,b,relation="depends_on"):
    return {"id":i,"from":a,"to":b,"relation":relation,"source":"rules.md:2","revision":"r1","status":"documented"}
def graph():
    return dict(nodes=[node(i) for i in "abcd"],edges=[edge("x","a","b"),edge("y","b","c")])

class CognitiveGraphTests(unittest.TestCase):
    def test_valid(self): self.assertEqual(m.validate(graph()),set("abcd"))
    def test_transitive(self): self.assertEqual(m.affected(graph(),["a"]),list("abc"))
    def test_isolated(self): self.assertEqual(m.affected(graph(),["d"]),["d"])
    def test_empty_change(self): self.assertEqual(m.affected(graph(),[]),[])
    def test_unknown_change(self):
        with self.assertRaises(ValueError): m.affected(graph(),["z"])
    def test_duplicate_node(self):
        g=graph();g["nodes"].append(node("a"))
        with self.assertRaises(ValueError): m.validate(g)
    def test_dangling_edge(self):
        g=graph();g["edges"].append(edge("z","a","z"))
        with self.assertRaises(ValueError): m.validate(g)
    def test_duplicate_edge(self):
        g=graph();g["edges"].append(g["edges"][0])
        with self.assertRaises(ValueError): m.validate(g)
    def test_unverified_cause(self):
        g=graph();g["edges"][0]["relation"]="causes"
        with self.assertRaises(ValueError): m.validate(g)
    def test_verified_cause(self):
        g=graph();g["edges"][0].update(relation="causes",status="verified")
        self.assertEqual(m.validate(g),set("abcd"))
    def test_missing_provenance(self):
        g=graph();del g["nodes"][0]["source"]
        with self.assertRaises(ValueError): m.validate(g)
    def test_cycle(self):
        g=graph();g["edges"].append(edge("z","c","a"))
        self.assertEqual(m.affected(g,["c"]),list("abc"))
    def test_malformed_node_status(self):
        g=graph();g["nodes"][0]["status"]=[]
        with self.assertRaises(ValueError): m.validate(g)
    def test_malformed_edge_status(self):
        g=graph();g["edges"][0]["status"]={}
        with self.assertRaises(ValueError): m.validate(g)
    def test_claim_binding_and_stale(self):
        g=graph()
        g["edges"][0].update(relation="causes",status="verified",claim_id="c1",source="log:1")
        ledger=dict(revision="r1",cases=[dict(id="c1",kind="unit",expected="ok",observed="ok",outcome="pass",revision="r1",evidence="log:1")])
        self.assertEqual(m.claim_bindings(g,ledger)["declared_bound"],["x"])
        ledger["revision"]="r2"
        self.assertEqual(m.claim_bindings(g,ledger)["pending"],["x"])
    def test_unbound_cause_stays_pending(self):
        g=graph()
        g["edges"][0].update(relation="causes",status="verified")
        self.assertEqual(m.claim_bindings(g,dict(revision="r1",cases=[dict(id="c1",kind="unit",expected="ok",outcome="not_run")]))["pending"],["x"])
    def test_forged_result_rejected(self):
        g=graph()
        g["edges"][0].update(relation="causes",status="verified",claim_id="c1",source="log:1")
        ledger=dict(revision="r1",cases=[dict(id="c1",kind="unit",expected="ok",observed="error",outcome="fail",revision="r1",evidence="log:1")])
        with self.assertRaises(ValueError):
            m.claim_bindings(g,ledger,dict(passed=["c1"]))
        self.assertEqual(m.claim_bindings(g,ledger)["pending"],["x"])
    def test_strict_ledger_cli(self):
        g = graph()
        g["edges"][0].update(relation="causes", status="verified", claim_id="c1", source="log:1")
        ledger = dict(revision="r1", cases=[dict(id="c1", kind="unit", expected="ok", observed="ok", outcome="pass", revision="r1", evidence="log:1")])
        valid = json.dumps(ledger)
        negatives = [
            valid.replace('"outcome": "pass"', '"outcome": "fail", "outcome": "pass"'),
            valid.replace('"outcome": "pass"', r'"outcome": "fail", "\u006futcome": "pass"'),
            valid.replace('"revision": "r1"', '"revision": "r0", "revision": "r1"', 1),
            valid.replace('"evidence": "log:1"', '"evidence": "log:1", "extra": {"x": 1, "x": 2}'),
        ]
        with tempfile.TemporaryDirectory() as folder:
            graph_path = Path(folder) / "graph.json"
            ledger_path = Path(folder) / "ledger.json"
            graph_path.write_text(json.dumps(g), encoding="utf-8")
            cmd = [sys.executable, spec.origin, str(graph_path), "--ledger", str(ledger_path)]
            for fixture in negatives:
                with self.subTest(fixture=fixture):
                    ledger_path.write_text(fixture, encoding="utf-8")
                    run = subprocess.run(cmd, capture_output=True, text=True, timeout=10)
                    self.assertEqual(run.returncode, 2)
                    self.assertIn("duplicate JSON field", run.stderr)
                    self.assertEqual(run.stdout, "")
            for revision, outcome, expected in [("r1", "pass", ["x"]), ("r2", "pass", []), ("r1", "fail", [])]:
                with self.subTest(revision=revision, outcome=outcome):
                    ledger["revision"] = revision
                    ledger["cases"][0]["outcome"] = outcome
                    ledger_path.write_text(json.dumps(ledger), encoding="utf-8")
                    run = subprocess.run(cmd, capture_output=True, text=True, timeout=10)
                    self.assertEqual(run.returncode, 0, run.stderr)
                    self.assertEqual(json.loads(run.stdout)["claim_bindings"]["declared_bound"], expected)
            run = subprocess.run(cmd[:3], capture_output=True, text=True, timeout=10)
            self.assertEqual(run.returncode, 0, run.stderr)
            self.assertNotIn("claim_bindings", json.loads(run.stdout))
if __name__=="__main__": unittest.main()
