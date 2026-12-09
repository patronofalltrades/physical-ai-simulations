import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import { ALL_REPORTS, LOADED_REPORTS, type ConfidenceLevel, type Coverage, type EvidenceType } from '../data/types';

/* ------------------------------------------------------------------------ */
/* Evidence badge: solid = Fact, dashed = Estimate, dotted = Judgment         */
/* ------------------------------------------------------------------------ */

const TYPE_CLASS: Record<EvidenceType, string> = {
  Fact: 'badge-fact',
  Estimate: 'badge-estimate',
  Judgment: 'badge-judgment',
};
const CONF_CLASS: Record<ConfidenceLevel, string> = {
  High: 'badge-conf-high',
  Med: 'badge-conf-med',
  Low: 'badge-conf-low',
};

export function EvidenceBadge({
  type,
  confidence,
  sourceUrl,
  sourceLabel,
}: {
  type: EvidenceType;
  confidence?: ConfidenceLevel;
  sourceUrl?: string;
  sourceLabel?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
      <span className={`badge ${TYPE_CLASS[type]}`}>{type}</span>
      {confidence && <span className={`badge ${CONF_CLASS[confidence]}`}>{confidence} confidence</span>}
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

/* ------------------------------------------------------------------------ */
/* Report coverage chip: which loaded research reports contain this claim     */
/* ------------------------------------------------------------------------ */

export function CoverageChip({ coverage }: { coverage: Coverage }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const loaded = LOADED_REPORTS.length;
  const count = LOADED_REPORTS.filter((r) => coverage[r as 'claude' | 'chatgpt']).length;
  const both = count === loaded;
  const label = both ? 'Both reports' : coverage.claude ? 'Claude only' : 'ChatGPT only';

  return (
    <span className="relative inline-block">
      <button
        type="button"
        className={`coverage-chip pressable ${both ? 'coverage-both' : 'coverage-one'}`}
        aria-describedby={open ? id : undefined}
        aria-label={`Report coverage: ${label}. ${coverage.note ?? ''}`}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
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
                <span className={isLoaded ? (has ? 'text-emerald-300' : 'text-slate-400') : 'text-slate-500'}>
                  {!isLoaded ? 'not loaded yet' : has ? 'includes it' : 'does not mention'}
                </span>
              </span>
            );
          })}
          {coverage.note && <span className="block mt-1.5 pt-1.5 border-t border-slate-700 text-amber-200">{coverage.note}</span>}
        </span>
      )}
    </span>
  );
}

/* ------------------------------------------------------------------------ */
/* Section shell with a single, once-only entrance (emil: one per container) */
/* ------------------------------------------------------------------------ */

export function Section({
  id,
  eyebrow,
  title,
  lead,
  icon,
  actions,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  icon?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} data-seen={seen} className="reveal scroll-mt-20" aria-labelledby={`${id}-title`}>
      <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-4">
        <div className="max-w-3xl">
          <p className="eyebrow">
            {icon}
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="section-title">
            {title}
          </h2>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {actions}
      </header>
      {children}
    </section>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`card ${className}`}>{children}</div>;
}

export function FilterPills({
  options,
  value,
  onChange,
  label,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label={label}>
      {['All', ...options].map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={`pill pressable ${value === o ? 'pill-active' : ''}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function Stat({
  value,
  caption,
  children,
  estimate,
}: {
  value: string;
  caption: string;
  children?: ReactNode;
  estimate?: boolean;
}) {
  return (
    <div className={`stat ${estimate ? 'stat-estimate' : ''}`}>
      <div className="stat-value">{value}</div>
      <p className="stat-caption">{caption}</p>
      {children}
    </div>
  );
}
