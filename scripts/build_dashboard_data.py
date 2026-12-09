#!/usr/bin/env python3
"""Generate dashboard/src/data/generated.json from the repo's research CSVs.

Usage:  python3 scripts/build_dashboard_data.py

The dashboard reads the same sources as the docs site, so numbers never drift:
- data/key-numbers.csv                      -> keyNumbers
- data/tables/s6-*.csv (report Section 6)   -> claudePapers
- data/tables/s7-*.csv (report Section 7)   -> claudeLeaders
- data/tables/s8-companies-*.csv (Sec. 8)   -> claudePlayers

Standard library only.
"""
from __future__ import annotations

import csv
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TABLES = ROOT / "data" / "tables"
OUT = ROOT / "dashboard" / "src" / "data" / "generated.json"

THEMES = {
    "s6-a": "Sim-to-Real",
    "s6-b": "World Models",
    "s6-c": "Sim Benchmarks",
    "s6-d": "Synthetic Data",
    "s6-e": "Real-to-Sim Twins",
    "s6-f": "Policy Evaluation",
}

PLAYER_CATEGORIES = [
    (r"platform", "Platform"),
    (r"av sim|v&v|verifier", "Eval & V&V"),
    (r"eval|safety", "Eval & V&V"),
    (r"world model", "World-Model Labs"),
    (r"foundation model|robot fm|manufacturing robots", "Robot Foundation Models"),
    (r"industrial|twin", "Industrial Twins"),
    (r"synthetic|sim / data|data", "Synthetic Data & Real-to-Sim"),
    (r"sim", "Synthetic Data & Real-to-Sim"),
]


def rows(path: Path) -> list[dict]:
    with path.open(encoding="utf-8") as fh:
        return list(csv.DictReader(fh))


def first_url(cell: str) -> str:
    urls = [u for u in (cell or "").split() if u.startswith("http")]
    return urls[0] if urls else ""


def clean(text: str) -> str:
    return re.sub(r"\s+", " ", (text or "")).strip()


def key_numbers() -> list[dict]:
    out = []
    for r in rows(ROOT / "data" / "key-numbers.csv"):
        out.append({
            "theme": r["theme"], "metric": r["metric"], "value": r["value"], "asOf": r["as_of"],
            "label": r["label"], "confidence": r["confidence"],
            "sourceUrl": r["source_url"] if r["source_url"].startswith("http") else "",
            "use": r["gtm_use"],
        })
    return out


def papers() -> list[dict]:
    out = []
    for f in sorted(TABLES.glob("s6-*.csv")):
        theme = THEMES.get(f.stem[:4], "Other")
        for r in rows(f):
            venue = r.get("Venue / ID", "")
            arxiv = re.search(r"(\d{4}\.\d{4,5})", venue + " " + r.get("source_urls", ""))
            year = re.search(r"(20\d\d|19\d\d)", venue)
            out.append({
                "title": clean(r["Paper"]), "authors": clean(r["Authors"]), "venue": clean(re.sub(r"\[.*?\]", "", venue)),
                "arxivId": arxiv.group(1) if arxiv else "", "year": int(year.group(1)) if year else None,
                "theme": theme, "contribution": clean(r["Contribution"]),
                "implication": clean(r["Why it matters commercially"]),
                "older": "[>12mo]" in venue, "url": first_url(r.get("source_urls", "")),
            })
    return out


def leaders() -> list[dict]:
    f = next(TABLES.glob("s7-*.csv"))
    out = []
    for r in rows(f):
        name = clean(r["Name"]).replace("(contrarian)", "").strip()
        out.append({
            "name": name, "contrarian": "contrarian" in r["Name"].lower(),
            "affiliation": clean(r["Affiliation (Dec 2026)"]), "argument": clean(r["Argument"]),
            "posts": clean(r["Where they post"]), "url": first_url(r.get("source_urls", "")),
        })
    return out


def players() -> list[dict]:
    f = next(TABLES.glob("s8-companies-*.csv"))
    out = []
    for r in rows(f):
        raw = r["Category"].lower()
        cat = next((c for pat, c in PLAYER_CATEGORIES if re.search(pat, raw)), "Other")
        out.append({
            "name": clean(r["Company"]), "category": cat, "rawCategory": clean(r["Category"]),
            "funding": clean(r["Latest funding / financials"]), "headcount": clean(r["Headcount"]),
            "customers": clean(r["Notable customers"]), "news": clean(r["Recent news"]),
            "url": first_url(r.get("source_urls", "")),
        })
    return out


if __name__ == "__main__":
    OUT.parent.mkdir(parents=True, exist_ok=True)
    data = {"generatedFrom": "data/key-numbers.csv + data/tables (report sections 6–8)",
            "keyNumbers": key_numbers(), "claudePapers": papers(),
            "claudeLeaders": leaders(), "claudePlayers": players()}
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"{OUT.relative_to(ROOT)}: {len(data['keyNumbers'])} numbers, {len(data['claudePapers'])} papers, "
          f"{len(data['claudeLeaders'])} leaders, {len(data['claudePlayers'])} players")
