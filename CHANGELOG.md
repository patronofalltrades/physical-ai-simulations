# Changelog

## 2026-12-09: dashboard redesign and marimo notebook

- New design language: Indigo Harbor theme tokens (21st.dev, by @serafimcloud), Inter, 0.5rem radius, light and dark.
- Layout rebuilt as a data catalog in the style of OpenMetadata: global ⌘K search, Explore with asset-type facets and filters, an asset page per item (header meta row, Overview / Evidence & sources / Related tabs), a Lineage view of the stack with an Impact analysis table, and an Insights page.
- Charts moved to Vega-Lite 6.4.2 through vega-embed and vega-tooltip, following marimo's chart stack (pinned commit fa0eeff); every chart has a table view. Chart colours pass a colour-blind safety check in both themes.
- `notebooks/sim_atlas.py`: a marimo notebook over the same data (key numbers, sources by domain, papers, companies, confidence).

## 2026-12-09: Sim Atlas dashboard

- Interactive dashboard at the site root (`dashboard/`), built from the Research Atlas base and merged with the Claude report: stack explorer, sim-to-real correlation plot, market and cost charts, 49 papers, 32 leaders, 25 companies, ranked offers and persona links.
- Placeholder "4-model consensus" replaced with real report coverage (Claude, ChatGPT); Gemini and Grok shown as not loaded.
- All arXiv IDs and key links from the Atlas base re-checked.
- Design system from ui-ux-pro-max (`dashboard/design-system/`), motion rules from Emil Kowalski's skills; light/dark, keyboard and reduced-motion support.
- Research library moved to `/library/`; `scripts/build_pages.sh` builds both; deploy workflow updated.

## 2026-12-08: persona playbooks and website

- Seven persona playbooks in `docs/gtm/personas/`: robotics CEO/founder, CTO/VP Engineering, robot learning/eval lead, VP Deployment/field ops, operations/automation director, systems integrator, safety/compliance and certifiers, plus a buying-committee map.
- GitHub Pages site (MkDocs Material) with search, rendered key numbers and report tables; `scripts/build_site.py`, `mkdocs.yml` and a deploy workflow.

## 2026-12-08: initial research drop

- Full robotics simulation market report (9 sections, insights, open questions, interview list).
- Trekion GTM layer: brief, ICP and segments, competitive battlecards, target accounts and 30-day test.
- `data/key-numbers.csv` (36 curated figures) and 31 CSV tables extracted from the report.
- `references/`: 702 unique sources, deduplicated, as Markdown and CSV.
- Eight raw research notes; one unverified claim about an NVIDIA leadership change removed.
- `scripts/build_data.py` to regenerate tables and references.
