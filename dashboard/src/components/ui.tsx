import { useId, useState, type ReactNode } from 'react';
import { BookMarked, Building2, ChevronRight, FileText, Hash, Layers, Lightbulb, Rocket, Swords, UserRound, ExternalLink } from 'lucide-react';
import { ALL_REPORTS, LOADED_REPORTS, type ConfidenceLevel, type Coverage, type EvidenceType } from '../data/types';
import type { AssetType } from '../lib/catalog';

/* Evidence badge: solid = Fact, dashed = Estimate, dotted = Judgment; bars = confidence */
const TYPE_CLASS: Record<EvidenceType, string> = { Fact: 'badge-fact', Estimate: 'badge-estimate', Judgment: 'badge-judgment' };
const CONF_N: Record<ConfidenceLevel, number> = { High: 3, Med: 2, Low: 1 };

export function Confidence({ level }: { level: ConfidenceLevel }) {
  const n = CONF_N[level];
  return (
    <span className="badge" title={`${level} confidence`}>
      <span className="conf" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <i key={i} className={i <= n ? 'on' : ''} />
        ))}
      </span>
      {level}
      <span className="sr-only"> confidence</span>
    </span>
  );
}

export function EvidenceBadge({ type, confidence, sourceUrl, sourceLabel }: { type: EvidenceType; confidence?: ConfidenceLevel; sourceUrl?: string; sourceLabel?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className={`badge ${TYPE_CLASS[type]}`}>{type}</span>
      {confidence && <Confidence level={confidence} />}
      {sourceUrl && (
        <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="badge badge-link pressable">
          <span className="truncate max-w-[180px]">{sourceLabel || 'Source'}</span>
          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}

/* Report coverage: which loaded research reports contain this claim */
export function CoverageChip({ coverage }: { coverage: Coverage }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const both = coverage.claude && coverage.chatgpt;
  const label = both ? 'Both reports' : coverage.claude ? 'Claude only' : 'ChatGPT only';
  return (
    <span className="relative inline-block">
      <button
        type="button"
        className={`coverage-chip pressable ${both ? 'coverage-both' : ''}`}
        aria-describedby={open ? id : undefined}
        aria-label={`Report coverage: ${label}. ${coverage.note ?? ''}`}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        <span className="flex items-center gap-1" aria-hidden="true">
          {ALL_REPORTS.map((r) => {
            const isLoaded = LOADED_REPORTS.includes(r.id);
            const has = isLoaded && coverage[r.id as 'claude' | 'chatgpt'];
            return <span key={r.id} className={`dot ${!isLoaded ? 'dot-pending' : has ? 'dot-on' : 'dot-off'}`} />;
          })}
        </span>
        <span>{label}</span>
      </button>
      {open && (
        <span role="tooltip" id={id} className="tooltip">
          <span className="block font-semibold mb-1">Report coverage</span>
          {ALL_REPORTS.map((r) => {
            const isLoaded = LOADED_REPORTS.includes(r.id);
            const has = isLoaded && coverage[r.id as 'claude' | 'chatgpt'];
            return (
              <span key={r.id} className="flex justify-between gap-3">
                <span>{r.label}</span>
                <span style={{ color: isLoaded ? (has ? '#9db5ec' : '#8a8a8a') : '#6b6b6b' }}>{!isLoaded ? 'not loaded yet' : has ? 'includes it' : 'does not mention'}</span>
              </span>
            );
          })}
          {coverage.note && <span className="block mt-1.5 pt-1.5 border-t border-[#282828] text-[#e8d29a]">{coverage.note}</span>}
        </span>
      )}
    </span>
  );
}

export const TYPE_ICON: Record<AssetType, typeof FileText> = {
  paper: FileText,
  player: Building2,
  leader: UserRound,
  number: Hash,
  approach: Lightbulb,
  offer: Rocket,
  claim: Swords,
  layer: Layers,
};

export function AssetIcon({ type, large }: { type: AssetType; large?: boolean }) {
  const Icon = TYPE_ICON[type] ?? BookMarked;
  return (
    <span className={`asset-icon ${large ? 'asset-icon-lg' : ''}`} aria-hidden="true">
      <Icon className={large ? 'w-5 h-5' : 'w-4 h-4'} />
    </span>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      {items.map((it, i) => (
        <span key={i} className="inline-flex items-center gap-1">
          {i > 0 && <ChevronRight className="w-3 h-3 text-[var(--faint)]" aria-hidden="true" />}
          {it.href ? <a href={it.href}>{it.label}</a> : <span aria-current="page" className="text-[var(--foreground)]">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function PageHeader({ crumbs, title, lead, actions, icon }: { crumbs: { label: string; href?: string }[]; title: ReactNode; lead?: ReactNode; actions?: ReactNode; icon?: ReactNode }) {
  return (
    <header className="mb-5">
      <Breadcrumbs items={crumbs} />
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          {icon}
          <div className="min-w-0">
            <h1 className="page-title">{title}</h1>
            {lead && <p className="page-lead">{lead}</p>}
          </div>
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div>}
      </div>
    </header>
  );
}

export function FilterPills({ options, value, onChange, label, counts }: { options: string[]; value: string; onChange: (v: string) => void; label: string; counts?: Record<string, number> }) {
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label={label}>
      {['All', ...options].map((o) => (
        <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)} className="pill pressable">
          {o}
          {counts && o !== 'All' && <span className="text-[var(--faint)] font-normal">{counts[o] ?? 0}</span>}
        </button>
      ))}
    </div>
  );
}

export function Stat({ label, value, caption, children }: { label: string; value: string; caption: string; children?: ReactNode }) {
  return (
    <div className="card stat">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
      <p className="stat-caption">{caption}</p>
      {children && <div className="mt-auto pt-1">{children}</div>}
    </div>
  );
}
