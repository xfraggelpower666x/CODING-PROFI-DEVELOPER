import importlib.util
from pathlib import Path
import unittest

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
if __name__=="__main__": unittest.main()
