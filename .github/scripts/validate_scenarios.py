"""Check that every scenario folder has the required files and a well-formed exam.yaml."""
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2] / "scenarios"
REQUIRED = ["scenario.yaml", "README.md", "exam.yaml", "infra", "attack"]
DIFFICULTIES = {"easy", "medium", "hard"}
QUESTION_TYPES = {"choice", "short", "order"}

errors = []


def err(path, msg):
    errors.append(f"{path.relative_to(ROOT.parent)}: {msg}")


def check_meta(d):
    p = d / "scenario.yaml"
    meta = yaml.safe_load(p.read_text()) or {}
    for key in ("id", "title", "difficulty", "cloud"):
        if not meta.get(key):
            err(p, f"missing '{key}'")
    if meta.get("difficulty") and meta["difficulty"] not in DIFFICULTIES:
        err(p, f"difficulty must be one of {sorted(DIFFICULTIES)}")
    if not d.name.startswith("_") and meta.get("id") and meta["id"] != d.name:
        err(p, f"id '{meta['id']}' must match folder name '{d.name}'")


def check_exam(d):
    p = d / "exam.yaml"
    exam = yaml.safe_load(p.read_text()) or {}
    questions = exam.get("questions")
    if not isinstance(questions, list) or not questions:
        err(p, "'questions' must be a non-empty list")
        return
    seen = set()
    for i, q in enumerate(questions):
        where = f"question #{i + 1}"
        qid = q.get("id")
        if not qid:
            err(p, f"{where}: missing 'id'")
        elif qid in seen:
            err(p, f"{where}: duplicate id '{qid}'")
        seen.add(qid)
        for key in ("type", "prompt", "explanation"):
            if not q.get(key):
                err(p, f"{where}: missing '{key}'")
        if not isinstance(q.get("points"), int) or q["points"] <= 0:
            err(p, f"{where}: 'points' must be a positive integer")
        t = q.get("type")
        if t and t not in QUESTION_TYPES:
            err(p, f"{where}: type must be one of {sorted(QUESTION_TYPES)}")
        if t == "choice":
            opts = q.get("options") or []
            if len(opts) < 2:
                err(p, f"{where}: choice needs at least 2 'options'")
            if q.get("answer") not in opts:
                err(p, f"{where}: 'answer' must be one of 'options'")
        if t == "short" and not (q.get("answer") or q.get("answer_from_run")):
            err(p, f"{where}: short needs 'answer' or 'answer_from_run'")
        if t == "order":
            items, ans = q.get("items") or [], q.get("answer") or []
            if sorted(map(str, items)) != sorted(map(str, ans)) or not items:
                err(p, f"{where}: order 'answer' must use exactly the same entries as 'items'")


def main():
    dirs = [d for d in sorted(ROOT.iterdir()) if d.is_dir()]
    for d in dirs:
        missing = [f for f in REQUIRED if not (d / f).exists()]
        for f in missing:
            err(d, f"missing {f}")
        try:
            if (d / "scenario.yaml").exists():
                check_meta(d)
            if (d / "exam.yaml").exists():
                check_exam(d)
        except yaml.YAMLError as e:
            err(d, f"invalid YAML: {e}")
    if errors:
        print("Scenario validation failed:")
        for e in errors:
            print(f"  - {e}")
        sys.exit(1)
    print(f"OK: {len(dirs)} scenario folder(s) checked")


if __name__ == "__main__":
    main()
