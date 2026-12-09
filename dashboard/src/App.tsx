import { useEffect, useMemo, useRef, useState } from 'react';
import { BarChart3, BookOpen, Compass, FolderGit2, Home as HomeIcon, Info, Layers, Moon, Network, Rocket, Search, Sun } from 'lucide-react';
import { REPORT_LINKS } from './data/atlas';
import { useRoute } from './lib/router';
import { ASSETS, TYPE_META, assetHref } from './lib/catalog';
import { AssetIcon } from './components/ui';
import Home from './views/Home';
import Explore from './views/Explore';
import AssetPage from './views/AssetPage';
import Lineage from './views/Lineage';
import Insights from './views/Insights';
import Gtm from './views/Gtm';
import Sources from './views/Sources';

const NAV = [
  { group: 'Discover', items: [
    { id: '', label: 'Home', icon: HomeIcon },
    { id: 'explore', label: 'Explore', icon: Compass, count: ASSETS.length },
    { id: 'lineage', label: 'Lineage', icon: Network },
    { id: 'insights', label: 'Insights', icon: BarChart3 },
  ] },
  { group: 'Act', items: [
    { id: 'gtm', label: 'GTM playbook', icon: Rocket },
    { id: 'sources', label: 'Sources & method', icon: Info },
  ] },
];

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('atlas-theme', dark ? 'dark' : 'light');
    } catch {
      /* storage can be unavailable */
    }
  }, [dark]);
  return [dark, setDark] as const;
}

export default function App() {
  const route = useRoute();
  const [dark, setDark] = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const section = route.path[0] ?? '';
  const current = section === 'asset' ? 'explore' : section;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement)) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const titles: Record<string, string> = { '': 'Home', explore: 'Explore', asset: 'Asset', lineage: 'Lineage', insights: 'Insights', gtm: 'GTM playbook', sources: 'Sources & method' };
  useEffect(() => {
    document.title = `${titles[section] ?? 'Sim Atlas'} · Sim Atlas`;
  });

  let view;
  switch (section) {
    case 'explore':
      view = <Explore route={route} />;
      break;
    case 'asset':
      view = <AssetPage route={route} />;
      break;
    case 'lineage':
      view = <Lineage />;
      break;
    case 'insights':
      view = <Insights key={route.path[1] ?? 'evidence'} initial={route.path[1]} />;
      break;
    case 'gtm':
      view = <Gtm />;
      break;
    case 'sources':
      view = <Sources />;
      break;
    default:
      view = <Home />;
  }

  return (
    <>
      <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        Skip to content
      </a>
      <header className="topbar">
        <a href="#/" className="brand" aria-label="Sim Atlas home">
          <span className="brand-mark" aria-hidden="true">
            <Layers className="w-4 h-4" />
          </span>
          <span className="hidden sm:block leading-tight">
            <span className="block text-[14px] font-semibold">Sim Atlas</span>
            <span className="block text-[11px] text-muted">Robotics simulation research</span>
          </span>
        </a>
        <button type="button" className="global-search" onClick={() => setPaletteOpen(true)} aria-label="Search the atlas" aria-haspopup="dialog">
          <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="flex-1 truncate">Search papers, companies, leaders, numbers…</span>
          <span className="kbd hidden sm:inline">⌘K</span>
        </button>
        <div className="flex items-center gap-0.5">
          <a className="icon-btn" href={REPORT_LINKS.library} title="Research library" aria-label="Research library">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
          </a>
          <a className="icon-btn hidden sm:inline-grid" href={REPORT_LINKS.repo} target="_blank" rel="noopener noreferrer" title="GitHub repository" aria-label="GitHub repository (opens in a new tab)">
            <FolderGit2 className="w-4 h-4" aria-hidden="true" />
          </a>
          <button type="button" className="icon-btn" onClick={() => setDark((d) => !d)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} title={dark ? 'Light mode' : 'Dark mode'}>
            {dark ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
          </button>
        </div>
      </header>

      <nav className="mobile-nav" aria-label="Sections">
        {NAV.flatMap((g) => g.items).map((n) => {
          const Icon = n.icon;
          return (
            <a key={n.id} href={`#/${n.id}`} className="nav-item" aria-current={current === n.id ? 'page' : undefined}>
              <Icon className="w-4 h-4" aria-hidden="true" />
              {n.label}
            </a>
          );
        })}
      </nav>

      <div className="shell">
        <aside className="sidebar" aria-label="Atlas navigation">
          <nav>
            {NAV.map((g) => (
              <div key={g.group}>
                <p className="nav-group">{g.group}</p>
                {g.items.map((n) => {
                  const Icon = n.icon;
                  return (
                    <a key={n.id} href={`#/${n.id}`} className="nav-item" aria-current={current === n.id ? 'page' : undefined}>
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {n.label}
                      {'count' in n && n.count ? <span className="count">{n.count}</span> : null}
                    </a>
                  );
                })}
              </div>
            ))}
          </nav>
          <div className="sidebar-foot">
            <a href={REPORT_LINKS.library} className="nav-item">
              <BookOpen className="w-4 h-4" aria-hidden="true" /> Research library
            </a>
            <p className="caption px-2.5 pt-2">Data cutoff 8 Dec 2026 · Curated by Hanif</p>
          </div>
        </aside>

        <main id="main" tabIndex={-1} className="content outline-none">
          <div className="content-inner">{view}</div>
        </main>
      </div>

      {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} />}
    </>
  );
}

function CommandPalette({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const opener = useRef<Element | null>(document.activeElement);

  const pages = [
    { label: 'Home', href: '#/' },
    { label: 'Explore all assets', href: '#/explore' },
    { label: 'Lineage: where the sim layer lives', href: '#/lineage' },
    { label: 'Insights: charts', href: '#/insights' },
    { label: 'GTM playbook', href: '#/gtm' },
    { label: 'Sources & method', href: '#/sources' },
  ];
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return ASSETS.filter((a) => a.type === 'number' || a.type === 'layer').slice(0, 8);
    return ASSETS.filter((a) => t.split(/\s+/).every((w) => a.search.includes(w))).slice(0, 40);
  }, [q]);
  const pageHits = pages.filter((p) => !q || p.label.toLowerCase().includes(q.toLowerCase()));
  const items = [...pageHits.map((p) => ({ kind: 'page' as const, ...p })), ...results.map((a) => ({ kind: 'asset' as const, asset: a, href: assetHref(a), label: a.name }))];

  useEffect(() => {
    inputRef.current?.focus();
    const prev = opener.current;
    return () => (prev as HTMLElement | null)?.focus?.();
  }, []);
  useEffect(() => setIdx(0), [q]);
  useEffect(() => {
    listRef.current?.querySelector(`[data-idx="${idx}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [idx]);

  const go = (h: string) => {
    window.location.hash = h.slice(1);
    onClose();
  };

  return (
    <div className="overlay" onMouseDown={onClose}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Search the atlas"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onClose();
          else if (e.key === 'ArrowDown') {
            e.preventDefault();
            setIdx((i) => Math.min(i + 1, items.length - 1));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setIdx((i) => Math.max(i - 1, 0));
          } else if (e.key === 'Enter' && items[idx]) {
            e.preventDefault();
            go(items[idx].href);
          } else if (e.key === 'Tab') {
            e.preventDefault();
          }
        }}
      >
        <label className="flex items-center gap-2 px-3.5 h-12 border-b border-[var(--border)]">
          <Search className="w-4 h-4 text-muted" aria-hidden="true" />
          <span className="sr-only">Search</span>
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the atlas…"
            className="flex-1 bg-transparent outline-none text-[15px]"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={items[idx] ? `pal-${idx}` : undefined}
          />
          <span className="kbd">esc</span>
        </label>
        <ul ref={listRef} id="palette-list" role="listbox" className="overflow-y-auto p-1.5">
          {items.map((it, i) => (
            <li key={it.href + i}>
              {i === 0 && pageHits.length > 0 && <p className="nav-group !pt-1.5">Pages</p>}
              {i === pageHits.length && results.length > 0 && <p className="nav-group !pt-2">{q ? `Assets (${results.length}${results.length === 40 ? '+' : ''})` : 'Suggested'}</p>}
              <button type="button" id={`pal-${i}`} data-idx={i} role="option" aria-selected={i === idx} className="palette-item" onMouseMove={() => setIdx(i)} onClick={() => go(it.href)}>
                {it.kind === 'asset' ? <AssetIcon type={it.asset.type} /> : <span className="asset-icon" aria-hidden="true"><Compass className="w-4 h-4" /></span>}
                <span className="min-w-0 flex-1">
                  <span className="block text-[13.5px] font-medium truncate">{it.label}</span>
                  {it.kind === 'asset' && (
                    <span className="block text-[12px] text-muted truncate">
                      {TYPE_META[it.asset.type].label} · {it.asset.category}
                    </span>
                  )}
                </span>
              </button>
            </li>
          ))}
          {items.length === 0 && <li className="p-6 text-center text-muted">No matches for “{q}”.</li>}
        </ul>
      </div>
    </div>
  );
}
