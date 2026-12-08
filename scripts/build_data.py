#!/usr/bin/env python3
"""Rebuild data/ and references/ from the markdown report and research notes.

Usage:  python3 scripts/build_data.py

- Every markdown table in docs/report/robotics-simulation-market-report.md
  becomes a CSV in data/tables/, named after the nearest heading above it.
  Links inside cells are flattened to their text, and their URLs are moved
  to a `source_urls` column.
- External Markdown links in the reports, notes and GTM briefs are deduplicated
  by URL and written to references/sources.csv and references/bibliography.md,
  grouped by where it was first cited.

Standard library only.
"""
from __future__ import annotations

import csv
import re
from collections import OrderedDict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPORT = ROOT / "docs" / "report" / "robotics-simulation-market-report.md"
NOTES = ROOT / "research-notes"
TABLES = ROOT / "data" / "tables"
REFS = ROOT / "references"

LINK = re.compile(r"\[([^\]]+)\]\((https?://[^)\s]+)\)")
HEADING = re.compile(r"^(#{1,6})\s+(.*)$")


def slug(text: str) -> str:
    text = re.sub(r"[*_`]", "", text).lower()
    text = re.sub(r"[^a-z0-9]+", "-", text).strip("-")
    if len(text) > 48:
        text = text[:48].rsplit("-", 1)[0]
    return text or "table"


def flatten(cell: str) -> tuple[str, list[str]]:
    urls = [u for _, u in LINK.findall(cell)]
    text = LINK.sub(r"\1", cell)
    text = re.sub(r"\*\*|__|`", "", text).strip()
    return text, urls


def split_row(line: str) -> list[str]:
    line = line.strip()
    if line.startswith("|"):
        line = line[1:]
    if line.endswith("|"):
        line = line[:-1]
    return [c.strip() for c in line.split("|")]


def extract_tables() -> list[Path]:
    TABLES.mkdir(parents=True, exist_ok=True)
    for old in TABLES.glob("*.csv"):
        old.unlink()
    lines = REPORT.read_text(encoding="utf-8").splitlines()
    section, sub, written, used = "", "", [], {}
    i = 0
    while i < len(lines):
        bold = re.match(r"^\*\*([^*]+)\*\*\s*$", lines[i].strip())
        if bold:
            sub = bold.group(1)
        m = HEADING.match(lines[i])
        if m:
            level, title = len(m.group(1)), m.group(2)
            if level == 2:
                section, sub = title, ""
            elif level >= 3:
                sub = title
        is_table = (
            lines[i].lstrip().startswith("|")
            and i + 1 < len(lines)
            and re.match(r"^\s*\|?\s*:?-{3,}", lines[i + 1])
        )
        if not is_table:
            i += 1
            continue
        header = split_row(lines[i])
        rows = []
        i += 2
        while i < len(lines) and lines[i].lstrip().startswith("|"):
            rows.append(split_row(lines[i]))
            i += 1
        num = re.match(r"(\d+)\.", section)
        base = slug(sub or section)
        name = f"s{num.group(1)}-{base}" if num else base
        used[name] = used.get(name, 0) + 1
        if used[name] > 1:
            name = f"{name}-{used[name]}"
        path = TABLES / f"{name}.csv"
        with path.open("w", newline="", encoding="utf-8") as fh:
            w = csv.writer(fh)
            w.writerow([flatten(h)[0] or f"col{k}" for k, h in enumerate(header)] + ["source_urls"])
            for r in rows:
                r = (r + [""] * len(header))[: len(header)]
                cells, urls = [], []
                for c in r:
                    t, u = flatten(c)
                    cells.append(t)
                    urls += u
                w.writerow(cells + [" ".join(OrderedDict.fromkeys(urls))])
        written.append(path)
    return written


def collect_links() -> OrderedDict:
    refs: OrderedDict[str, dict] = OrderedDict()
    files = [(REPORT, "report")]
    files.extend((f, f"notes/{f.stem}") for f in sorted(NOTES.glob("*.md")))
    files.extend((f, str(f.relative_to(ROOT))) for f in sorted(REPORT.parent.glob("*.md")) if f != REPORT)
    files.extend((f, str(f.relative_to(ROOT))) for f in sorted((ROOT / "docs" / "gtm").glob("*.md")))
    for f, where in files:
        section = ""
        for line in f.read_text(encoding="utf-8").splitlines():
            m = HEADING.match(line)
            if m:
                section = re.sub(r"[*_`]", "", m.group(2)).strip()
            for label, url in LINK.findall(line):
                url = url.rstrip(".,;")
                if url not in refs:
                    refs[url] = {"label": label.strip(), "first_cited_in": where,
                                 "section": section, "domain": re.sub(r"^https?://(www\.)?", "", url).split("/")[0],
                                 "cited_count": 0}
                refs[url]["cited_count"] += 1
    return refs


def write_refs(refs: OrderedDict) -> None:
    REFS.mkdir(parents=True, exist_ok=True)
    with (REFS / "sources.csv").open("w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["url", "label", "domain", "first_cited_in", "section", "cited_count"])
        for url, r in refs.items():
            w.writerow([url, r["label"], r["domain"], r["first_cited_in"], r["section"], r["cited_count"]])
    groups: OrderedDict[str, list] = OrderedDict()
    for url, r in refs.items():
        key = r["first_cited_in"] + (" — " + r["section"] if r["first_cited_in"] == "report" and r["section"] else "")
        groups.setdefault(key, []).append((r["label"], url, r["domain"]))
    out = ["# Bibliography", "",
           f"{len(refs)} unique sources, deduplicated by URL and grouped by where each was first cited. "
           "Generated by `scripts/build_data.py`; do not edit by hand. "
           "Sources were gathered on 2026-12-08; labels follow the citing text.", ""]
    for key, items in groups.items():
        out += [f"## {key}", ""]
        out += [f"- [{label}]({url}) · `{dom}`" for label, url, dom in items]
        out.append("")
    (REFS / "bibliography.md").write_text("\n".join(out), encoding="utf-8")


if __name__ == "__main__":
    tables = extract_tables()
    refs = collect_links()
    write_refs(refs)
    print(f"{len(tables)} tables -> data/tables/, {len(refs)} unique sources -> references/")
