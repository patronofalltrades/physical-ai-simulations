# Sim Atlas dashboard

Interactive research dashboard for the robotics simulation space, served at the root of the
[project site](https://patronofalltrades.github.io/physical-ai-simulations/). The written research
library lives at [`/library/`](https://patronofalltrades.github.io/physical-ai-simulations/library/).

Built from the *Research Atlas* base (ChatGPT deep-research report) and merged with the Claude report
in this repo. Every arXiv ID and key link was re-checked on 9 Dec 2026.

## Run locally

```bash
python3 ../scripts/build_dashboard_data.py   # regenerate src/data/generated.json from ../data
npm install
npm run dev                                   # http://localhost:5173
npm run build                                 # type-check + production build into dist/
```

`bash ../scripts/build_pages.sh` builds the dashboard and the library together into `public/`, exactly as CI does.

## Where the data comes from

| File | Source |
|---|---|
| `src/data/generated.json` | Generated from `data/key-numbers.csv` and `data/tables/s6–s8` (Claude report). Do not edit by hand. |
| `src/data/atlas.ts` | Atlas base content (ChatGPT report), merged with Claude-report figures, with per-item report coverage |
| `src/data/merged.ts` | Deduplicates papers (by arXiv ID), leaders and companies across both reports |

**Report coverage chips** show which loaded report contains each claim (Claude, ChatGPT). Gemini and Grok
reports are not loaded, so their dots stay dashed and nothing is assumed for them. To add a report, extend
`LOADED_REPORTS` in `src/data/types.ts` and add its flag to each item's `coverage`.

## Design

**Design language:** [Indigo Harbor](https://21st.dev/@serafimcloud/themes/indigo-harbor), a shadcn/ui theme by
@serafimcloud. Tokens are copied as-is (`src/styles.css`): primary `#19398d` / dark `#6a8dd8`, background
`#f3f5fb` / `#050505`, border `#e3e3e3` / `#282828`, radius 0.5rem. The theme ships no font, so the UI uses Inter
(self-hosted through `@fontsource-variable/inter`).

**Layout:** a data catalog in the style of [OpenMetadata](https://github.com/open-metadata/OpenMetadata):

| View | Route | OpenMetadata pattern |
|---|---|---|
| Home | `#/` | Landing widgets: data-asset counts, coverage, grades |
| Explore | `#/explore/<type>` | Asset-type facets, filter selects, result cards, summary panel (≥1536px) |
| Asset page | `#/asset/<type>/<id>` | Breadcrumbs, header meta row, tabs, right-hand description and tags |
| Lineage | `#/lineage` | Left-to-right lineage graph with a node preview, plus an Impact analysis table |
| Insights | `#/insights/<tab>` | Data-insights style chart pages |

Global search opens with ⌘K (or `/`). All 166 assets come from `src/lib/catalog.ts`, which merges papers, companies,
leaders, key numbers, approaches, offers, competitive claims and stack layers.

**Charts:** Vega-Lite 6.4.2 rendered through `vega-embed` with `vega-tooltip`, the same stack marimo uses
([marimo-team/marimo @ fa0eeff](https://github.com/marimo-team/marimo/tree/fa0eeffdec10cdcff076e91531fd4620df3c4d70),
Apache-2.0). Borrowed conventions: invisible hit-target layers for easy tooltips, a ResizeObserver that re-measures
`width: "container"` charts, theme-aware config. Specs live in `src/charts/specs.ts`; the Vega bundle is
lazy-loaded. Every chart has a Chart / Table toggle.

Chart colours: slot 1 is the Indigo Harbor primary stepped into the chart lightness band (`#3355b8` light,
`#6a8dd8` dark), followed by a validated categorical order. Both modes pass a colour-blind separation check
(worst adjacent ΔE 11.8 light, 10.1 dark). Some light-mode hues sit under 3:1 contrast, which is why every chart
has a table view.

Motion keeps the earlier rules from [Emil Kowalski's skills](https://github.com/emilkowalski/skills): custom ease-out
curves, `scale(0.97)` press feedback, hover gated to fine pointers, transform and opacity only, reduced-motion support.
