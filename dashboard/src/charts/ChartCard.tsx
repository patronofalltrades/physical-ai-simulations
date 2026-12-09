import { lazy, Suspense, useState, type ReactNode } from 'react';
import { BarChart3, Table2 } from 'lucide-react';
import type { VisualizationSpec } from 'vega-embed';

const VegaChart = lazy(() => import('./VegaChart'));

export interface TableTwin {
  columns: { key: string; label: string; num?: boolean }[];
  rows: Record<string, ReactNode>[];
}

/**
 * A chart output with a table twin, like marimo's output area: the chart is the
 * default view; the table carries every value for screen readers, print and
 * anyone who prefers numbers.
 */
export function ChartCard({
  title,
  subtitle,
  spec,
  table,
  footer,
  actions,
  minHeight = 220,
}: {
  title: string;
  subtitle?: ReactNode;
  spec: VisualizationSpec;
  table: TableTwin;
  footer?: ReactNode;
  actions?: ReactNode;
  minHeight?: number;
}) {
  const [view, setView] = useState<'chart' | 'table'>('chart');
  return (
    <section className="card flex flex-col" aria-label={title}>
      <header className="card-head !items-start">
        <div className="min-w-0">
          <h3 className="section-title">{title}</h3>
          {subtitle && <p className="caption mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {actions}
          <div className="segmented" role="group" aria-label={`${title}: view as`}>
            <button type="button" aria-pressed={view === 'chart'} onClick={() => setView('chart')} title="Chart">
              <BarChart3 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Chart</span>
            </button>
            <button type="button" aria-pressed={view === 'table'} onClick={() => setView('table')} title="Table">
              <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Table</span>
            </button>
          </div>
        </div>
      </header>
      <div className="p-3 sm:p-4 flex-1" style={{ minHeight }}>
        {view === 'chart' ? (
          <Suspense fallback={<div className="caption grid place-items-center" style={{ height: minHeight - 32 }}>Loading chart…</div>}>
            <VegaChart spec={spec} label={title} />
          </Suspense>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <caption className="sr-only">{title}</caption>
              <thead>
                <tr>
                  {table.columns.map((c) => (
                    <th key={c.key} scope="col" className={c.num ? 'num' : ''}>
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((r, i) => (
                  <tr key={i}>
                    {table.columns.map((c) => (
                      <td key={c.key} className={c.num ? 'num mono' : ''}>
                        {r[c.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {footer && <footer className="px-4 pb-3 flex flex-wrap items-center gap-2">{footer}</footer>}
    </section>
  );
}
