import { useMemo, useState } from 'react';
import { ChartCard } from '../charts/ChartCard';
import { ENGINE_DIMS, KIND_ORDER, MARGIN_POINTS, QUAD_POINTS, correlationSpec, costSpec, engineSpec, marginSpec, marketSpec, paperSpec, playerSpec, quadrantSpec } from '../charts/specs';
import { CORRELATIONS, COST_ROWS, ENGINE_SCORECARD, MARKET_ROWS } from '../data/atlas';
import { PAPERS, PAPER_THEMES, PLAYERS } from '../data/merged';
import { EvidenceBadge, FilterPills, PageHeader } from '../components/ui';

const TABS = [
  ['evidence', 'Sim-to-real evidence'],
  ['economics', 'Market & economics'],
  ['landscape', 'Landscape & technology'],
  ['research', 'Research activity'],
] as const;
type TabId = (typeof TABS)[number][0];

export default function Insights({ initial }: { initial?: string }) {
  const [tab, setTab] = useState<TabId>((TABS.find((t) => t[0] === initial)?.[0] ?? 'evidence') as TabId);
  const [theme, setTheme] = useState('All');

  const specs = useMemo(
    () => ({ corr: correlationSpec(), market: marketSpec(), cost: costSpec(), margin: marginSpec(), engine: engineSpec(), quad: quadrantSpec(), players: playerSpec(PLAYERS) }),
    [],
  );
  const papers = useMemo(() => paperSpec(PAPERS, PAPER_THEMES, theme), [theme]);
  const themeCounts = Object.fromEntries(PAPER_THEMES.map((t) => [t, PAPERS.filter((p) => p.theme === t).length]));

  return (
    <div className="page-enter">
      <PageHeader
        crumbs={[{ label: 'Sim Atlas', href: '#/' }, { label: 'Insights' }]}
        title="Insights"
        lead="Charts built from the atlas data, each with a table view. Charts render with Vega-Lite, the same grammar marimo uses for its notebook charts."
      />
      <div className="tabs mb-4" role="tablist" aria-label="Insight groups">
        {TABS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className="tab"
            onClick={() => {
              setTab(id);
              history.replaceState(null, '', `#/insights/${id}`);
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'evidence' && (
        <div className="grid gap-4 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <ChartCard
              title="Sim-to-real rank correlation by study"
              subtitle="Correlation is a property of a simulator, a task and a policy family, not of a simulator alone. Click a row to open its source."
              spec={specs.corr}
              minHeight={360}
              table={{
                columns: [
                  { key: 'study', label: 'Study' },
                  { key: 'kind', label: 'Evaluator' },
                  { key: 'value', label: 'Correlation', num: true },
                  { key: 'note', label: 'Note' },
                ],
                rows: CORRELATIONS.map((c) => ({ study: <a className="link" href={c.url} target="_blank" rel="noopener noreferrer">{c.label}</a>, kind: c.kind, value: c.value.toFixed(2), note: c.note || '—' })),
              }}
              footer={
                <>
                  <EvidenceBadge type="Fact" confidence="Med" />
                  <span className="caption">Evaluator types: {KIND_ORDER.join(', ')}. Most figures are self-reported.</span>
                </>
              }
            />
          </div>
          <div className="flex flex-col gap-4">
            <Note title="Rankings transfer, absolute rates do not" grade={<EvidenceBadge type="Fact" confidence="High" sourceUrl="https://www.withplayground.ai/research/sim-to-real-gap" sourceLabel="Playground" />}>
              Mirrored simulators reach 0.91 rank correlation with their own real setup, about as close as repeating the real test (0.92).
            </Note>
            <Note title="New model families break old sims" grade={<EvidenceBadge type="Fact" confidence="High" sourceUrl="https://www.withplayground.ai/research/sim-to-real-gap" sourceLabel="Playground" />}>
              World-action models won 38 of 38 real-robot matchups against VLAs; simulation forecast only 78% of them.
            </Note>
            <Note title="Implication" grade={<EvidenceBadge type="Judgment" confidence="Med" />}>
              A product that keeps re-measuring sim-to-real validity on each customer's tasks has recurring value. A static benchmark does not.
            </Note>
          </div>
        </div>
      )}

      {tab === 'economics' && (
        <div className="grid gap-4 xl:grid-cols-2">
          <ChartCard
            title="Market size vs reachable slice"
            subtitle="Analysts disagree by 3× on robotics simulation software; the two reports' bottom-up estimates size different slices."
            spec={specs.market}
            minHeight={330}
            table={{
              columns: [
                { key: 'label', label: 'Estimate' },
                { key: 'display', label: 'Value', num: true },
                { key: 'type', label: 'Type' },
                { key: 'report', label: 'Report' },
              ],
              rows: MARKET_ROWS.map((r) => ({ label: r.label, display: r.display, type: r.isEst ? 'Bottom-up estimate' : 'Published analyst estimate', report: r.report })),
            }}
            footer={<EvidenceBadge type="Estimate" confidence="Low" />}
          />
          <ChartCard
            title="Cost per usable hour"
            subtitle="Cheap GPU rollouts do not remove calibration and data labour."
            spec={specs.cost}
            minHeight={330}
            table={{
              columns: [
                { key: 'label', label: 'Item' },
                { key: 'display', label: 'Cost', num: true },
                { key: 'type', label: 'Type' },
                { key: 'report', label: 'Report' },
              ],
              rows: COST_ROWS.map((r) => ({ label: r.label, display: r.display, type: r.isEst ? 'Modelled estimate' : 'Published price', report: r.report })),
            }}
            footer={<EvidenceBadge type="Estimate" confidence="Med" />}
          />
          <div className="xl:col-span-2">
            <ChartCard
              title="Pilot gross margin vs delivery hours"
              subtitle="($7,500 fee − $1,350 direct − $75 × hours) ÷ $7,500. Repeat orders must stay at or under 22 hours to hold 60% gross margin."
              spec={specs.margin}
              minHeight={250}
              table={{
                columns: [
                  { key: 'hours', label: 'Delivery hours', num: true },
                  { key: 'gm', label: 'Gross margin', num: true },
                ],
                rows: [{ hours: 0, gm: 0.82 }, ...MARGIN_POINTS, { hours: 82, gm: 0 }].map((p) => ({ hours: p.hours, gm: `${Math.round(p.gm * 100)}%` })),
              }}
              footer={
                <>
                  <EvidenceBadge type="Estimate" confidence="Low" sourceUrl="https://www.sec.gov/Archives/edgar/data/1810806/000181080626000011/unity-20251231.htm" sourceLabel="Unity 10-K" />
                  <span className="caption">Software comparables run 74–89% gross margin. Twin building is labour-heavy, so automate scene construction or the business looks like consulting.</span>
                </>
              }
            />
          </div>
        </div>
      )}

      {tab === 'landscape' && (
        <div className="grid gap-4 xl:grid-cols-2">
          <ChartCard
            title="Competitive positioning"
            subtitle="Positions are a judgment from both reports (ChatGPT matrix, Claude §2), not measured data."
            spec={specs.quad}
            minHeight={360}
            table={{
              columns: [
                { key: 'name', label: 'Player' },
                { key: 'x', label: 'Customer-specific (0–1)', num: true },
                { key: 'y', label: 'Physical evidence (0–1)', num: true },
              ],
              rows: [...QUAD_POINTS, { name: 'Proposed acceptance wedge', x: 0.82, y: 0.6 }].map((p) => ({ name: p.name, x: p.x.toFixed(2), y: p.y.toFixed(2) })),
            }}
            footer={<EvidenceBadge type="Judgment" confidence="Med" />}
          />
          <ChartCard
            title="Simulator capability scorecard (0–100)"
            subtitle="Analyst judgment (ChatGPT report). Independent benchmarks contradict some vendor speed claims."
            spec={specs.engine}
            minHeight={330}
            table={{
              columns: [{ key: 'name', label: 'Engine' }, ...ENGINE_DIMS.map(([k, , label]) => ({ key: k as string, label, num: true }))],
              rows: ENGINE_SCORECARD.map((e) => ({ ...e })),
            }}
            footer={<EvidenceBadge type="Judgment" confidence="Med" sourceUrl="https://arxiv.org/abs/2607.13059" sourceLabel="GPUSimBench (independent)" />}
          />
          <div className="xl:col-span-2 grid gap-3 md:grid-cols-3">
            {[
              ['Asset interchange trap', 'URDF, MJCF and USD convert imperfectly; ROS REP 2006 calls the conversion “inherently lossy”. Test joint axes, units, inertias and collision proxies after conversion.'],
              ['Real-to-sim ≠ physics ID', 'Gaussian splats capture appearance fast, but a walkthrough video alone cannot identify loaded-wheel friction under braking. Tabletop twins take under an hour; facility-scale build time is unpublished.'],
              ['Sim-to-real audit protocol', 'Fit geometry and latency on a calibration set, freeze assets, test an unseen route or payload, and report false passes by failure family.'],
            ].map(([t, d]) => (
              <Note key={t} title={t}>
                {d}
              </Note>
            ))}
          </div>
        </div>
      )}

      {tab === 'research' && (
        <div className="flex flex-col gap-4">
          <div className="card card-pad">
            <FilterPills label="Highlight a paper theme" options={PAPER_THEMES} value={theme} onChange={setTheme} counts={themeCounts} />
          </div>
          <div className="grid gap-4 xl:grid-cols-2">
            <ChartCard
              title={`Papers per year, by theme (${PAPERS.length})`}
              subtitle="Deduplicated across both reports by arXiv ID; every ID re-checked 9 Dec 2026."
              spec={papers}
              minHeight={300}
              actions={
                <a className="btn !h-7 !text-[12px]" href={`#/explore/papers${theme !== 'All' ? `?category=${encodeURIComponent(theme)}` : ''}`}>
                  Open list
                </a>
              }
              table={{
                columns: [{ key: 'theme', label: 'Theme' }, { key: 'n', label: 'Papers', num: true }, { key: 'recent', label: '2025–2026', num: true }],
                rows: PAPER_THEMES.map((t) => ({ theme: t, n: themeCounts[t], recent: PAPERS.filter((p) => p.theme === t && (p.year ?? 0) >= 2025).length })),
              }}
            />
            <ChartCard
              title={`Companies by category (${PLAYERS.length})`}
              subtitle="Capital flows to model owners; pure sim and eval infrastructure raises small rounds."
              spec={specs.players}
              minHeight={300}
              actions={
                <a className="btn !h-7 !text-[12px]" href="#/explore/companies">
                  Open list
                </a>
              }
              table={{
                columns: [{ key: 'category', label: 'Category' }, { key: 'n', label: 'Companies', num: true }],
                rows: [...new Set(PLAYERS.map((p) => p.category))].map((c) => ({ category: c, n: PLAYERS.filter((p) => p.category === c).length })).sort((a, b) => b.n - a.n),
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function Note({ title, children, grade }: { title: string; children: React.ReactNode; grade?: React.ReactNode }) {
  return (
    <section className="card card-pad">
      <h3 className="section-title mb-1">{title}</h3>
      <p className="text-[13px] text-muted leading-relaxed">{children}</p>
      {grade && <div className="mt-2.5">{grade}</div>}
    </section>
  );
}
