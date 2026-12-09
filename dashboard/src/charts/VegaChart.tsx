/**
 * Vega-Lite renderer, following marimo's chart stack (marimo-team/marimo @ fa0eeff,
 * Apache-2.0): vega-lite 6.4.2 compiled through vega-embed, an HTML tooltip handler
 * from vega-tooltip, theme-aware config, and a ResizeObserver that re-measures
 * width:"container" charts (ported from frontend/src/plugins/impl/vega/
 * use-vega-container-remeasure.ts).
 */
import { useEffect, useRef, useState } from 'react';
import embed, { type Result, type VisualizationSpec } from 'vega-embed';
import { Handler } from 'vega-tooltip';
import type { Config } from 'vega-lite';

const tooltip = new Handler({ theme: 'atlas' as never, offsetX: 12, offsetY: 12 });

function token(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** Builds a Vega-Lite config from the live CSS tokens, so charts follow light/dark. */
export function themeConfig(): Config {
  const ink = token('--foreground');
  const muted = token('--muted-foreground');
  const grid = token('--chart-grid');
  const axis = token('--chart-axis');
  const surface = token('--card');
  const series = [1, 2, 3, 4, 5, 6].map((i) => token(`--series-${i}`));
  const seq = [1, 2, 3, 4, 5, 6].map((i) => token(`--seq-${i}`));
  const font = 'Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif';
  return {
    background: 'transparent',
    font,
    padding: { top: 4, right: 8, bottom: 4, left: 4 },
    view: { stroke: null },
    axis: {
      domainColor: axis,
      gridColor: grid,
      gridWidth: 1,
      tickColor: axis,
      tickSize: 4,
      labelColor: muted,
      titleColor: muted,
      labelFontSize: 11,
      titleFontSize: 11,
      titleFontWeight: 500,
      labelPadding: 4,
      titlePadding: 8,
    },
    axisY: { domain: false, ticks: false },
    axisBand: { grid: false, domain: false, ticks: false, labelFontSize: 11.5, labelColor: ink },
    legend: {
      orient: 'top',
      direction: 'horizontal',
      labelColor: muted,
      titleColor: muted,
      labelFontSize: 11.5,
      title: null,
      symbolType: 'square',
      symbolSize: 90,
      columnPadding: 14,
      offset: 6,
    },
    range: { category: series, ramp: seq, heatmap: seq },
    bar: { cornerRadiusEnd: 4, stroke: surface, strokeWidth: 1 },
    line: { strokeWidth: 2, strokeCap: 'round', strokeJoin: 'round' },
    point: { size: 80, filled: true, stroke: surface, strokeWidth: 2, opacity: 1 },
    circle: { size: 80, stroke: surface, strokeWidth: 2, opacity: 1 },
    rule: { color: axis },
    text: { color: ink, fontSize: 11, font },
    title: { color: ink, fontSize: 13, fontWeight: 600, anchor: 'start' },
  } as Config;
}

function useContainerRemeasure(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    let last = el.clientWidth;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width ?? 0;
      if (w <= 0) {
        last = 0;
        return;
      }
      if (Math.round(w) === Math.round(last)) return;
      last = w;
      requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
}

/** Re-render when the theme class on <html> flips. */
function useThemeKey() {
  const [key, setKey] = useState(() => document.documentElement.className);
  useEffect(() => {
    const mo = new MutationObserver(() => setKey(document.documentElement.className));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, []);
  return key;
}

/** SVG presentation attributes do not resolve CSS variables, so swap var(--x) for live values. */
function resolveVars<T>(node: T): T {
  if (typeof node === 'string') {
    return node.replace(/var\((--[\w-]+)\)/g, (_, name: string) => token(name) || '#888') as T;
  }
  if (Array.isArray(node)) return node.map(resolveVars) as T;
  if (node && typeof node === 'object') {
    return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, resolveVars(v)])) as T;
  }
  return node;
}

/** On narrow containers, shorten long axis labels and wrap legends. */
function compact<T>(node: T): T {
  if (Array.isArray(node)) return node.map(compact) as T;
  if (node && typeof node === 'object') {
    return Object.fromEntries(
      Object.entries(node).map(([k, v]) => [k, k === 'labelLimit' && typeof v === 'number' && v > 120 ? 118 : compact(v)]),
    ) as T;
  }
  return node;
}

function useNarrow(ref: React.RefObject<HTMLElement | null>, bp = 520) {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((e) => {
      const w = e[0]?.contentRect.width ?? 0;
      if (w > 0) setNarrow(w < bp);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, bp]);
  return narrow;
}

export default function VegaChart({ spec, label }: { spec: VisualizationSpec; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const themeKey = useThemeKey();
  const [error, setError] = useState<string | null>(null);
  const narrow = useNarrow(ref);
  useContainerRemeasure(ref);

  useEffect(() => {
    if (!ref.current) return;
    let result: Result | undefined;
    let cancelled = false;
    const own = (spec as { config?: Record<string, object> }).config ?? {};
    const theme = themeConfig() as Record<string, object>;
    const merged: Record<string, object> = { ...theme };
    for (const [k, v] of Object.entries(own)) merged[k] = typeof v === 'object' && !Array.isArray(v) ? { ...(theme[k] ?? {}), ...v } : v;
    if (narrow) merged.legend = { ...(merged.legend ?? {}), columns: 2, labelLimit: 130 };
    const full = resolveVars(narrow ? compact({ ...spec, config: merged }) : { ...spec, config: merged }) as VisualizationSpec;
    embed(ref.current, full, { actions: false, mode: 'vega-lite', renderer: 'svg', tooltip: tooltip.call, hover: true })
      .then((r) => {
        if (cancelled) r.finalize();
        else result = r;
        // vega sets an aria-label from `description`; keep the visible label as fallback
        r.view.container()?.querySelector('svg')?.setAttribute('aria-label', label);
      })
      .catch((e: Error) => setError(e.message));
    return () => {
      cancelled = true;
      result?.finalize();
    };
  }, [spec, themeKey, label, narrow]);

  if (error) return <p className="caption text-[var(--destructive)]">Chart failed to render: {error}</p>;
  return <div ref={ref} className="chart-host" role="figure" aria-label={label} />;
}
