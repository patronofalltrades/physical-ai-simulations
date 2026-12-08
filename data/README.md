# Data

| File | What it is |
|---|---|
| [`key-numbers.csv`](key-numbers.csv) | Curated, sourced figures for decks and outreach. Columns: `theme, metric, value, as_of, label, confidence, source_url, gtm_use`. `label` is Fact / Est; `confidence` is H / M / L. |
| [`tables/`](tables/) | Every table in the report as a CSV, auto-extracted by `scripts/build_data.py`. File names start with the report section (`s4-…` = Section 4). Link text is kept in cells; URLs move to a `source_urls` column. |

**Do not hand-edit `tables/`.** Change the report and rerun `python3 scripts/build_data.py`. `key-numbers.csv` is hand-maintained; keep its sources in step with the cited report or primary source. The pilot rows link to the public calculation in [the first-pilot guide](../docs/gtm/05-first-pilot.md). Figures for pricing and labor are working assumptions unless labeled as sourced observations.

Useful starting tables:

- `s4-market-size-hundreds-of-millions-with-analysts.csv`: market size estimates and where analysts disagree
- `s4-willingness-to-pay-by-segment-including.csv`: willingness to pay by segment, including Southeast Asia
- `s2-h-the-eval-and-readiness-layer-direct.csv`: direct competitors in robot evaluation
- `s8-companies-funding-size-customers-latest-news.csv`: funding, headcount, customers
- `s6-*.csv`: papers by theme
