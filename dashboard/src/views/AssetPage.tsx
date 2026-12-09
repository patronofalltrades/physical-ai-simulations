import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { ASSETS, TYPE_META, assetHref, findAsset, type Asset } from '../lib/catalog';
import type { Route } from '../lib/router';
import { AssetIcon, CoverageChip, EvidenceBadge, PageHeader } from '../components/ui';

type Tab = 'overview' | 'evidence' | 'related';

export default function AssetPage({ route }: { route: Route }) {
  const asset = findAsset(route.path[1], route.path[2]);
  const [tab, setTab] = useState<Tab>('overview');
  const [copied, setCopied] = useState(false);

  if (!asset) {
    return (
      <div className="page-enter">
        <PageHeader crumbs={[{ label: 'Sim Atlas', href: '#/' }, { label: 'Explore', href: '#/explore' }, { label: 'Not found' }]} title="Asset not found" lead="It may have been renamed. Try searching from Explore." />
        <a className="btn btn-primary" href="#/explore">
          Go to Explore
        </a>
      </div>
    );
  }
  const meta = TYPE_META[asset.type];
  const sameCat = ASSETS.filter((a) => a.type === asset.type && a.category === asset.category && a.id !== asset.id);
  const related = (sameCat.length ? sameCat : ASSETS.filter((a) => a.type === asset.type && a.id !== asset.id)).slice(0, 8);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard may be blocked */
    }
  };

  return (
    <div className="page-enter" key={`${asset.type}/${asset.id}`}>
      <PageHeader
        crumbs={[{ label: 'Sim Atlas', href: '#/' }, { label: 'Explore', href: '#/explore' }, { label: meta.plural, href: `#/explore/${meta.slug}` }, { label: asset.category, href: `#/explore/${meta.slug}?category=${encodeURIComponent(asset.category)}` }]}
        icon={<AssetIcon type={asset.type} large />}
        title={asset.name}
        lead={asset.subtitle}
        actions={
          <>
            <button type="button" className="btn pressable" onClick={copy}>
              {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />} {copied ? 'Copied' : 'Copy link'}
            </button>
            {asset.sourceUrl && (
              <a className="btn btn-primary pressable" href={asset.sourceUrl} target="_blank" rel="noopener noreferrer">
                Open source <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </>
        }
      />

      <div className="card card-pad mb-4">
        <div className="meta-row">
          <span>
            <span className="k">Type</span> {meta.label}
          </span>
          <span>
            <span className="k">{meta.categoryLabel}</span> {asset.category}
          </span>
          {asset.year && (
            <span>
              <span className="k">Year</span> {asset.year}
            </span>
          )}
          <span>
            <span className="k">Grade</span> <EvidenceBadge type={asset.evidence} confidence={asset.confidence} />
          </span>
          <span>
            <span className="k">Coverage</span> <CoverageChip coverage={asset.coverage} />
          </span>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px] items-start">
        <section className="card min-w-0">
          <div className="tabs px-2" role="tablist" aria-label="Asset sections">
            {(
              [
                ['overview', 'Overview'],
                ['evidence', 'Evidence & sources'],
                ['related', `Related (${related.length})`],
              ] as [Tab, string][]
            ).map(([id, label]) => (
              <button key={id} type="button" role="tab" id={`tab-${id}`} aria-controls={`panel-${id}`} aria-selected={tab === id} className="tab" onClick={() => setTab(id)}>
                {label}
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="card-pad">
            {tab === 'overview' && <Overview asset={asset} />}
            {tab === 'evidence' && <Evidence asset={asset} />}
            {tab === 'related' && (
              <ul className="-mx-4 -my-4">
                {related.map((a) => (
                  <li key={a.id}>
                    <a href={assetHref(a)} className="asset-row">
                      <span className="block text-[13.5px] font-semibold text-[var(--primary)]">{a.name}</span>
                      <span className="block text-[12.5px] text-muted line-clamp-1">{a.description}</span>
                    </a>
                  </li>
                ))}
                {related.length === 0 && <li className="p-6 text-muted">No other {meta.plural.toLowerCase()} in this {meta.categoryLabel.toLowerCase()}.</li>}
              </ul>
            )}
          </div>
        </section>

        <aside className="flex flex-col gap-4">
          <section className="card card-pad">
            <h2 className="section-title mb-1.5">Description</h2>
            <p className="text-[13px] text-muted leading-relaxed">{asset.description || 'No description.'}</p>
          </section>
          <section className="card card-pad">
            <h2 className="section-title mb-2">Tags</h2>
            <div className="flex flex-wrap gap-1.5">
              {asset.tags.map((t) => (
                <a key={t} className="tag hover:text-[var(--primary)]" href={`#/explore?q=${encodeURIComponent(t)}`}>
                  {t}
                </a>
              ))}
            </div>
          </section>
          <section className="card card-pad">
            <h2 className="section-title mb-2">Report coverage</h2>
            <CoverageChip coverage={asset.coverage} />
            <p className="caption mt-2">Gemini and Grok reports are not loaded yet; their dots stay dashed and nothing is assumed for them.</p>
          </section>
        </aside>
      </div>
    </div>
  );
}

function Overview({ asset }: { asset: Asset }) {
  return (
    <dl className="divide-y divide-[var(--border)]">
      {asset.fields.map((f) => (
        <div key={f.label} className="grid sm:grid-cols-[200px_minmax(0,1fr)] gap-1 sm:gap-4 py-3 first:pt-0 last:pb-0">
          <dt className="label !mb-0 sm:pt-0.5">{f.label}</dt>
          <dd
            className={`text-[13.5px] leading-relaxed ${f.tone === 'primary' ? 'text-[var(--primary)] font-medium' : f.tone === 'good' ? 'text-[var(--success)]' : f.tone === 'bad' ? 'text-[var(--destructive)]' : ''}`}
          >
            {f.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Evidence({ asset }: { asset: Asset }) {
  const rows: [string, React.ReactNode][] = [
    ['Evidence grade', <EvidenceBadge key="g" type={asset.evidence} confidence={asset.confidence} />],
    ['Source', asset.sourceUrl ? (
      <a key="s" className="link break-all" href={asset.sourceUrl} target="_blank" rel="noopener noreferrer">
        {asset.sourceLabel || asset.sourceUrl}
      </a>
    ) : (
      'No direct link; see the research library.'
    )],
    ['Report coverage', <CoverageChip key="c" coverage={asset.coverage} />],
    ['Data cutoff', '8 Dec 2026 (links and arXiv IDs re-checked 9 Dec 2026)'],
  ];
  return (
    <>
      <table className="data-table">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k}>
              <th scope="row" className="!bg-transparent w-[180px] align-top">
                {k}
              </th>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="caption mt-3">
        Fact = sourced figure. Estimate = analyst figure or our calculation. Judgment = analysis. Full methods are in the <a className="link" href="library/">research library</a>.
      </p>
    </>
  );
}
