# /// script
# requires-python = ">=3.10"
# dependencies = ["marimo>=0.24.1", "altair>=5.5", "pandas>=2.2"]
# ///
"""Sim Atlas explorer: a marimo notebook over the repo's research data.

Run from the repo root:
    pip install "marimo>=0.24.1" altair pandas
    marimo edit notebooks/sim_atlas.py     # edit
    marimo run notebooks/sim_atlas.py      # read-only app
"""

import marimo

__generated_with = "0.24.1"
app = marimo.App(width="medium", app_title="Sim Atlas explorer")


@app.cell
def _():
    import marimo as mo
    import altair as alt
    import pandas as pd

    return alt, mo, pd


@app.cell
def _(mo):
    mo.md("""
    # Sim Atlas explorer

    The robotics-simulation research behind the
    [Sim Atlas dashboard](https://patronofalltrades.github.io/physical-ai-simulations/),
    loaded straight from this repo's `data/` and `references/` folders.
    Every figure keeps its evidence label (Fact or Estimate), confidence and source.
    Data cutoff: 8 Dec 2026.
    """)
    return


@app.cell
def _(alt):
    # Indigo Harbor chart theme: same tokens and validated categorical order as the dashboard.
    SERIES = ["#3355b8", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17"]

    @alt.theme.register("indigo_harbor", enable=True)
    def indigo_harbor() -> alt.theme.ThemeConfig:
        return {
            "config": {
                "font": "Inter, system-ui, sans-serif",
                "view": {"stroke": None},
                "background": "transparent",
                "axis": {
                    "domainColor": "#c2c2c2",
                    "gridColor": "#e7e7e7",
                    "tickColor": "#c2c2c2",
                    "labelColor": "#454545",
                    "titleColor": "#454545",
                    "labelFontSize": 11,
                    "titleFontSize": 11,
                    "titleFontWeight": 500,
                },
                "legend": {"orient": "top", "labelColor": "#454545", "title": None},
                "range": {"category": SERIES},
                "bar": {"cornerRadiusEnd": 4, "color": SERIES[0]},
            }
        }

    return (SERIES,)


@app.cell
def _(mo, pd):
    root = mo.notebook_dir().parent
    key_numbers = pd.read_csv(root / "data" / "key-numbers.csv")
    sources = pd.read_csv(root / "references" / "sources.csv")
    confidence = pd.read_csv(root / "data" / "tables" / "confidence-by-section.csv")
    paper_files = sorted((root / "data" / "tables").glob("s6-*.csv"))
    companies = pd.read_csv(root / "data" / "tables" / "s8-companies-funding-size-customers-latest-news.csv")
    return companies, confidence, key_numbers, paper_files, sources


@app.cell
def _(key_numbers, mo):
    theme = mo.ui.dropdown(
        options=["All", *sorted(key_numbers["theme"].dropna().unique())],
        value="All",
        label="Theme",
    )
    label = mo.ui.radio(options=["All", "Fact", "Estimate"], value="All", label="Evidence", inline=True)
    mo.vstack([mo.md("## Key numbers"), mo.hstack([theme, label], justify="start", gap=2)])
    return label, theme


@app.cell
def _(key_numbers, label, mo, theme):
    _df = key_numbers
    if theme.value != "All":
        _df = _df[_df["theme"] == theme.value]
    if label.value != "All":
        _df = _df[_df["label"] == label.value]
    mo.ui.table(
        _df[["metric", "value", "as_of", "label", "confidence", "gtm_use", "source_url"]],
        page_size=10,
        selection=None,
        label=f"{len(_df)} of {len(key_numbers)} key numbers",
    )
    return


@app.cell
def _(alt, mo, sources):
    _top = sources.groupby("domain", as_index=False)["cited_count"].sum().nlargest(15, "cited_count")
    _brush = alt.selection_point(fields=["domain"])
    _chart = (
        alt.Chart(_top, title="Most-cited source domains (select a bar)")
        .mark_bar(size=16)
        .encode(
            y=alt.Y("domain:N", sort="-x", title=None, axis=alt.Axis(labelLimit=240)),
            x=alt.X("cited_count:Q", title="Citations"),
            opacity=alt.condition(_brush, alt.value(1), alt.value(0.35)),
            tooltip=["domain", "cited_count"],
        )
        .add_params(_brush)
        .properties(height=alt.Step(22))
    )
    domains = mo.ui.altair_chart(_chart)
    mo.vstack([mo.md(f"## Sources\n{len(sources)} unique sources across the report and eight research notes."), domains])
    return (domains,)


@app.cell
def _(domains, mo, sources):
    _picked = domains.value["domain"].tolist() if len(domains.value) else []
    _rows = sources[sources["domain"].isin(_picked)] if _picked else sources.nlargest(10, "cited_count")
    mo.ui.table(
        _rows[["label", "domain", "section", "first_cited_in", "cited_count", "url"]],
        page_size=10,
        selection=None,
        label=f"Sources from {', '.join(_picked)}" if _picked else "Top 10 sources by citations",
    )
    return


@app.cell
def _(alt, mo, paper_files, pd):
    _counts = pd.DataFrame(
        [
            {"theme": f.stem.split("-", 2)[2].replace("-", " ").capitalize(), "papers": len(pd.read_csv(f))}
            for f in paper_files
        ]
    )
    _chart = (
        alt.Chart(_counts, title="Claude-report papers by theme")
        .mark_bar(size=16)
        .encode(
            y=alt.Y("theme:N", sort="-x", title=None, axis=alt.Axis(labelLimit=260)),
            x=alt.X("papers:Q", title="Papers", axis=alt.Axis(tickMinStep=1)),
            tooltip=["theme", "papers"],
        )
        .properties(height=alt.Step(24))
    )
    mo.vstack([mo.md("## Papers"), mo.ui.altair_chart(_chart)])
    return


@app.cell
def _(alt, companies, mo):
    _by_cat = companies.groupby("Category", as_index=False).size().rename(columns={"size": "companies"})
    _chart = (
        alt.Chart(_by_cat, title="Companies by category (Claude report, section 8)")
        .mark_bar(size=16)
        .encode(
            y=alt.Y("Category:N", sort="-x", title=None, axis=alt.Axis(labelLimit=260)),
            x=alt.X("companies:Q", title="Companies", axis=alt.Axis(tickMinStep=1)),
            tooltip=["Category", "companies"],
        )
        .properties(height=alt.Step(24))
    )
    mo.vstack([mo.md("## Companies"), mo.ui.altair_chart(_chart), mo.ui.table(companies.drop(columns=["source_urls"]), page_size=8, selection=None)])
    return


@app.cell
def _(confidence, mo):
    mo.vstack(
        [
            mo.md("## Confidence by section\nHow far each part of the report can be trusted, as graded in the report itself."),
            mo.ui.table(confidence.drop(columns=["source_urls"]), selection=None),
        ]
    )
    return


if __name__ == "__main__":
    app.run()
