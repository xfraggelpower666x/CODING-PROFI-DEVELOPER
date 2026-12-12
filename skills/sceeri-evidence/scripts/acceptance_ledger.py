"""Validate declared acceptance records; does not execute or authenticate tests."""
import argparse
import json
from pathlib import Path

KINDS = {"static", "unit", "integration", "dialog", "host", "visual"}
OUTCOMES = {"pass", "fail", "not_run", "blocked"}

def unique_fields(pairs):
    """Reject ambiguous JSON object fields before any outcome is evaluated."""
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("duplicate JSON field: " + key)
        result[key] = value
    return result

def evaluate(data):
    if not isinstance(data, dict):
        raise ValueError("record must be an object")
    rev = data.get("revision")
    cases = data.get("cases")
    if not isinstance(rev, str) or not rev.strip() or not isinstance(cases, list) or not cases:
        raise ValueError("revision and nonempty cases required")
    seen = set()
    result = {"passed": [], "failed": [], "pending": []}
    for case in cases:
        if not isinstance(case, dict):
            raise ValueError("case must be an object")
        for field in ("id", "kind", "expected", "outcome"):
            if not isinstance(case.get(field), str) or not case[field].strip():
                raise ValueError("missing case field: " + field)
        ident = case["id"]
        if ident in seen or case["kind"] not in KINDS or case["outcome"] not in OUTCOMES:
            raise ValueError("duplicate case or invalid kind/outcome")
        seen.add(ident)
        outcome = case["outcome"]
        if outcome in {"pass", "fail"}:
            for field in ("revision", "observed", "evidence"):
                if not isinstance(case.get(field), str) or not case[field].strip():
                    raise ValueError("executed case lacks " + field)
            if case["kind"] in {"host", "dialog"}:
                for field in ("host", "model", "context"):
                    if not isinstance(case.get(field), str) or not case[field].strip():
                        raise ValueError("host/dialog case lacks " + field)
        # Optional exact comparison for structured claims; prose remains unchanged.
        if "comparison" in case:
            if case["comparison"] != "exact":
                raise ValueError("unsupported comparison")
            if outcome in {"pass", "fail"}:
                equal = case["expected"] == case["observed"]
                if equal != (outcome == "pass"):
                    raise ValueError("declared outcome contradicts exact comparison")
        if outcome in {"not_run", "blocked"} or case.get("revision") != rev:
            result["pending"].append(ident)
        elif outcome == "fail":
            result["failed"].append(ident)
        else:
            result["passed"].append(ident)
    result["status"] = "failed" if result["failed"] else "pending" if result["pending"] else "declared_pass"
    result["scope"] = "record consistency only; no test execution or evidence authentication"
    return result

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("record", type=Path)
    args = parser.parse_args()
    try:
        print(json.dumps(evaluate(json.loads(args.record.read_text(encoding="utf-8"), object_pairs_hook=unique_fields)), ensure_ascii=False))
    except (ValueError, OSError) as exc:
        parser.exit(2, f"{exc}\n")

if __name__ == "__main__":
    main()
