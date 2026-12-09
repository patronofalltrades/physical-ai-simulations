import { ArrowRight, CheckCircle2, CircleDashed, Network, ShieldCheck } from 'lucide-react';
import { ASSETS, COVERAGE_LABEL, TYPE_META, TYPE_ORDER, assetHref, countByType, coverageKey, type CoverageKey } from '../lib/catalog';
import { AssetIcon, CoverageChip, EvidenceBadge, PageHeader, Stat } from '../components/ui';
import { ChartCard } from '../charts/ChartCard';
import { correlationSpec } from '../charts/specs';
import { CORRELATIONS } from '../data/atlas';

export default function Home() {
  const cov: Record<CoverageKey, number> = { both: 0, claude: 0, chatgpt: 0 };
  ASSETS.forEach((a) => cov[coverageKey(a.coverage)]++);
  const total = ASSETS.length;
  const grades = { Fact: 0, Estimate: 0, Judgment: 0 } as Record<string, number>;
  ASSETS.forEach((a) => grades[a.evidence]++);
  const spotlight = ASSETS.filter((a) => a.type === 'paper' && a.coverage.claude && a.coverage.chatgpt).slice(0, 4);

  return (
    <div className="page-enter">
      <PageHeader
        crumbs={[{ label: 'Sim Atlas' }]}
        title="Is simulation a wedge for physical-AI deployment and evaluation?"
        lead={
          <>
            Two independent deep-research reports (Claude and ChatGPT) reach the same verdict: <strong className="text-[var(--foreground)]">sell evidence, not the simulator.</strong> Research as of
            8 Dec 2026.
          </>
        }
        actions={
          <>
            <a className="btn pressable" href="#/lineage">
              <Network className="w-4 h-4" aria-hidden="true" /> Stack lineage
            </a>
            <a className="btn btn-primary pressable" href="#/explore">
              Explore {total} assets <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-12">
        <div className="xl:col-span-8 flex flex-col gap-4">
          <section className="card card-hero card-pad">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--primary)]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" /> The wedge verdict
              </p>
              <CoverageChip
                coverage={{ claude: true, chatgpt: true, note: 'ChatGPT ranks a site-acceptance test service first; Claude ranks change re-validation and acceptance evidence first. Same wedge, different wording.' }}
              />
            </div>
            <h2 className="text-[17px] font-semibold tracking-tight mb-1.5">Start with paid site-acceptance and incident-regression evidence for AMR and mobile-robot deployers</h2>
            <p className="text-[13.5px] text-muted leading-relaxed mb-3">
              Treat a horizontal evaluation platform as an expansion option. Start with one accessible fleet, ask for the last failed acceptance test, and prove that paired virtual and real
              evidence changes a release decision. The moat is a permissioned library of field failures linked to tests, outcomes and sign-offs.
            </p>
            <ul className="text-[13px] space-y-1.5 mb-3">
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                <span>
                  <strong>Both agree:</strong> the solver layer is commoditising; value moves to calibrated site twins and regression workflows.
                </span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                <span>
                  <strong>Both agree:</strong> rankings transfer from matched sims; absolute success rates and new model families do not.
                </span>
              </li>
              <li className="flex gap-2">
                <CircleDashed className="w-4 h-4 mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                <span>
                  <strong>Where they differ:</strong> ChatGPT sizes a $1–70M first-project AMR slice; Claude sizes $89–868M of sim compute and tooling. Different scopes, both low confidence.
                </span>
              </li>
            </ul>
            <EvidenceBadge type="Judgment" confidence="Med" />
          </section>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Benchmarks go stale" value="0.92 → 0.40" caption="SIMPLER sim-to-real correlation, 2024 policies vs 2026 VLAs.">
              <EvidenceBadge type="Fact" confidence="High" sourceUrl="https://arxiv.org/html/2606.10366v1" sourceLabel="arXiv 2606.10366" />
            </Stat>
            <Stat label="Lab ≠ customer site" value="46% / 87%" caption="Dyna-1 / Dyna-2 pass rates at unseen customer sites, vs ~100% in-house.">
              <EvidenceBadge type="Fact" confidence="High" sourceUrl="https://www.dyna.co/dyna-2" sourceLabel="Dyna-2" />
            </Stat>
            <Stat label="Site twins help" value="65% → 92%" caption="Real AMR navigation success with a site twin + Cosmos.">
              <EvidenceBadge type="Fact" confidence="High" sourceUrl="https://arxiv.org/abs/2610.28432" sourceLabel="arXiv 2610.28432" />
            </Stat>
            <Stat label="Sim picks the winner" value="73%" caption="Same winner as another team's real robot (260 matchups).">
              <EvidenceBadge type="Fact" confidence="High" sourceUrl="https://www.withplayground.ai/research/sim-to-real-gap" sourceLabel="Playground" />
            </Stat>
          </div>

          <ChartCard
            title="Does sim predict reality?"
            subtitle="Rank correlation between simulated and real results, by study. Click a row to open its source."
            spec={correlationSpec()}
            table={{
              columns: [
                { key: 'study', label: 'Study' },
                { key: 'kind', label: 'Evaluator' },
                { key: 'value', label: 'Correlation', num: true },
                { key: 'note', label: 'Note' },
              ],
              rows: CORRELATIONS.map((c) => ({
                study: (
                  <a className="link" href={c.url} target="_blank" rel="noopener noreferrer">
                    {c.label}
                  </a>
                ),
                kind: c.kind,
                value: c.value.toFixed(2),
                note: c.note || '—',
              })),
            }}
            footer={
              <>
                <EvidenceBadge type="Fact" confidence="Med" />
                <span className="caption">Most figures are reported by the evaluator's own authors. More charts in <a className="link" href="#/insights">Insights</a>.</span>
              </>
            }
          />
        </div>

        <aside className="xl:col-span-4 flex flex-col gap-4">
          <section className="card">
            <header className="card-head">
              <h2 className="section-title">Data assets</h2>
              <a className="caption link" href="#/explore">
                View all
              </a>
            </header>
            <ul className="p-2">
              {TYPE_ORDER.map((t) => (
                <li key={t}>
                  <a href={`#/explore/${TYPE_META[t].slug}`} className="facet">
                    <AssetIcon type={t} />
                    <span className="text-[var(--foreground)] font-medium">{TYPE_META[t].plural}</span>
                    <span className="count">{countByType(t)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="card card-pad">
            <h2 className="section-title mb-1">Report coverage</h2>
            <p className="caption mb-3">Which loaded report contains each of the {total} assets. Gemini and Grok reports are not loaded yet, so nothing is assumed for them.</p>
            <div className="flex h-2.5 rounded-full overflow-hidden gap-[2px] mb-3" role="img" aria-label={`Both reports ${cov.both}, Claude only ${cov.claude}, ChatGPT only ${cov.chatgpt}`}>
              {(['both', 'claude', 'chatgpt'] as CoverageKey[]).map((k, i) => (
                <span key={k} style={{ width: `${(cov[k] / total) * 100}%`, background: `var(--series-${i + 1})` }} />
              ))}
            </div>
            <ul className="space-y-1.5 text-[13px]">
              {(['both', 'claude', 'chatgpt'] as CoverageKey[]).map((k, i) => (
                <li key={k} className="flex items-center gap-2">
                  <span className="legend-swatch" style={{ background: `var(--series-${i + 1})` }} />
                  <a className="hover:text-[var(--primary)]" href={`#/explore?coverage=${k}`}>
                    {COVERAGE_LABEL[k]}
                  </a>
                  <span className="ml-auto mono text-muted">{cov[k]}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="card card-pad">
            <h2 className="section-title mb-2">How to read the grades</h2>
            <ul className="space-y-2 text-[13px]">
              <li className="flex items-center gap-2">
                <span className="badge badge-fact">Fact</span> sourced <span className="ml-auto mono text-muted">{grades.Fact}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="badge badge-estimate">Estimate</span> analyst figure or calculation <span className="ml-auto mono text-muted">{grades.Estimate}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="badge badge-judgment">Judgment</span> analysis <span className="ml-auto mono text-muted">{grades.Judgment}</span>
              </li>
            </ul>
          </section>

          <section className="card">
            <header className="card-head">
              <h2 className="section-title">In both reports</h2>
              <a className="caption link" href="#/explore/papers?coverage=both">
                All papers
              </a>
            </header>
            <ul>
              {spotlight.map((a) => (
                <li key={a.id}>
                  <a href={assetHref(a)} className="asset-row !py-2.5">
                    <span className="text-[13px] font-medium line-clamp-2">{a.name}</span>
                    <span className="caption">
                      {a.category} · {a.year}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
