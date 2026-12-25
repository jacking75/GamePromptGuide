#!/usr/bin/env python3
"""Deterministic bilingual lexical search. No network or package dependencies."""
import argparse
import json
from pathlib import Path
import re
import unicodedata

ROOT = Path(__file__).resolve().parents[1]


def read_catalog():
    return json.loads((ROOT / "catalog/index.json").read_text(encoding="utf-8"))["entries"]


def norm(text):
    return unicodedata.normalize("NFKC", text).casefold()


def compact(text):
    return re.sub(r"[\s_-]+", "", norm(text))


def lookup(query="", category=None, entry_id=None, limit=10, recognition=None):
    """Return stable scored results; category and id filters are exact."""
    terms = list(dict.fromkeys(re.findall(r"[\w-]+", norm(query))))
    hits = []
    for entry in read_catalog():
        if category and entry["category"] != category:
            continue
        if entry_id and entry["id"] != entry_id:
            continue
        if recognition:
            if entry["category"] != "game-reference":
                continue
            outcomes = {x["outcome"] for x in entry.get("recognition", [])}
            if recognition == "any":
                if not outcomes:
                    continue
            elif recognition == "none":
                if outcomes:
                    continue
            elif recognition not in outcomes:
                continue
        fields = [entry["id"], entry["title"], *entry["keywords"]]
        keys = [norm(value) for value in fields]
        body = norm(entry["summary"])
        score, matched = 0, []
        for term in terms:
            if not term.strip("-"):
                continue
            if term in keys:
                score += 10
            elif any(compact(term) in compact(key) for key in keys):
                score += 6
            elif term in body:
                score += 2
            else:
                continue
            matched.append(term)
        if terms and not matched:
            continue
        if terms and len(terms) == len(matched):
            score += 8
        if query and compact(query) in compact(entry["title"]):
            score += 5
        hits.append({**entry, "score": score, "matched": matched})
    hits.sort(key=lambda e: (-e["score"], -len(e["matched"]), e["id"]))
    return hits[:limit]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("query", nargs="?", default="", help="Korean or English keywords")
    parser.add_argument("--category", help="exact category, e.g. art-style, genre, ui, qa, template")
    parser.add_argument("--id", help="exact stable entry identifier")
    parser.add_argument("--recognition", choices=["any", "none", "award-winner", "award-finalist", "technical-award", "technical-finalist", "animation-award", "technical-selection", "honorable-mention", "critic-pick"], help="filter games by evidence type; any matches any linked evidence, none matches illustrative games")
    parser.add_argument("--limit", type=int, default=10)
    parser.add_argument("--text", action="store_true", help="short human-readable result")
    parser.add_argument("--categories", action="store_true", help="list available categories")
    args = parser.parse_args()
    if args.limit < 1 or args.limit > 1000:
        parser.error("--limit must be within 1..1000")
    if args.categories:
        print(json.dumps(sorted({e["category"] for e in read_catalog()}), ensure_ascii=False, indent=2))
        return
    result = lookup(args.query, args.category, args.id, args.limit, args.recognition)
    if args.text:
        for e in result:
            print(f'{e["id"]} [{e["category"]}] {e["title"]} — {e["path"]}')
            if e.get("reference_priority"):
                print(f'  recognition: {e["reference_priority"]}')
            for v in e["visuals"]:
                print(f'  visual: {v["path"]} (panel {v["panel"]}, {v["type"]})')
    else:
        print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
