import { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { STACK_LAYERS } from '../data/atlas';
import { ALL_REPORTS, LOADED_REPORTS } from '../data/types';
import { CoverageChip, EvidenceBadge, PageHeader } from '../components/ui';

/* Layout of the stack as a left-to-right lineage graph (OpenMetadata lineage view). */
const W = 172;
const H = 84;
const COL = (i: number) => 16 + i * 196;
const POS: Record<string, { x: number; y: number }> = {
  hardware: { x: COL(0), y: 150 },
  middleware: { x: COL(1), y: 150 },
  simulation: { x: COL(2), y: 70 },
  'world-models': { x: COL(2), y: 236 },
  data: { x: COL(3), y: 150 },
  eval: { x: COL(4), y: 150 },
  fleet: { x: COL(5), y: 150 },
};
type Edge = { from: string; to: string; kind?: 'over' | 'feedback'; label?: string };
const EDGES: Edge[] = [
  { from: 'hardware', to: 'middleware' },
  { from: 'middleware', to: 'simulation' },
  { from: 'middleware', to: 'world-models' },
  { from: 'simulation', to: 'data' },
  { from: 'world-models', to: 'data' },
  { from: 'data', to: 'eval' },
  { from: 'simulation', to: 'eval', kind: 'over' },
  { from: 'eval', to: 'fleet' },
  { from: 'fleet', to: 'eval', kind: 'feedback', label: 'Field failures become regression tests' },
];

function path(e: Edge) {
  const a = POS[e.from];
  const b = POS[e.to];
  if (e.kind === 'feedback') {
    const x1 = a.x + W / 2;
    const x2 = b.x + W / 2;
    const y = a.y + H;
    return `M ${x1} ${y} C ${x1} ${y + 90}, ${x2} ${y + 90}, ${x2} ${y + 6}`;
  }
  if (e.kind === 'over') {
    const x1 = a.x + W;
    const y1 = a.y + H / 2;
    const x2 = b.x + W / 2;
    const y2 = b.y;
    return `M ${x1} ${y1} C ${x1 + 120} ${y1}, ${x2} ${y1 - 10}, ${x2} ${y2 - 6}`;
  }
  const x1 = a.x + W;
  const y1 = a.y + H / 2;
  const x2 = b.x - 6;
  const y2 = b.y + H / 2;
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

export default function Lineage() {
  const [sel, setSel] = useState('simulation');
  const [tab, setTab] = useState<'lineage' | 'impact'>('lineage');
  const layer = STACK_LAYERS.find((l) => l.id === sel) ?? STACK_LAYERS[2];
  const upstream = EDGES.filter((e) => e.to === sel && e.kind !== 'feedback').map((e) => e.from);
  const downstream = EDGES.filter((e) => e.from === sel && e.kind !== 'feedback').map((e) => e.to);
  const name = (id: string) => STACK_LAYERS.find((l) => l.id === id)?.shortName.replace(/^\d+\.\s*/, '') ?? id;

  return (
    <div className="page-enter">
      <PageHeader
        crumbs={[{ label: 'Sim Atlas', href: '#/' }, { label: 'Lineage' }]}
        title="Where the simulation layer lives"
        lead="The robotics stack as a lineage graph: what each layer feeds, who owns it and where value accrues. Select a node to inspect it. Edges are the atlas's reading of the stack (judgment)."
      />

      <div className="tabs mb-4" role="tablist" aria-label="Lineage views">
        {(
          [
            ['lineage', 'Lineage'],
            ['impact', 'Impact analysis'],
          ] as const
        ).map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className="tab" onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>

      {tab === 'lineage' ? (
        <div className="grid gap-4 2xl:grid-cols-[minmax(0,1fr)_340px] items-start">
          <section className="card p-2 min-w-0">
            <div className="overflow-x-auto">
              <svg viewBox="0 44 1196 300" className="lineage-canvas w-full min-w-[880px] h-auto block" role="group" aria-label="Robotics stack lineage graph">
                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--chart-axis)" />
                  </marker>
                  <marker id="arrow-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary)" />
                  </marker>
                </defs>
                {EDGES.map((e) => {
                  const active = e.from === sel || e.to === sel;
                  return (
                    <g key={`${e.from}-${e.to}`}>
                      <path d={path(e)} className={`lineage-edge ${active ? 'active' : ''}`} strokeDasharray={e.kind === 'feedback' ? '5 4' : undefined} markerEnd={`url(#${active ? 'arrow-active' : 'arrow'})`} />
                      {e.label && (
                        <text x={(POS[e.from].x + POS[e.to].x + W) / 2} y={POS[e.from].y + H + 82} textAnchor="middle" fontSize="11.5" fill="var(--muted-foreground)">
                          {e.label}
                        </text>
                      )}
                    </g>
                  );
                })}
                {STACK_LAYERS.map((l, i) => {
                  const p = POS[l.id];
                  const pressed = l.id === sel;
                  const short = l.shortName.replace(/^\d+\.\s*/, '');
                  return (
                    <g
                      key={l.id}
                      className="lineage-node"
                      transform={`translate(${p.x} ${p.y})`}
                      role="button"
                      tabIndex={0}
                      aria-pressed={pressed}
                      aria-label={`${l.name}, value-accrual score ${l.valueScore} of 100`}
                      onClick={() => setSel(l.id)}
                      onKeyDown={(ev) => {
                        if (ev.key === 'Enter' || ev.key === ' ') {
                          ev.preventDefault();
                          setSel(l.id);
                        }
                      }}
                    >
                      <rect className="node-bg" width={W} height={H} rx="9" />
                      <rect width="4" height={H - 20} x="0" y="10" rx="2" fill={l.highlighted ? 'var(--series-2)' : 'var(--series-1)'} />
                      <text x="14" y="21" fontSize="10.5" fontWeight="600" fill="var(--muted-foreground)">
                        LAYER {i + 1}
                        {l.highlighted ? ' · SIM' : ''}
                      </text>
                      <text x="14" y="40" fontSize="13" fontWeight="650" fill="var(--foreground)">
                        {short.length > 22 ? `${short.slice(0, 21)}…` : short}
                      </text>
                      <rect x="14" y="56" width="110" height="6" rx="3" fill="var(--muted)" />
                      <rect x="14" y="56" width={(110 * l.valueScore) / 100} height="6" rx="3" fill="var(--series-1)" />
                      <text x="132" y="62" fontSize="11" fontWeight="600" fill="var(--foreground)">
                        {l.valueScore}
                      </text>
                      <g transform="translate(14 72)">
                        {ALL_REPORTS.map((r, j) => {
                          const loaded = LOADED_REPORTS.includes(r.id);
                          const has = loaded && l.coverage[r.id as 'claude' | 'chatgpt'];
                          return (
                            <circle key={r.id} cx={j * 10 + 3} cy="0" r="3" fill={has ? 'var(--primary)' : loaded ? 'var(--border)' : 'none'} stroke={loaded ? 'none' : 'var(--faint)'} strokeDasharray="1.5 1.5" />
                          );
                        })}
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>
            <p className="caption px-2 pt-2 pb-1 flex flex-wrap gap-x-4 gap-y-1">
              <span>
                <span className="legend-swatch" style={{ background: 'var(--series-2)' }} /> Simulation layer
              </span>
              <span>
                <span className="legend-swatch" style={{ background: 'var(--series-1)' }} /> Other layers
              </span>
              <span>Bar = value-accrual score (judgment, 0–100). Dots = report coverage (Claude, ChatGPT, Gemini, Grok).</span>
            </p>
          </section>

          <aside className="card 2xl:sticky 2xl:top-[calc(var(--topbar-h)+1rem)]" aria-live="polite">
            <div key={layer.id} className="page-enter">
              <div className="card-head !items-start">
                <div>
                  <p className="caption">Stack layer</p>
                  <h2 className="text-[15px] font-semibold">{layer.name}</h2>
                </div>
                <CoverageChip coverage={layer.coverage} />
              </div>
              <div className="card-pad space-y-3 text-[13px]">
                <div>
                  <span className="label">Value-accrual score</span>
                  <div className="flex items-center gap-2">
                    <span className="bar-track flex-1">
                      <span className="bar-fill" style={{ width: `${layer.valueScore}%` }} />
                    </span>
                    <span className="mono font-semibold">{layer.valueScore}</span>
                  </div>
                </div>
                <div>
                  <span className="label">Typical owner</span>
                  {layer.owner}
                </div>
                <div>
                  <span className="label">What crosses the boundary</span>
                  {layer.crossesBoundary}
                </div>
                <div>
                  <span className="label">Where value accrues</span>
                  <span className="text-[var(--primary)] font-medium">{layer.valueAccrual}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="label">Upstream</span>
                    {upstream.length ? upstream.map(name).join(', ') : '—'}
                  </div>
                  <div>
                    <span className="label">Downstream</span>
                    {downstream.length ? downstream.map(name).join(', ') : '—'}
                  </div>
                </div>
                <EvidenceBadge type={layer.evidence} confidence={layer.confidence} sourceUrl={layer.sourceUrl} sourceLabel={layer.sourceLabel} />
                <a className="btn pressable w-full justify-center" href={`#/asset/layers/${layer.id}`}>
                  Open layer page <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      ) : (
        <section className="card">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Layer</th>
                  <th>Upstream</th>
                  <th>Downstream</th>
                  <th>Typical owner</th>
                  <th className="num">Value score</th>
                  <th>Coverage</th>
                </tr>
              </thead>
              <tbody>
                {STACK_LAYERS.map((l) => (
                  <tr key={l.id}>
                    <td className="font-semibold">
                      <a className="link" href={`#/asset/layers/${l.id}`}>
                        {l.name}
                      </a>
                    </td>
                    <td className="text-muted">{EDGES.filter((e) => e.to === l.id && e.kind !== 'feedback').map((e) => name(e.from)).join(', ') || '—'}</td>
                    <td className="text-muted">{EDGES.filter((e) => e.from === l.id && e.kind !== 'feedback').map((e) => name(e.to)).join(', ') || '—'}</td>
                    <td className="text-muted max-w-xs">{l.owner}</td>
                    <td className="num mono">{l.valueScore}</td>
                    <td>
                      <CoverageChip coverage={l.coverage} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="caption p-3 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5" aria-hidden="true" /> The feedback edge (fleet ops back to eval) is the atlas's core thesis: field failures should become tests that run before the next release.
          </p>
        </section>
      )}
    </div>
  );
}
