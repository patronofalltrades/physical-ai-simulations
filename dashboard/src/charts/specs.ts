/**
 * Vega-Lite specs for the atlas. Conventions borrowed from marimo's chart specs
 * (frontend/src/components/data-table/column-summary): a visible layer plus an
 * invisible, larger hit-target layer so tooltips are easy to trigger; compact
 * axis labels; width "container" with an explicit height.
 *
 * Mark rules (dataviz method): bars ≤24px with 4px rounded data-ends; 2px lines;
 * ≥8px markers with a 2px surface ring; hairline solid grid; direct labels only
 * where they carry the story; every chart has a table twin in ChartCard.
 */
import type { VisualizationSpec } from 'vega-embed';
import { CORRELATIONS, COST_ROWS, ENGINE_SCORECARD, MARKET_ROWS } from '../data/atlas';
import type { Paper, Player } from '../data/types';

const base = { $schema: 'https://vega.github.io/schema/vega-lite/v6.json', width: 'container', autosize: { type: 'fit-x', contains: 'padding' } } as const;

/* 1. Sim-to-real rank correlation by study --------------------------------- */
export const KIND_ORDER = ['Physics sim', 'Real-to-sim', 'World model'];
export function correlationSpec(): VisualizationSpec {
  const values = CORRELATIONS.map((c) => ({
    study: c.label,
    value: c.value,
    low: 'low' in c ? (c as { low?: number }).low ?? null : null,
    kind: c.kind,
    note: c.note || '—',
    url: c.url,
    highlight: c.label.startsWith('SIMPLER'),
  }));
  const y = { field: 'study', type: 'nominal', sort: { field: 'value', order: 'descending' }, title: null, axis: { labelLimit: 210, labelFontSize: 11.5 } };
  const xs = { scale: { domain: [0.3, 1], zero: false } };
  const color = { field: 'kind', type: 'nominal', scale: { domain: KIND_ORDER } };
  return {
    ...base,
    description: 'Sim-to-real rank correlation reported by each study. Most report 0.78 to 0.99; a 2026 replication of SIMPLER on newer policies fell to 0.40.',
    height: { step: 30 },
    layer: [
      {
        data: { values: [{ v: 0.92, t: 'SIMPLER 2024 · 0.92' }] },
        layer: [
          { mark: { type: 'rule', strokeWidth: 1 }, encoding: { x: { field: 'v', type: 'quantitative', ...xs } } },
          {
            mark: { type: 'text', align: 'right', baseline: 'top', dx: -5, dy: 2, fontSize: 10.5 },
            encoding: { x: { field: 'v', type: 'quantitative', ...xs }, y: { value: 0 }, text: { field: 't' }, color: { value: 'var(--muted-foreground)' } },
          },
        ],
      },
      {
        data: { values },
        layer: [
          {
            transform: [{ filter: 'datum.low != null' }],
            mark: { type: 'rule', strokeWidth: 2, strokeCap: 'round' },
            encoding: { y, x: { field: 'low', type: 'quantitative', ...xs }, x2: { field: 'value' }, color },
          },
          {
            mark: { type: 'point', shape: 'circle', size: 100 },
            encoding: {
              y,
              x: { field: 'value', type: 'quantitative', ...xs, title: 'Rank correlation, sim vs real', axis: { format: '.1f', tickCount: 8, grid: true } },
              color,
            },
          },
          {
            transform: [{ filter: 'datum.highlight' }],
            mark: { type: 'text', align: 'left', dx: 9, fontWeight: 600 },
            encoding: { y, x: { field: 'value', type: 'quantitative', ...xs }, text: { field: 'value', format: '.2f' } },
          },
          // invisible full-row hit target (marimo pattern)
          {
            mark: { type: 'bar', opacity: 0, cursor: 'pointer', cornerRadiusEnd: 0, strokeWidth: 0 },
            encoding: {
              y,
              x: { datum: 0.3, type: 'quantitative', ...xs },
              x2: { datum: 1 },
              href: { field: 'url' },
              tooltip: [
                { field: 'study', title: 'Study' },
                { field: 'value', title: 'Correlation', format: '.2f' },
                { field: 'kind', title: 'Evaluator' },
                { field: 'note', title: 'Note' },
              ],
            },
          },
        ],
      },
    ],
  } as VisualizationSpec;
}

/* 2 & 3. Log-scale range charts (market size, cost per hour) ----------------- */
type RangeRow = { label: string; low?: number; high?: number; value?: number; mid?: number; display: string; isEst: boolean; report: string };
function rangeSpec(rows: RangeRow[], opts: { title: string; domain: [number, number]; ticks: number[]; format: string; description: string; seriesA: string; seriesB: string }): VisualizationSpec {
  const values = rows.map((r) => {
    const lo = (r.low ?? r.value) as number;
    const hi = (r.high ?? r.value ?? lo) as number;
    return { label: r.label, lo, hi, mid: r.mid ?? null, display: r.display, kind: r.isEst ? opts.seriesB : opts.seriesA, report: r.report, point: hi <= lo };
  });
  const y = { field: 'label', type: 'nominal', sort: rows.map((r) => r.label), title: null, axis: { labelLimit: 190, labelFontSize: 11.5 } };
  const color = { field: 'kind', type: 'nominal', scale: { domain: [opts.seriesA, opts.seriesB] } };
  const x = { field: 'lo', type: 'quantitative', scale: { type: 'log', domain: opts.domain, zero: false, nice: false }, title: opts.title, axis: { format: opts.format, values: opts.ticks, grid: true } };
  return {
    ...base,
    description: opts.description,
    height: { step: 30 },
    data: { values },
    encoding: { y },
    layer: [
      { transform: [{ filter: '!datum.point' }], mark: { type: 'rule', strokeWidth: 6, strokeCap: 'round' }, encoding: { x, x2: { field: 'hi' }, color } },
      { transform: [{ filter: 'datum.point' }], mark: { type: 'point', shape: 'circle', size: 90 }, encoding: { x, color } },
      {
        transform: [{ filter: 'datum.mid != null' }],
        mark: { type: 'point', shape: 'circle', size: 50, filled: true, fill: 'var(--card)', stroke: 'var(--series-2)', strokeWidth: 2 },
        encoding: { x: { field: 'mid', type: 'quantitative' } },
      },
      {
        mark: { type: 'bar', opacity: 0, strokeWidth: 0, cornerRadiusEnd: 0 },
        encoding: {
          x: { datum: opts.domain[0], type: 'quantitative', scale: { type: 'log', domain: opts.domain, nice: false } },
          x2: { datum: opts.domain[1] },
          tooltip: [
            { field: 'label', title: 'Estimate' },
            { field: 'display', title: 'Value' },
            { field: 'kind', title: 'Type' },
            { field: 'report', title: 'Report' },
          ],
        },
      },
    ],
  } as VisualizationSpec;
}

export const marketSpec = () =>
  rangeSpec(MARKET_ROWS, {
    title: 'US$ millions, log scale',
    domain: [1, 10000],
    ticks: [1, 10, 100, 1000, 10000],
    format: '$~s',
    description: 'Analyst estimates of the robotics simulation software market range from about $0.6B to $6.9B; bottom-up estimates of the reachable slice range from about $1M to $868M.',
    seriesA: 'Published analyst estimate',
    seriesB: 'Bottom-up estimate',
  });
export const costSpec = () =>
  rangeSpec(COST_ROWS, {
    title: 'US$ per usable hour, log scale',
    domain: [0.05, 2000],
    ticks: [0.1, 1, 10, 100, 1000],
    format: '$~g',
    description: 'Batched simulation costs cents per hour; real teleoperation data costs tens to over a thousand dollars per hour.',
    seriesA: 'Published price',
    seriesB: 'Modelled estimate',
  });

/* 4. Pilot gross margin vs delivery hours ---------------------------------- */
export const MARGIN_POINTS = [
  { hours: 16, gm: 0.66 },
  { hours: 22, gm: 0.6 },
  { hours: 32, gm: 0.5 },
  { hours: 80, gm: 0.02 },
];
export function marginSpec(): VisualizationSpec {
  const line = Array.from({ length: 83 }, (_, h) => ({ hours: h, gm: (7500 - 1350 - 75 * h) / 7500 }));
  return {
    ...base,
    description: 'Pilot gross margin falls from 82% at zero delivery hours to zero at 82 hours, for a $7,500 fee with $1,350 direct cost and $75 per hour of labour.',
    height: 200,
    layer: [
      {
        data: { values: line },
        mark: { type: 'area', opacity: 0.1, color: 'var(--series-1)' },
        encoding: { x: { field: 'hours', type: 'quantitative' }, y: { field: 'gm', type: 'quantitative' } },
      },
      {
        data: { values: line },
        mark: { type: 'line', color: 'var(--series-1)' },
        encoding: {
          x: { field: 'hours', type: 'quantitative', title: 'Delivery hours per pilot', scale: { domain: [0, 90] } },
          y: { field: 'gm', type: 'quantitative', title: 'Gross margin', axis: { format: '.0%', tickCount: 5, domain: false, ticks: false }, scale: { domain: [0, 0.9] } },
        },
      },
      {
        data: { values: [{ gm: 0.6 }] },
        mark: { type: 'rule', strokeWidth: 1, color: 'var(--chart-axis)' },
        encoding: { y: { field: 'gm', type: 'quantitative' } },
      },
      {
        data: { values: MARGIN_POINTS },
        mark: { type: 'point', shape: 'circle', color: 'var(--series-1)' },
        encoding: {
          x: { field: 'hours', type: 'quantitative' },
          y: { field: 'gm', type: 'quantitative' },
          tooltip: [
            { field: 'hours', title: 'Hours' },
            { field: 'gm', title: 'Gross margin', format: '.0%' },
          ],
        },
      },
      {
        data: { values: [{ hours: 22, gm: 0.6, t: '22 h keeps 60% margin' }] },
        mark: { type: 'text', align: 'left', dx: 8, dy: -10, fontWeight: 600 },
        encoding: { x: { field: 'hours', type: 'quantitative' }, y: { field: 'gm', type: 'quantitative' }, text: { field: 't' } },
      },
    ],
  } as VisualizationSpec;
}

/* 5. Papers per year, stacked by theme ------------------------------------- */
export function paperSpec(papers: Paper[], themes: string[], active: string): VisualizationSpec {
  const values = papers.filter((p) => p.year).map((p) => ({ year: String(p.year), theme: p.theme, title: p.title }));
  return {
    ...base,
    description: 'Papers in the register by publication year and theme. Most are from 2025 and 2026.',
    height: 210,
    data: { values },
    mark: { type: 'bar', width: { band: 0.6 } },
    encoding: {
      x: { field: 'year', type: 'ordinal', title: null, axis: { labelAngle: 0 } },
      y: { aggregate: 'count', type: 'quantitative', title: 'Papers', axis: { tickMinStep: 1 } },
      color: { field: 'theme', type: 'nominal', scale: { domain: themes } },
      order: { field: 'theme', sort: 'ascending' },
      opacity: active === 'All' ? { value: 1 } : { condition: { test: `datum.theme === ${JSON.stringify(active)}`, value: 1 }, value: 0.18 },
      tooltip: [
        { field: 'year', title: 'Year' },
        { field: 'theme', title: 'Theme' },
        { aggregate: 'count', title: 'Papers' },
      ],
    },
    config: { legend: { columns: 3, labelLimit: 160 } },
  } as VisualizationSpec;
}

/* 6. Engine capability heatmap (sequential, one hue) ----------------------- */
export const ENGINE_DIMS: [keyof (typeof ENGINE_SCORECARD)[number], string, string][] = [
  ['dynamics', 'Dynamics', 'Dynamics'],
  ['sensors', 'Sensors', 'Sensors'],
  ['gpu', 'GPU batch', 'GPU batch'],
  ['rosAmr', 'ROS/AMR', 'ROS / AMR'],
  ['setup', 'Setup', 'Ease of setup'],
];
export function engineSpec(): VisualizationSpec {
  const values = ENGINE_SCORECARD.flatMap((e) => ENGINE_DIMS.map(([k, label]) => ({ engine: e.name, dim: label, score: e[k] as number })));
  return {
    ...base,
    description: 'Analyst scores (0 to 100) for seven simulator families across five capabilities.',
    height: { step: 34 },
    data: { values },
    encoding: {
      x: { field: 'dim', type: 'nominal', sort: ENGINE_DIMS.map((d) => d[1]), title: null, axis: { orient: 'top', labelAngle: 0, labelFontSize: 11, labelLimit: 80 } },
      y: { field: 'engine', type: 'nominal', sort: null, title: null, axis: { labelLimit: 190, labelFontSize: 11.5 } },
    },
    layer: [
      {
        mark: { type: 'rect', cornerRadius: 4, stroke: 'var(--card)', strokeWidth: 2 },
        encoding: {
          color: { field: 'score', type: 'quantitative', scale: { range: 'heatmap', domain: [20, 100] }, legend: { title: 'Score', orient: 'right', direction: 'vertical', gradientLength: 120 } },
          tooltip: [
            { field: 'engine', title: 'Engine' },
            { field: 'dim', title: 'Capability' },
            { field: 'score', title: 'Score' },
          ],
        },
      },
      {
        mark: { type: 'text', fontWeight: 600, fontSize: 11.5 },
        encoding: {
          text: { field: 'score' },
          color: { condition: { test: 'datum.score >= 75', value: 'var(--seq-ink)' }, value: 'var(--foreground)' },
        },
      },
    ],
  } as VisualizationSpec;
}

/* 7. Competitive positioning (judgment, not measured) ---------------------- */
export const QUAD_POINTS = [
  { name: 'Bifrost Manifold', x: 0.15, y: 0.2 },
  { name: 'Isaac Lab-Arena', x: 0.3, y: 0.1 },
  { name: 'MuJoCo / ManiSkill', x: 0.22, y: 0.4 },
  { name: 'Idealworks / Siemens', x: 0.78, y: 0.22 },
  { name: 'Trekion / Parallel Domain', x: 0.7, y: 0.4 },
  { name: 'Robocurve / RoboChallenge', x: 0.19, y: 0.72 },
  { name: 'RoboArena', x: 0.28, y: 0.89 },
  { name: 'InOrbit + integrator', x: 0.71, y: 0.74 },
  { name: 'OEM / plant team', x: 0.9, y: 0.91 },
];
export function quadrantSpec(): VisualizationSpec {
  const pts = [...QUAD_POINTS.map((p) => ({ ...p, group: 'Existing player' })), { name: 'Proposed acceptance wedge', x: 0.82, y: 0.6, group: 'Proposed wedge' }];
  const quads = [
    { x: 0, x2: 0.5, y: 0, y2: 0.5, t: 'Shared benchmark, virtual' },
    { x: 0.5, x2: 1, y: 0, y2: 0.5, t: 'Customer site, virtual' },
    { x: 0, x2: 0.5, y: 0.5, y2: 1, t: 'Shared benchmark, physical' },
    { x: 0.5, x2: 1, y: 0.5, y2: 1, t: 'Customer site, physical' },
  ];
  const xs = { scale: { domain: [0, 1] } };
  const ys = { scale: { domain: [0, 1], reverse: true } };
  return {
    ...base,
    description: 'Positioning map. Horizontal: shared benchmarks to customer-specific sites. Vertical: virtual simulation to physical field evidence. The proposed acceptance wedge sits in the customer-specific, physical quadrant.',
    height: 320,
    layer: [
      {
        data: { values: quads },
        mark: { type: 'rect', fill: 'var(--muted)', stroke: 'var(--card)', strokeWidth: 3, cornerRadius: 6, opacity: 0.7 },
        encoding: { x: { field: 'x', type: 'quantitative', ...xs, axis: null }, x2: { field: 'x2' }, y: { field: 'y', type: 'quantitative', ...ys, axis: null }, y2: { field: 'y2' } },
      },
      {
        data: { values: quads },
        mark: { type: 'text', align: 'left', baseline: 'bottom', dx: 8, dy: -7, fontSize: 10.5, fontWeight: 600, color: 'var(--muted-foreground)' },
        encoding: { x: { field: 'x', type: 'quantitative', ...xs }, y: { field: 'y2', type: 'quantitative', ...ys }, text: { field: 't' } },
      },
      {
        data: { values: pts },
        mark: { type: 'point', shape: 'circle' },
        encoding: {
          x: { field: 'x', type: 'quantitative', ...xs },
          y: { field: 'y', type: 'quantitative', ...ys },
          color: { field: 'group', type: 'nominal', scale: { domain: ['Existing player', 'Proposed wedge'], range: ['var(--series-1)', 'var(--series-2)'] } },
          size: { condition: { test: "datum.group === 'Proposed wedge'", value: 220 }, value: 80 },
          tooltip: [
            { field: 'name', title: 'Player' },
            { field: 'group', title: 'Group' },
          ],
        },
      },
      {
        data: { values: pts },
        mark: { type: 'text', dy: -12, fontSize: 11, fontWeight: 500 },
        encoding: {
          x: { field: 'x', type: 'quantitative', ...xs },
          y: { field: 'y', type: 'quantitative', ...ys },
          text: { field: 'name' },
          fontWeight: { condition: { test: "datum.group === 'Proposed wedge'", value: 700 }, value: 500 },
        },
      },
    ],
  } as VisualizationSpec;
}

/* 8. Companies by category (one series) ------------------------------------ */
export function playerSpec(players: Player[]): VisualizationSpec {
  const values = players.map((p) => ({ category: p.category }));
  return {
    ...base,
    description: 'Number of companies in the atlas by category.',
    height: { step: 26 },
    data: { values },
    mark: { type: 'bar', color: 'var(--series-1)', height: { band: 0.6 } },
    encoding: {
      y: { field: 'category', type: 'nominal', sort: '-x', title: null, axis: { labelLimit: 200, labelFontSize: 11.5 } },
      x: { aggregate: 'count', type: 'quantitative', title: 'Companies', axis: { tickMinStep: 1 } },
      tooltip: [
        { field: 'category', title: 'Category' },
        { aggregate: 'count', title: 'Companies' },
      ],
    },
  } as VisualizationSpec;
}
