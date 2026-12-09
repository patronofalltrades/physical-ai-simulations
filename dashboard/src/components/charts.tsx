import { CORRELATIONS, COST_ROWS, ENGINE_SCORECARD, MARKET_ROWS, STACK_LAYERS } from '../data/atlas';
import type { Paper } from '../data/types';

/* All colours come from CSS variables so charts follow light/dark themes. */
const C = {
  ink: 'var(--c-ink)',
  muted: 'var(--c-muted)',
  faint: 'var(--c-faint)',
  surface: 'var(--c-surface)',
  surface2: 'var(--c-surface-2)',
  border: 'var(--c-border)',
  primary: 'var(--c-primary)',
  primarySoft: 'var(--c-primary-soft)',
  accent: 'var(--c-accent)',
  accentSoft: 'var(--c-accent-soft)',
  teal: 'var(--c-teal)',
  violet: 'var(--c-violet)',
  rose: 'var(--c-rose)',
};

/* ------------------------------------------------------------------------ */
/* 1. Seven-layer stack with value-accrual bars                              */
/* ------------------------------------------------------------------------ */

export function StackDiagram({ selectedId, onSelect }: { selectedId: string; onSelect: (id: string) => void }) {
  return (
    <div role="listbox" aria-label="Robotics simulation stack layers" className="flex flex-col gap-1.5">
      {STACK_LAYERS.map((layer) => {
        const selected = layer.id === selectedId;
        const tone = layer.highlighted ? C.primary : layer.id === 'eval' || layer.id === 'fleet' ? C.teal : C.muted;
        return (
          <button
            key={layer.id}
            role="option"
            aria-selected={selected}
            type="button"
            onClick={() => onSelect(layer.id)}
            className={`stack-row pressable ${selected ? 'stack-row-selected' : ''} ${layer.highlighted ? 'stack-row-focus' : ''}`}
          >
            <span className="flex items-center gap-2 min-w-0">
              <span className="font-semibold truncate">{layer.shortName}</span>
              {layer.highlighted && <span className="tag-focus hidden sm:inline">Sim layer</span>}
            </span>
            <span className="flex items-center gap-2 shrink-0" aria-label={`Value accrual score ${layer.valueScore} of 100`}>
              <span className="bar-track w-14 sm:w-40">
                <span className="bar-fill" style={{ width: `${layer.valueScore}%`, background: tone }} />
              </span>
              <span className="mono text-xs w-6 text-right">{layer.valueScore}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* 2. Competitive positioning quadrant                                        */
/* ------------------------------------------------------------------------ */

const QUAD_POINTS = [
  { name: 'Bifrost Manifold', x: 110, y: 78, c: C.primary },
  { name: 'Isaac Lab-Arena', x: 175, y: 52, c: C.primary },
  { name: 'MuJoCo / ManiSkill', x: 140, y: 128, c: C.muted },
  { name: 'Idealworks / Siemens', x: 380, y: 82, c: C.teal },
  { name: 'Trekion / Parallel Domain', x: 345, y: 128, c: C.teal },
  { name: 'Robocurve / RoboChallenge', x: 125, y: 212, c: C.violet },
  { name: 'RoboArena', x: 165, y: 256, c: C.violet },
  { name: 'InOrbit + integrator', x: 350, y: 218, c: C.teal },
  { name: 'OEM / plant team', x: 430, y: 262, c: C.muted },
];

export function Quadrant() {
  return (
    <figure>
      <svg viewBox="0 0 520 310" className="w-full h-auto" role="img" aria-labelledby="quad-title quad-desc">
        <title id="quad-title">Competitive positioning quadrant</title>
        <desc id="quad-desc">
          Horizontal axis runs from shared benchmarks to customer-specific sites. Vertical axis runs from virtual simulation to physical field
          evidence. The proposed acceptance wedge sits in the customer-specific, physical-evidence quadrant.
        </desc>
        <rect x="45" y="25" width="215" height="130" fill={C.surface2} />
        <rect x="260" y="25" width="215" height="130" fill={C.primarySoft} opacity="0.5" />
        <rect x="45" y="155" width="215" height="130" fill={C.surface2} />
        <rect x="260" y="155" width="215" height="130" fill={C.accentSoft} opacity="0.6" />
        <line x1="260" y1="25" x2="260" y2="285" stroke={C.border} strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="45" y1="155" x2="475" y2="155" stroke={C.border} strokeWidth="1.5" strokeDasharray="4 4" />
        <rect x="45" y="25" width="430" height="260" fill="none" stroke={C.border} strokeWidth="1.5" rx="8" />
        <text x="55" y="18" fontSize="11" fontWeight="700" fill={C.muted}>SHARED BENCHMARKS</text>
        <text x="465" y="18" textAnchor="end" fontSize="11" fontWeight="700" fill={C.muted}>CUSTOMER-SPECIFIC SITE</text>
        <text x="16" y="90" fontSize="11" fontWeight="700" fill={C.muted} transform="rotate(-90 16 90)" textAnchor="middle">VIRTUAL SIM</text>
        <text x="16" y="220" fontSize="11" fontWeight="700" fill={C.muted} transform="rotate(-90 16 220)" textAnchor="middle">PHYSICAL FIELD</text>
        {QUAD_POINTS.map((p) => (
          <g key={p.name}>
            <circle cx={p.x} cy={p.y} r="5" fill={p.c} stroke={C.surface} strokeWidth="1.5" />
            <text x={p.x} y={p.y - 10} textAnchor="middle" fontSize="11" fontWeight="600" fill={C.ink}>
              {p.name}
            </text>
          </g>
        ))}
        <circle cx="400" cy="178" r="13" fill={C.accent} fillOpacity="0.18" stroke={C.accent} strokeWidth="2" strokeDasharray="3 2" />
        <circle cx="400" cy="178" r="5.5" fill={C.accent} />
        <text x="400" y="200" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.ink}>Proposed acceptance wedge</text>
      </svg>
      <figcaption className="caption">Positions are a judgment from both reports (ChatGPT matrix, Claude §2), not measured data.</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------------ */
/* 3. Engine scorecard (heat table)                                           */
/* ------------------------------------------------------------------------ */

export function EngineScorecard() {
  const cols = ['Dynamics', 'Sensors', 'GPU batch', 'ROS / AMR', 'Ease of setup'];
  const tone = (v: number) => (v >= 85 ? 'heat-4' : v >= 70 ? 'heat-3' : v >= 50 ? 'heat-2' : 'heat-1');
  return (
    <div className="overflow-x-auto">
      <table className="data-table min-w-[560px]">
        <caption className="sr-only">Simulator capability scores, 0 to 100</caption>
        <thead>
          <tr>
            <th scope="col">Engine</th>
            {cols.map((c) => (
              <th key={c} scope="col" className="text-center">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ENGINE_SCORECARD.map((e) => (
            <tr key={e.name}>
              <th scope="row" className="font-semibold">
                {e.name}
              </th>
              {[e.dynamics, e.sensors, e.gpu, e.rosAmr, e.setup].map((v, i) => (
                <td key={i} className="text-center">
                  <span className={`heat ${tone(v)}`}>{v}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* 4. Log-scale range chart (market size, cost per hour)                      */
/* ------------------------------------------------------------------------ */

type RangeRow = { label: string; low?: number; high?: number; value?: number; mid?: number; display: string; isEst: boolean; report: string };

function LogRange({ rows, min, max, ticks, fmt, title, desc }: { rows: RangeRow[]; min: number; max: number; ticks: number[]; fmt: (n: number) => string; title: string; desc: string }) {
  const L = 178;
  const W = 250;
  const VW = 520;
  const toX = (v: number) => L + ((Math.log10(v) - Math.log10(min)) / (Math.log10(max) - Math.log10(min))) * W;
  const rowH = 30;
  const H = 18 + rows.length * rowH + 20;
  return (
    <svg viewBox={`0 0 ${VW} ${H}`} className="w-full h-auto" role="img" aria-label={`${title}. ${desc}`}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={toX(t)} y1="8" x2={toX(t)} y2={H - 20} stroke={C.border} strokeWidth="1" />
          <text x={toX(t)} y={H - 6} textAnchor="middle" fontSize="11" fill={C.muted}>
            {fmt(t)}
          </text>
        </g>
      ))}
      {rows.map((r, i) => {
        const y = 14 + i * rowH;
        const lo = (r.low ?? r.value) as number;
        const hi = (r.high ?? r.value ?? lo) as number;
        const x1 = toX(lo);
        const x2 = toX(hi);
        const stroke = r.isEst ? C.accent : C.primary;
        return (
          <g key={r.label}>
            <text x={L - 8} y={y + 10} textAnchor="end" fontSize="12" fontWeight="600" fill={C.ink}>
              {r.label}
            </text>
            <text x={L - 8} y={y + 23} textAnchor="end" fontSize="10.5" fill={C.muted}>
              {r.report} report
            </text>
            {hi > lo ? (
              <>
                <line x1={x1} y1={y + 8} x2={x2} y2={y + 8} stroke={stroke} strokeWidth="6" strokeLinecap="round" strokeDasharray={r.isEst ? '6 3' : undefined} opacity="0.85" />
                {r.mid && <circle cx={toX(r.mid)} cy={y + 8} r="4" fill={C.surface} stroke={stroke} strokeWidth="2" />}
              </>
            ) : (
              <circle cx={x1} cy={y + 8} r="5" fill={r.isEst ? C.surface : stroke} stroke={stroke} strokeWidth="2" />
            )}
            <text x={x2 + 9} y={y + 12} fontSize="11.5" fontWeight="700" fill={C.ink}>
              {r.display}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function MarketChart() {
  return (
    <LogRange
      rows={MARKET_ROWS}
      min={1}
      max={10000}
      ticks={[1, 10, 100, 1000, 10000]}
      fmt={(t) => (t >= 1000 ? `$${t / 1000}B` : `$${t}M`)}
      title="Market size estimates on a log scale"
      desc="Analyst estimates range from about $0.6B to $6.9B; bottom-up estimates of the reachable slice range from about $1M to $868M."
    />
  );
}

export function CostChart() {
  return (
    <LogRange
      rows={COST_ROWS}
      min={0.05}
      max={2000}
      ticks={[0.1, 1, 10, 100, 1000]}
      fmt={(t) => `$${t}`}
      title="Cost per usable hour on a log scale"
      desc="Batched simulation costs cents per hour; real teleoperation data costs tens to over a thousand dollars per hour."
    />
  );
}

/* ------------------------------------------------------------------------ */
/* 5. Sim-to-real correlation dot plot                                        */
/* ------------------------------------------------------------------------ */

export function CorrelationPlot() {
  const L = 230;
  const W = 300;
  const min = 0.3;
  const toX = (v: number) => L + ((v - min) / (1 - min)) * W;
  const rowH = 28;
  const H = 20 + CORRELATIONS.length * rowH + 22;
  const kindColor: Record<string, string> = { 'Physics sim': C.primary, 'Real-to-sim': C.teal, 'World model': C.violet };
  return (
    <figure>
      <svg viewBox={`0 0 600 ${H}`} className="w-full h-auto" role="img" aria-labelledby="corr-title corr-desc">
        <title id="corr-title">Sim-to-real ranking correlation by study</title>
        <desc id="corr-desc">
          Most studies report rank correlations between 0.78 and 0.99, mostly self-reported. A 2026 replication of SIMPLER on newer policies fell to about 0.40.
        </desc>
        {[0.4, 0.6, 0.8, 1].map((t) => (
          <g key={t}>
            <line x1={toX(t)} y1="10" x2={toX(t)} y2={H - 22} stroke={C.border} strokeWidth="1" />
            <text x={toX(t)} y={H - 6} textAnchor="middle" fontSize="11" fill={C.muted}>
              {t.toFixed(1)}
            </text>
          </g>
        ))}
        <line x1={toX(0.92)} y1="10" x2={toX(0.92)} y2={H - 22} stroke={C.accent} strokeWidth="1.5" strokeDasharray="3 3" />
        {CORRELATIONS.map((r, i) => {
          const y = 18 + i * rowH;
          const col = kindColor[r.kind];
          return (
            <g key={r.label}>
              <a href={r.url} target="_blank" rel="noopener noreferrer">
                <text x={L - 10} y={y + 4} textAnchor="end" fontSize="11.5" fontWeight="600" fill={C.ink} className="svg-link">
                  {r.label}
                </text>
              </a>
              {r.note && (
                <text x={L - 10} y={y + 16} textAnchor="end" fontSize="10" fill={C.muted}>
                  {r.note}
                </text>
              )}
              {'low' in r && r.low !== undefined && (
                <line x1={toX(r.low)} y1={y} x2={toX(r.value)} y2={y} stroke={col} strokeWidth="2" opacity="0.6" />
              )}
              <circle cx={toX(r.value)} cy={y} r="6" fill={col} stroke={C.surface} strokeWidth="1.5" />
              <text x={toX(r.value) + 11} y={y + 4} fontSize="11.5" fontWeight="700" fill={C.ink}>
                {r.value.toFixed(2)}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="caption flex flex-wrap gap-x-4 gap-y-1">
        <span><span className="legend-dot" style={{ background: C.primary }} /> Physics sim</span>
        <span><span className="legend-dot" style={{ background: C.teal }} /> Real-to-sim</span>
        <span><span className="legend-dot" style={{ background: C.violet }} /> World model</span>
        <span>Dashed line: SIMPLER's 2024 result (0.92). Most figures are reported by the evaluator's own authors.</span>
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------------ */
/* 6. Pilot margin vs delivery hours (ChatGPT report model)                   */
/* ------------------------------------------------------------------------ */

export function MarginBridge() {
  const toX = (h: number) => 55 + (h / 90) * 420;
  const toY = (gm: number) => 155 - (gm / 0.9) * 130;
  const pts = [
    { h: 16, gm: 0.66, label: '16h · 66%' },
    { h: 22, gm: 0.6, label: '22h · 60% target' },
    { h: 32, gm: 0.5, label: '32h · 50%' },
    { h: 80, gm: 0.02, label: '80h · 2%' },
  ];
  return (
    <svg viewBox="0 0 510 190" className="w-full h-auto" role="img" aria-label="Pilot gross margin falls from 82% at zero delivery hours to zero at 82 hours, for a $7,500 fee with $1,350 direct cost and $75 per hour labour.">
      {[0, 0.2, 0.4, 0.6, 0.8].map((t) => (
        <g key={t}>
          <line x1="55" y1={toY(t)} x2="475" y2={toY(t)} stroke={C.border} />
          <text x="48" y={toY(t) + 4} textAnchor="end" fontSize="11" fill={C.muted}>
            {Math.round(t * 100)}%
          </text>
        </g>
      ))}
      {[0, 20, 40, 60, 80].map((h) => (
        <text key={h} x={toX(h)} y="175" textAnchor="middle" fontSize="11" fill={C.muted}>
          {h}h
        </text>
      ))}
      <polygon points={`${toX(0)},${toY(0.82)} ${toX(82)},${toY(0)} ${toX(0)},${toY(0)}`} fill={C.teal} fillOpacity="0.12" />
      <line x1={toX(0)} y1={toY(0.82)} x2={toX(82)} y2={toY(0)} stroke={C.teal} strokeWidth="2.5" strokeDasharray="5 3" />
      {pts.map((p) => (
        <g key={p.h}>
          <circle cx={toX(p.h)} cy={toY(p.gm)} r="5" fill={C.accent} stroke={C.surface} strokeWidth="1.5" />
          <text
            x={p.h === 16 || p.h === 80 ? toX(p.h) - 9 : toX(p.h) + 9}
            y={p.h === 32 ? toY(p.gm) + 17 : toY(p.gm) - 9}
            textAnchor={p.h === 16 || p.h === 80 ? 'end' : 'start'}
            fontSize="11.5"
            fontWeight="700"
            fill={C.ink}
          >
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------------ */
/* 7. Paper timeline by theme                                                 */
/* ------------------------------------------------------------------------ */

const THEME_COLORS: Record<string, string> = {
  'Sim-to-Real': C.primary,
  'Real-to-Sim Twins': C.teal,
  'Sim Benchmarks': C.muted,
  'Policy Evaluation': C.accent,
  'World Models': C.violet,
  'Synthetic Data': C.rose,
};

export function PaperTimeline({ papers, themes, active, onSelect }: { papers: Paper[]; themes: string[]; active: string; onSelect: (t: string) => void }) {
  const years = [2012, 2017, 2019, 2020, 2021, 2023, 2024, 2025, 2026];
  const toX = (y: number) => {
    const idx = years.indexOf(y);
    return 150 + (idx >= 0 ? idx : years.length - 1) * 54;
  };
  return (
    <div className="overflow-x-auto">
      <svg viewBox="0 0 640 190" className="w-full min-w-[560px] h-auto" role="img" aria-label="Papers by theme and year; most are from 2025 and 2026.">
        {years.map((y) => (
          <g key={y}>
            <line x1={toX(y)} y1="12" x2={toX(y)} y2="164" stroke={C.border} />
            <text x={toX(y)} y="182" textAnchor="middle" fontSize="11" fontWeight="600" fill={C.muted}>
              {y}
            </text>
          </g>
        ))}
        {themes.map((t, row) => {
          const y = 24 + row * 25;
          const dim = active !== 'All' && active !== t;
          const counts: Record<number, number> = {};
          return (
            <g key={t} opacity={dim ? 0.3 : 1} onClick={() => onSelect(active === t ? 'All' : t)} className="cursor-pointer">
              <text x="138" y={y + 4} textAnchor="end" fontSize="11.5" fontWeight="600" fill={C.ink}>
                {t}
              </text>
              <line x1="146" y1={y} x2="620" y2={y} stroke={C.surface2} strokeWidth="2" />
              {papers
                .filter((p) => p.theme === t && p.year)
                .map((p) => {
                  const n = counts[p.year!] || 0;
                  counts[p.year!] = n + 1;
                  const cx = toX(p.year!) + (n % 4) * 9 - 12;
                  return (
                    <circle key={p.arxivId || p.title} cx={cx} cy={y + (n >= 4 ? 6 : 0)} r="4.5" fill={THEME_COLORS[t] ?? C.muted} stroke={C.surface} strokeWidth="1.2">
                      <title>{`${p.title} (${p.year})`}</title>
                    </circle>
                  );
                })}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
