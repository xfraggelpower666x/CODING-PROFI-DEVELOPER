"""Read-only validator for explicit cognitive graph claims; no language inference."""
import argparse
import json
import importlib.util
from pathlib import Path

RELATIONS = {"contains","implements","depends_on","activates","delegates","constrains",
             "reads","writes","produces","grounds","contradicts","verifies","possible_cause","causes"}
STATUSES = {"observed","documented","hypothesis","verified","unknown","stale"}

def validate(graph):
    if not isinstance(graph, dict):
        raise ValueError("graph must be an object")
    nodes, edges = graph.get("nodes"), graph.get("edges")
    if not isinstance(nodes,list) or not isinstance(edges,list):
        raise ValueError("nodes and edges must be arrays")
    ids = set()
    for n in nodes:
        if not isinstance(n,dict) or any(not isinstance(n.get(k),str) or not n[k].strip() for k in ("id","kind","scope","source","revision")):
            raise ValueError("node missing identity/provenance")
        if n["id"] in ids:
            raise ValueError("duplicate node")
        if not isinstance(n.get("status"), str) or n["status"] not in STATUSES:
            raise ValueError("invalid node status")
        ids.add(n["id"])
    edge_ids = set()
    for e in edges:
        if not isinstance(e,dict) or any(not isinstance(e.get(k),str) or not e[k].strip() for k in ("id","from","to","relation","source","revision")):
            raise ValueError("edge missing identity/provenance")
        if e["id"] in edge_ids or e["from"] not in ids or e["to"] not in ids:
            raise ValueError("duplicate edge or dangling endpoint")
        edge_ids.add(e["id"])
        if e["relation"] not in RELATIONS or not isinstance(e.get("status"), str) or e["status"] not in STATUSES:
            raise ValueError("invalid edge relation/status")
        if e["relation"] == "causes" and e["status"] != "verified":
            raise ValueError("unverified causal assertion; use possible_cause")
    return ids

def load_ledger_module():
    path = Path(__file__).resolve().parents[2] / "sceeri-evidence" / "scripts" / "acceptance_ledger.py"
    spec = importlib.util.spec_from_file_location("sceeri_acceptance_ledger", path)
    if spec is None or spec.loader is None:
        raise ValueError("ledger validator unavailable")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

def claim_bindings(graph, ledger, result=None):
    """Match declared causal edges to current passing ledger cases.
    Does not authenticate evidence or execute tests. Unbound edges stay pending.
    Recompute the ledger locally; an optional supplied result must agree.
    """
    validate(graph)
    evaluated = load_ledger_module().evaluate(ledger)
    if result is not None and result != evaluated:
        raise ValueError("supplied ledger result differs from local evaluation")
    result = evaluated
    revision = ledger["revision"]
    cases = {case["id"]: case for case in ledger["cases"]}
    passed = set(result["passed"])
    bound, pending = [], []
    for edge in graph["edges"]:
        if edge["relation"] != "causes":
            continue
        claim = edge.get("claim_id")
        case = cases.get(claim) if isinstance(claim, str) else None
        if (case is not None and claim in passed and edge["revision"] == revision
                and case.get("revision") == revision
                and case.get("evidence") == edge["source"]):
            bound.append(edge["id"])
        else:
            pending.append(edge["id"])
    return {"declared_bound": sorted(bound), "pending": sorted(pending),
            "scope": "declared correspondence only; no causal or host verification"}


def affected(graph, changed):
    """Conservative invalidation: traverse both endpoints of all explicit relations.
    This may overinclude; it cannot detect dependencies absent from the graph.
    """
    ids = validate(graph)
    if not isinstance(changed,list) or any(not isinstance(c,str) or c not in ids for c in changed):
        raise ValueError("unknown changed node")
    found = set(changed)
    while True:
        before = len(found)
        for e in graph["edges"]:
            if e["from"] in found or e["to"] in found:
                found.update((e["from"],e["to"]))
        if len(found)==before:
            return sorted(found)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("graph", type=Path)
    parser.add_argument("--ledger", type=Path, help="Optional declared acceptance ledger")
    parser.add_argument("--changed", nargs="*", default=[])
    args = parser.parse_args()
    try:
        g = json.loads(args.graph.read_text(encoding="utf-8"))
        ids = validate(g)
        output = {"nodes":len(ids),"edges":len(g["edges"]),"pending":affected(g,args.changed),
                  "scope":"explicit graph only; not a host or causal verification"}
        if args.ledger is not None:
            output["claim_bindings"] = claim_bindings(g, json.loads(args.ledger.read_text(encoding="utf-8"), object_pairs_hook=load_ledger_module().unique_fields))
        print(json.dumps(output,ensure_ascii=False))
    except (ValueError,OSError) as exc:
        parser.exit(2, f"{exc}\n")

if __name__ == "__main__":
    main()
