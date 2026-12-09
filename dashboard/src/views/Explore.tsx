import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, LayoutGrid, Search, X } from 'lucide-react';
import { ASSETS, COVERAGE_LABEL, TYPE_META, TYPE_ORDER, assetHref, coverageKey, typeFromSlug, type Asset, type AssetType, type CoverageKey } from '../lib/catalog';
import { navigate, type Route } from '../lib/router';
import { AssetIcon, CoverageChip, EvidenceBadge, PageHeader } from '../components/ui';

type Sort = 'relevance' | 'name' | 'year';

export default function Explore({ route }: { route: Route }) {
  const type = typeFromSlug(route.path[1]);
  const q = route.query.get('q') ?? '';
  const category = route.query.get('category') ?? 'All';
  const coverage = (route.query.get('coverage') ?? 'All') as CoverageKey | 'All';
  const grade = route.query.get('grade') ?? 'All';
  const [sort, setSort] = useState<Sort>('relevance');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 1536px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1536px)');
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const set = (patch: Record<string, string | undefined>, nextType: AssetType | undefined = type) => {
    const query = { q, category, coverage, grade, ...patch };
    navigate(nextType ? ['explore', TYPE_META[nextType].slug] : ['explore'], query, true);
  };

  const term = q.trim().toLowerCase();
  const base = useMemo(() => ASSETS.filter((a) => (!term || term.split(/\s+/).every((w) => a.search.includes(w))) && (coverage === 'All' || coverageKey(a.coverage) === coverage) && (grade === 'All' || a.evidence === grade)), [term, coverage, grade]);
  const typeCounts = useMemo(() => {
    const c: Partial<Record<AssetType, number>> = {};
    base.forEach((a) => (c[a.type] = (c[a.type] ?? 0) + 1));
    return c;
  }, [base]);
  const inType = base.filter((a) => !type || a.type === type);
  const categories = type ? [...new Set(ASSETS.filter((a) => a.type === type).map((a) => a.category))].sort() : [];
  const catCounts: Record<string, number> = {};
  inType.forEach((a) => (catCounts[a.category] = (catCounts[a.category] ?? 0) + 1));
  const results = inType
    .filter((a) => category === 'All' || a.category === category)
    .sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : sort === 'year' ? (b.year ?? 0) - (a.year ?? 0) : 0));
  const selected = results.find((a) => a.id === selectedId && (!type || a.type === type)) ?? results[0];
  const activeFilters = [category !== 'All' && ['category', category], coverage !== 'All' && ['coverage', COVERAGE_LABEL[coverage as CoverageKey]], grade !== 'All' && ['grade', grade], q && ['q', `“${q}”`]].filter(Boolean) as [string, string][];

  return (
    <div className="page-enter">
      <PageHeader
        crumbs={[{ label: 'Sim Atlas', href: '#/' }, { label: 'Explore', href: type ? '#/explore' : undefined }, ...(type ? [{ label: TYPE_META[type].plural }] : [])]}
        title={type ? TYPE_META[type].plural : 'Explore'}
        lead="Every paper, company, leader, number, approach and offer in the atlas, with its evidence grade, source and report coverage."
      />

      <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)] 2xl:grid-cols-[220px_minmax(0,1fr)_380px] items-start">
        {/* Facets */}
        <aside className="card p-2 facets lg:sticky lg:top-[calc(var(--topbar-h)+1rem)]" aria-label="Asset types">
          <p className="nav-group !pt-1">Data assets</p>
          <button type="button" className="facet" aria-pressed={!type} onClick={() => set({ category: undefined }, undefined)}>
            <span className="asset-icon" aria-hidden="true">
              <LayoutGrid className="w-4 h-4" />
            </span>
            All assets <span className="count">{base.length}</span>
          </button>
          {TYPE_ORDER.map((t) => (
            <button key={t} type="button" className="facet" aria-pressed={type === t} onClick={() => set({ category: undefined }, t)}>
              <AssetIcon type={t} />
              {TYPE_META[t].plural}
              <span className="count">{typeCounts[t] ?? 0}</span>
            </button>
          ))}
        </aside>

        {/* Results */}
        <section className="card min-w-0" aria-label="Results">
          <div className="p-3 border-b border-[var(--border)] flex flex-col gap-2.5">
            <label className="input">
              <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="sr-only">Search assets</span>
              <input type="search" value={q} onChange={(e) => set({ q: e.target.value })} placeholder={`Search ${type ? TYPE_META[type].plural.toLowerCase() : 'all assets'}…`} />
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {type && categories.length > 1 && (
                <select className="select" aria-label={TYPE_META[type].categoryLabel} value={category} onChange={(e) => set({ category: e.target.value })}>
                  <option value="All">{TYPE_META[type].categoryLabel}: all</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c} ({catCounts[c] ?? 0})
                    </option>
                  ))}
                </select>
              )}
              <select className="select" aria-label="Report coverage" value={coverage} onChange={(e) => set({ coverage: e.target.value })}>
                <option value="All">Coverage: all</option>
                {(['both', 'claude', 'chatgpt'] as CoverageKey[]).map((k) => (
                  <option key={k} value={k}>
                    {COVERAGE_LABEL[k]}
                  </option>
                ))}
              </select>
              <select className="select" aria-label="Evidence grade" value={grade} onChange={(e) => set({ grade: e.target.value })}>
                <option value="All">Grade: all</option>
                {['Fact', 'Estimate', 'Judgment'].map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
              <select className="select ml-auto" aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                <option value="relevance">Sort: default</option>
                <option value="name">Sort: name</option>
                {(!type || type === 'paper') && <option value="year">Sort: newest</option>}
              </select>
            </div>
            {activeFilters.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {activeFilters.map(([k, v]) => (
                  <button key={k} type="button" className="tag tag-primary pressable" onClick={() => set({ [k]: undefined })} aria-label={`Remove filter ${v}`}>
                    {v} <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                ))}
                <button type="button" className="caption link ml-1" onClick={() => navigate(type ? ['explore', TYPE_META[type].slug] : ['explore'], {}, true)}>
                  Clear all
                </button>
              </div>
            )}
          </div>
          <p className="px-4 py-2 caption border-b border-[var(--border)]" aria-live="polite">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </p>
          <ul role="listbox" aria-label="Assets">
            {results.map((a) => (
              <li key={`${a.type}/${a.id}`}>
                <ResultRow
                  asset={a}
                  selected={wide && selected?.id === a.id && selected?.type === a.type}
                  onSelect={() => {
                    if (wide) setSelectedId(a.id);
                    else window.location.hash = assetHref(a).slice(1);
                  }}
                />
              </li>
            ))}
          </ul>
          {results.length === 0 && <p className="p-8 text-center text-muted">No assets match these filters.</p>}
        </section>

        {/* Summary panel (OpenMetadata-style preview) */}
        {selected && (
          <aside className="hidden 2xl:block card sticky top-[calc(var(--topbar-h)+1rem)]" aria-label="Asset summary">
            <Summary asset={selected} />
          </aside>
        )}
      </div>
    </div>
  );
}

function ResultRow({ asset: a, selected, onSelect }: { asset: Asset; selected: boolean; onSelect: () => void }) {
  return (
    <div
      role="option"
      aria-selected={selected}
      tabIndex={0}
      className="asset-row"
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <div className="flex items-start gap-3">
        <AssetIcon type={a.type} />
        <div className="min-w-0 flex-1">
          <p className="caption truncate">
            {TYPE_META[a.type].label} <span className="text-[var(--faint)]">/</span> {a.category}
            {a.year ? ` · ${a.year}` : ''}
          </p>
          <a href={assetHref(a)} className="block text-[14px] font-semibold text-[var(--primary)] hover:underline underline-offset-2" onClick={(e) => e.stopPropagation()}>
            {a.name}
          </a>
          {a.subtitle && <p className="text-[12.5px] text-muted truncate">{a.subtitle}</p>}
          <p className="text-[13px] mt-1 line-clamp-2">{a.description}</p>
          <div className="flex flex-wrap items-center gap-1.5 mt-2" onClick={(e) => e.stopPropagation()}>
            <EvidenceBadge type={a.evidence} confidence={a.confidence} />
            <CoverageChip coverage={a.coverage} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Summary({ asset: a }: { asset: Asset }) {
  return (
    <div key={`${a.type}/${a.id}`} className="page-enter">
      <div className="card-head !items-start">
        <div className="flex items-start gap-2.5 min-w-0">
          <AssetIcon type={a.type} />
          <div className="min-w-0">
            <p className="caption">{TYPE_META[a.type].label}</p>
            <h2 className="text-[14.5px] font-semibold leading-snug">{a.name}</h2>
          </div>
        </div>
      </div>
      <div className="card-pad space-y-3 max-h-[calc(100vh-var(--topbar-h)-10rem)] overflow-y-auto">
        <div className="flex flex-wrap gap-1.5">
          <EvidenceBadge type={a.evidence} confidence={a.confidence} />
          <CoverageChip coverage={a.coverage} />
        </div>
        <dl className="space-y-2.5 text-[13px]">
          {a.fields.map((f) => (
            <div key={f.label}>
              <dt className="label">{f.label}</dt>
              <dd className={f.tone === 'primary' ? 'text-[var(--primary)] font-medium' : ''}>{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-1.5">
          {a.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          <a href={assetHref(a)} className="btn btn-primary pressable">
            Open details <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
          {a.sourceUrl && (
            <a href={a.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn pressable">
              Source <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
