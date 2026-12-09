import { ArrowUpRight, BookOpen, FolderGit2, NotebookPen } from 'lucide-react';
import { REPORT_LINKS } from '../data/atlas';
import { ALL_REPORTS, LOADED_REPORTS } from '../data/types';
import { ASSETS } from '../lib/catalog';
import { PageHeader } from '../components/ui';

export default function Sources() {
  const linked = ASSETS.filter((a) => a.sourceUrl).length;
  return (
    <div className="page-enter">
      <PageHeader crumbs={[{ label: 'Sim Atlas', href: '#/' }, { label: 'Sources & method' }]} title="Sources & method" lead="Where the atlas comes from, how it was checked, and what is not loaded yet." />

      <section className="card mb-4">
        <header className="card-head">
          <h2 className="section-title">Research reports</h2>
        </header>
        <table className="data-table">
          <thead>
            <tr>
              <th>Report</th>
              <th>Status</th>
              <th>Where it lives</th>
            </tr>
          </thead>
          <tbody>
            {ALL_REPORTS.map((r) => {
              const loaded = LOADED_REPORTS.includes(r.id);
              return (
                <tr key={r.id}>
                  <td className="font-semibold">{r.label}</td>
                  <td>
                    <span className={`tag ${loaded ? 'tag-primary' : ''}`}>{loaded ? 'Loaded and checked' : 'Not loaded yet'}</span>
                  </td>
                  <td className="text-muted">
                    {r.id === 'claude' ? (
                      <a className="link" href={REPORT_LINKS.claude}>
                        Full report and eight research notes in the library
                      </a>
                    ) : r.id === 'chatgpt' ? (
                      'Curated into this atlas from the Research Atlas base file'
                    ) : (
                      'Nothing is assumed for this report; its coverage dots stay dashed.'
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <div className="grid gap-4 md:grid-cols-3 mb-4">
        <section className="card card-pad">
          <h2 className="section-title mb-1">Link and arXiv checks</h2>
          <p className="text-[13px] text-muted leading-relaxed">
            Every arXiv ID in the register and the key company and study links were opened and matched on 9 Dec 2026. {linked} of {ASSETS.length} assets carry a direct source link. Figures marked
            “self-reported” come from the evaluator's own authors.
          </p>
        </section>
        <section className="card card-pad">
          <h2 className="section-title mb-1">Evidence discipline</h2>
          <p className="text-[13px] text-muted leading-relaxed">
            Every asset carries a Fact / Estimate / Judgment grade and a confidence level. Data is read from the repo's <code className="mono text-[12px]">data/</code> folder at build time, so the atlas
            and the library never drift apart.
          </p>
        </section>
        <section className="card card-pad">
          <h2 className="section-title mb-1">Design</h2>
          <p className="text-[13px] text-muted leading-relaxed">
            Indigo Harbor theme tokens (21st.dev), a data-catalog layout modelled on OpenMetadata, and Vega-Lite charts following marimo's chart conventions. Chart colours pass a colour-blind safety check in
            both themes.
          </p>
        </section>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <a className="card card-pad lift pressable flex items-center gap-3" href={REPORT_LINKS.library}>
          <BookOpen className="w-5 h-5 text-[var(--primary)]" aria-hidden="true" />
          <span className="flex-1">
            <span className="block font-semibold">Research library</span>
            <span className="caption">Report, GTM docs, personas, data tables, 702 sources</span>
          </span>
          <ArrowUpRight className="w-4 h-4 text-muted" aria-hidden="true" />
        </a>
        <a className="card card-pad lift pressable flex items-center gap-3" href={`${REPORT_LINKS.repo}/tree/main/notebooks`} target="_blank" rel="noopener noreferrer">
          <NotebookPen className="w-5 h-5 text-[var(--primary)]" aria-hidden="true" />
          <span className="flex-1">
            <span className="block font-semibold">marimo notebook</span>
            <span className="caption">Explore the same data interactively in Python</span>
          </span>
          <ArrowUpRight className="w-4 h-4 text-muted" aria-hidden="true" />
        </a>
        <a className="card card-pad lift pressable flex items-center gap-3" href={REPORT_LINKS.repo} target="_blank" rel="noopener noreferrer">
          <FolderGit2 className="w-5 h-5 text-[var(--primary)]" aria-hidden="true" />
          <span className="flex-1">
            <span className="block font-semibold">GitHub repository</span>
            <span className="caption">Data, scripts and build pipeline</span>
          </span>
          <ArrowUpRight className="w-4 h-4 text-muted" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
