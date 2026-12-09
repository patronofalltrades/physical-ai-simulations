# Physical AI simulation: market intelligence for Trekion GTM

Research base on the robotics simulation market (physics simulators, synthetic data, digital twins, sim-to-real, world models, and policy evaluation), organised for go-to-market work at [Trekion](https://trekion.ai/), a "failure intelligence for physical AI" company.

**Dashboard:** https://patronofalltrades.github.io/physical-ai-simulations/ · **Research library:** https://patronofalltrades.github.io/physical-ai-simulations/library/

**As of December 8, 2026.** Every number links to its source and carries a label: **[Fact]**, **[Est]** (estimate or calculation) or **[Opinion]**, with confidence **H/M/L**. Sources older than 12 months are tagged **[>12mo]**.

## The headline

**Sell evidence, not simulation.** NVIDIA made the simulator free (Omniverse for production since May 2026; Isaac Sim/Lab are Apache 2.0). What buyers still lack is proof that a robot policy will work on *their* floor, and re-proof every time the policy, robot or site changes:

- Sim-to-real correlation decays: SIMPLER fell from Pearson **0.92 to ~0.40** on 2026 policies ([arXiv 2606.10366](https://arxiv.org/html/2606.10366v1)).
- The lab-to-site gap is bigger still: Dyna's models passed **~100% in-house but 46% / 87% at customer sites** ([Dyna-2](https://www.dyna.co/dyna-2)).
- Nobody owns site acceptance, change re-validation or simulation evidence for certifiers. The **EU Machinery Regulation applies from 20 Jan 2027** ([EUR-Lex](https://eur-lex.europa.eu/eli/reg/2023/1230/2026-07-27/eng)).
- The market is **hundreds of millions, not billions**: analysts put robotics simulation software at $0.6–1.9B (2025) and disagree by up to 92x on "physical AI".

Trekion's public product (site twins, failure-case eval, sim-calibrated synthetic data) maps directly onto these gaps. See the [GTM brief](docs/gtm/01-trekion-gtm-brief.md).

## Start here

| If you need… | Open |
|---|---|
| An interactive overview: stack, sim-to-real evidence, market, players, papers, GTM | [Sim Atlas dashboard](https://patronofalltrades.github.io/physical-ai-simulations/) ([`dashboard/`](dashboard/README.md)) |
| To explore the data in Python | [marimo notebook](notebooks/sim_atlas.py) ([`notebooks/`](notebooks/README.md)) |
| The GTM argument on one page | [`docs/gtm/01-trekion-gtm-brief.md`](docs/gtm/01-trekion-gtm-brief.md) |
| Who to sell to, personas, discovery questions | [`docs/gtm/02-icp-and-segments.md`](docs/gtm/02-icp-and-segments.md) |
| How to position against NVIDIA, Lightwheel, Bifrost, Antioch, Applied Intuition… | [`docs/gtm/03-competitive-battlecards.md`](docs/gtm/03-competitive-battlecards.md) |
| Named accounts, partners, and a 30-day GTM test | [`docs/gtm/04-target-accounts-and-plan.md`](docs/gtm/04-target-accounts-and-plan.md) |
| A playbook per decision maker (CEO, CTO, eval lead, VP Deployment, operations director, integrator, safety/certifier) | [`docs/gtm/personas/`](docs/gtm/personas/README.md) |
| Numbers for a deck or an email | [`data/key-numbers.csv`](data/key-numbers.csv) |
| The full sourced report (9 sections, ~13k words) | [`docs/report/robotics-simulation-market-report.md`](docs/report/robotics-simulation-market-report.md) |
| Every table from the report as CSV | [`data/tables/`](data/tables/) |
| All 700+ cited sources | [`references/bibliography.md`](references/bibliography.md) · [`references/sources.csv`](references/sources.csv) |
| The raw research notes behind the report | [`research-notes/`](research-notes/) |

## Repository layout

```
.
├── README.md
├── dashboard/                Sim Atlas: interactive dashboard (Vite + React), site root
├── notebooks/                marimo notebook over data/ and references/
├── docs/
│   ├── gtm/                  Trekion-specific GTM brief, ICP, battlecards, accounts
│   │   └── personas/         One playbook per decision maker in a sim/eval purchase
│   └── report/               Full market report (source of truth for numbers)
├── data/
│   ├── key-numbers.csv       Curated, sourced figures with confidence and GTM use
│   └── tables/               31 CSVs auto-extracted from the report's tables
├── references/
│   ├── bibliography.md       702 unique sources, grouped by where first cited
│   └── sources.csv           Same, machine-readable
├── research-notes/           8 raw research notes (fact/estimate/opinion tagged)
├── scripts/
│   ├── build_data.py         Rebuilds data/tables and references from the markdown
│   ├── build_site.py         Assembles the research library (MkDocs)
│   ├── build_dashboard_data.py  Feeds the dashboard from data/
│   └── build_pages.sh        Builds dashboard + library into public/
├── mkdocs.yml                Site configuration
├── .github/workflows/        Builds and deploys the site on every push to main
└── CHANGELOG.md
```

## Report contents

1. Where simulation sits in the robotics stack (with a stack diagram and boundary owners)
2. Competitive landscape across eight categories, plus a positioning matrix
3. Technology: physics engines, rendering, GPU-parallel sim, world models, real-to-sim, asset pipelines
4. Unit economics and market size: pricing, compute, data and asset costs, margins, willingness to pay
5. Approaches compared: pure-sim RL, co-training, real-to-sim, world models, sim augmentation, sim as eval
6. 29 research papers by theme, with arXiv links
7. Key opinion leaders, including contrarians
8. Key players, open-source projects and investors
9. Product ideas, ranking and a 30-day validation plan

Plus top insights, open questions and an interview list.

## How this was made

Eight parallel research tracks on 2026-12-08 (stack and approaches, platform vendors, startups and investors, technology, unit economics, eval-layer gaps, papers, opinion leaders) were synthesised into the report. Primary sources were preferred: vendor docs and licensing pages, SEC filings, press releases, arXiv abstract pages, standards bodies and EUR-Lex. Aggregator sources are labelled.

## Caveats

- **Known conflicts are shown, not resolved:** Omniverse licensing (free per docs vs $4,500/GPU/yr on a product page), Lightwheel's orders, valuation and headcount.
- **Unverified items are excluded or flagged,** including a reported Lightwheel Series B and one company's customer list. An unverified claim about an NVIDIA leadership change was removed from the published notes.
- **Market sizes are low–medium confidence;** price points for Trekion are hypotheses to test, not findings.
- **Trekion facts come only from its public website, LinkedIn and Crunchbase.** Nothing here reflects internal Trekion data or plans.
- **Biggest evidence gaps:** facility-scale twin build times, AMR fleet sim-vs-actual data, notified-body procedures for ML safety functions, and public prices for real-robot eval as a service.

## Rebuilding the data and the website

```bash
python3 scripts/build_data.py              # tables + references (standard library only)
pip install -r requirements-docs.txt
bash scripts/build_pages.sh                # dashboard at public/, library at public/library/
```

Edit the markdown and `data/`, not the generated files. The site rebuilds on every push to `main` and is served from the `gh-pages` branch.

## Maintainer

[@patronofalltrades](https://github.com/patronofalltrades)
