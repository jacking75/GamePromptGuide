#!/usr/bin/env python3
"""Validate catalog integrity and local Markdown links without external requests."""
import json
from pathlib import Path
import re
import sys
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]


def validate():
    errors = []
    idx = json.loads((ROOT / "catalog/index.json").read_text(encoding="utf-8"))
    sources = json.loads((ROOT / "sources/registry.json").read_text(encoding="utf-8"))
    entries = idx["entries"]
    ids = {x["id"] for x in entries}
    source_ids = {x["id"] for x in sources}
    panels = json.loads((ROOT / "assets/visual-atlas/provenance.json").read_text(encoding="utf-8"))
    panel_map = {x["panel"]: x["style"] for x in panels["panelOrder"]}
    if idx["schemaVersion"] != 1:
        errors.append("Unknown schema version")
    if len(ids) != len(entries):
        errors.append("Duplicate card ID")
    if len(source_ids) != len(sources):
        errors.append("Duplicate source ID")
    for source in sources:
        if not source["url"].startswith("https://"):
            errors.append(f'Invalid external source: {source["id"]}')
    paths = set()
    for entry in entries:
        ident = entry["id"]
        for k in ("id", "title", "category", "summary", "keywords", "path", "visuals", "sources", "related"):
            if k not in entry:
                errors.append(f"Missing {k}: {ident}")
        if not re.fullmatch(r"[a-z0-9-]+", ident):
            errors.append(f"Invalid ID: {ident}")
        if not entry["keywords"] or not entry["summary"]:
            errors.append(f"Empty search metadata: {ident}")
        path = (ROOT / entry["path"]).resolve()
        if not path.is_relative_to(ROOT) or not path.is_file():
            errors.append(f"Missing card: {ident}")
        paths.add(path)
        for v in entry["visuals"]:
            visual = (ROOT / v["path"]).resolve()
            if not visual.is_relative_to(ROOT) or not visual.is_file():
                errors.append(f"Missing image: {ident}")
            if v["type"] == "generated-concept" and panel_map.get(v["panel"]) != ident:
                errors.append(f"Panel mismatch: {ident}")
        if entry["category"] == "shader":
            for key in ("shaderFamily", "useCase", "parameters", "costAndFallback", "requestExample", "verification"):
                if not entry.get(key):
                    errors.append(f"Missing shader metadata {key}: {ident}")
        if entry["category"] == "game-reference":
            if entry.get("release_year") not in (2023, 2024, 2025, 2026):
                errors.append(f"Invalid release year: {ident}")
            rec = entry.get("recognition")
            if rec is None or ("illustrative" == entry.get("reference_priority")) == bool(rec):
                errors.append(f"Recognition classification missing/inconsistent: {ident}")
            for evidence in rec or []:
                if evidence.get("source") not in source_ids or evidence.get("source") not in entry["sources"] or not evidence.get("outcome") or not evidence.get("year"):
                    errors.append(f"Invalid recognition evidence: {ident}")
            if not entry.get("externalMedia"):
                errors.append(f"No external media: {ident}")
        for media in entry.get("externalMedia", []):
            if media.get("type") != "publisher-visual-reference" or not media.get("observation") or not media.get("media_note"):
                errors.append(f"Invalid media metadata: {ident}")
            for key in ("source", "thumbnail", "image"):
                if not media.get(key, "").startswith("https://"):
                    errors.append(f"Invalid media URL: {ident} {key}")
        for s in entry["sources"]:
            if s not in source_ids:
                errors.append(f"Unknown source {s}: {ident}")
        for related in entry["related"]:
            if related not in ids:
                errors.append(f"Unknown related card {related}: {ident}")
    for folder in ("guides", "art-styles", "genres", "templates", "examples", "game-references", "graphics-techniques", "shaders"):
        for md in (ROOT / folder).glob("*.md"):
            if md.name == "README.md" or md.name.startswith("gallery-"):
                continue
            if md.resolve() not in paths:
                errors.append(f"Unindexed card: {md.relative_to(ROOT)}")
    for md in ROOT.rglob("*.md"):
        # Ignore installed example dependencies and Git internals; they are not authored cards.
        if any(part in {"node_modules", ".git"} for part in md.relative_to(ROOT).parts):
            continue
        for target in re.findall(r"\]\(([^)]+)\)", md.read_text(encoding="utf-8")):
            if re.match(r"^[a-z]+:", target) or target.startswith("#"):
                continue
            relative = unquote(target.split("#")[0])
            if relative and not (md.parent / relative).is_file():
                errors.append(f"Broken local link {md.relative_to(ROOT)}: {target}")
    return errors, len(entries), len(sources)


if __name__ == "__main__":
    errors, docs, sources = validate()
    if errors:
        print("\n".join(errors))
        sys.exit(1)
    print(f"PASS: {docs} catalog cards, {sources} source records, visual panel mappings and Markdown links")
