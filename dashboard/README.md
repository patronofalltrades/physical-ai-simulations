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

## Design system

Generated with [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) and saved in
[`design-system/sim-atlas/MASTER.md`](design-system/sim-atlas/MASTER.md): *Data-Dense Dashboard* style,
app-shell pattern (sidebar + filterable tables + detail panel), blue primary `#1E40AF` with amber accent,
Fira Sans / Fira Code, light and dark modes, dense spacing, subtle motion.

Deliberate deviations:

- Accent darkened from `#D97706` to `#B45309` in light mode so accent text meets 4.5:1 contrast.
- Headings use Fira Sans (Fira Code is kept for numbers, labels and eyebrows) for readability at heading sizes.
- Minimum text size raised to 12px (the base file used 9–11px labels).

Motion follows [Emil Kowalski's design-engineering skills](https://github.com/emilkowalski/skills):

- Custom curves only (`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`), never `ease-in`.
- `scale(0.97)` press feedback at 160ms on every pressable element.
- Hover effects gated behind `@media (hover: hover) and (pointer: fine)`.
- One once-only entrance per section (opacity + 8px).
- Tooltips at 125ms, scaling from their trigger.
- Only `transform` and `opacity` animate.
- Filters, sorting and theme switches are instant because they are used often.
- `prefers-reduced-motion` keeps opacity fades and removes movement.
