import { ArrowUpRight } from 'lucide-react';
import { OFFERS, PERSONAS } from '../data/atlas';
import { CoverageChip, EvidenceBadge, PageHeader } from '../components/ui';

const ICP = [
  { name: 'AMR / industrial integrator', wtp: '$5k–12k per pilot', cycle: '2–8 weeks, warm', score: 92 },
  { name: 'Humanoid / manipulation lab', wtp: '$15k–50k per campaign', cycle: '1–4 months', score: 74 },
  { name: 'AV autonomy program', wtp: '$100k–500k per year', cycle: '6–18 months', score: 45 },
  { name: 'Academic research lab', wtp: '$0–5k per campaign', cycle: 'Days–3 months', score: 30 },
];
const PLAN = [
  ['Days 1–5', 'Discovery: 10–15 calls', '2 artifacts and 1 named budget owner'],
  ['Days 6–10', 'Controller access', 'Reproduce 1 historical failure in a twin'],
  ['Days 11–20', '40 paired trials', '40 real + 40 matched sim runs'],
  ['Days 21–25', 'Sim-to-real audit', '≥80% agreement, 0 blind false passes'],
  ['Days 26–30', 'Go / hold gate', 'Paid PO and a ≤22-hour repeat path'],
];

export default function Gtm() {
  return (
    <div className="page-enter">
      <PageHeader
        crumbs={[{ label: 'Sim Atlas', href: '#/' }, { label: 'GTM playbook' }]}
        title="Seven product hypotheses, ranked, and who to sell them to"
        lead="Ranking from the ChatGPT report, with the matching idea from the Claude report beside each. Both put deployment-side acceptance evidence first."
        actions={
          <a className="btn pressable" href="library/docs/gtm/01-trekion-gtm-brief/">
            GTM brief in the library <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        }
      />

      <section className="card mb-4">
        <header className="card-head">
          <h2 className="section-title">Offer ranking</h2>
          <EvidenceBadge type="Judgment" confidence="Med" />
        </header>
        <div className="overflow-x-auto">
          <table className="data-table min-w-[880px]">
            <thead>
              <tr>
                <th className="num w-12">#</th>
                <th>Offer</th>
                <th>Buyer</th>
                <th>Effort</th>
                <th>Impact</th>
                <th>Principal risk</th>
                <th>Coverage</th>
              </tr>
            </thead>
            <tbody>
              {OFFERS.map((o) => (
                <tr key={o.rank}>
                  <td className="num mono font-semibold">{o.rank}</td>
                  <td className="max-w-sm">
                    <a className="font-semibold link" href={`#/asset/offers/rank-${o.rank}`}>
                      {o.title}
                    </a>
                    <span className="block text-[12.5px] text-muted mt-0.5">{o.claudeMatch}</span>
                  </td>
                  <td className="text-muted max-w-[200px]">{o.buyer}</td>
                  <td className="whitespace-nowrap">{o.effortWeeks}</td>
                  <td>
                    <span className={`tag ${o.impact === 'High' ? 'tag-primary' : ''}`}>{o.impact}</span>
                  </td>
                  <td className="text-muted max-w-xs">{o.risk}</td>
                  <td>
                    <CoverageChip coverage={o.coverage} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <h2 className="section-title mb-2.5">Persona playbooks</h2>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4 mb-4">
        {PERSONAS.map((p) => (
          <a key={p.slug} href={`library/docs/gtm/personas/${p.slug}/`} className="card card-pad lift pressable flex flex-col">
            <span className="tag tag-primary self-start mb-2">{p.role}</span>
            <span className="text-[14px] font-semibold mb-1">{p.title}</span>
            <span className="text-[13px] text-muted flex-1">“{p.message}”</span>
            <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[var(--primary)] mt-3">
              Open playbook <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card">
          <header className="card-head">
            <h2 className="section-title">Entry fit and willingness to pay</h2>
            <EvidenceBadge type="Estimate" confidence="Low" />
          </header>
          <ul className="card-pad space-y-3.5">
            {ICP.map((s) => (
              <li key={s.name}>
                <div className="flex justify-between gap-3 text-[13px]">
                  <span className="font-semibold">{s.name}</span>
                  <span className="mono">{s.wtp}</span>
                </div>
                <span className="bar-track my-1.5" role="img" aria-label={`Entry fit ${s.score} of 100`}>
                  <span className="bar-fill" style={{ width: `${s.score}%` }} />
                </span>
                <div className="flex justify-between text-[12px] text-muted">
                  <span>Sales cycle: {s.cycle}</span>
                  <span>Entry fit {s.score}/100</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section className="card">
          <header className="card-head">
            <h2 className="section-title">30-day validation (go / hold)</h2>
            <EvidenceBadge type="Judgment" confidence="Med" />
          </header>
          <ol className="card-pad relative">
            {PLAN.map(([d, t, g], i) => (
              <li key={d} className="relative pl-8 pb-4 last:pb-0">
                {i < PLAN.length - 1 && <span className="absolute left-[11px] top-6 bottom-0 w-px bg-[var(--border)]" aria-hidden="true" />}
                <span className="absolute left-0 top-0 w-[23px] h-[23px] rounded-full grid place-items-center text-[11px] font-semibold bg-[var(--primary-soft)] text-[var(--primary)] border border-[var(--primary-line)]">
                  {i + 1}
                </span>
                <span className="caption mono">{d}</span>
                <span className="block text-[13.5px] font-semibold">{t}</span>
                <span className="block text-[12.5px] text-muted">Gate: {g}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
