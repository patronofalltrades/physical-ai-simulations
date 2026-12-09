import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpDown, BookOpen, Building2, Compass, Cpu, DollarSign, ExternalLink, FileText, GitBranch, FolderGit2, Info, Layers, LineChart,
  Moon, Rocket, Search, ShieldCheck, Sun, Target, Users,
} from 'lucide-react';
import {
  APPROACHES, COMPETITIVE_CLAIMS, OFFERS, PERSONAS, REPORT_LINKS, STACK_LAYERS,
} from './data/atlas';
import { KEY_NUMBERS, LEADERS, PAPERS, PAPER_THEMES, PLAYERS, PLAYER_CATEGORIES } from './data/merged';
import { Card, CoverageChip, EvidenceBadge, FilterPills, Section, Stat } from './components/ui';
import { CorrelationPlot, CostChart, EngineScorecard, MarginBridge, MarketChart, PaperTimeline, Quadrant, StackDiagram } from './components/charts';

const NAV = [
  { id: 'overview', label: 'Overview', icon: Target },
  { id: 'stack', label: 'Stack', icon: Layers },
  { id: 'evidence', label: 'Sim-to-real evidence', icon: LineChart },
  { id: 'economics', label: 'Market & economics', icon: DollarSign },
  { id: 'landscape', label: 'Landscape', icon: Compass },
  { id: 'technology', label: 'Technology', icon: Cpu },
  { id: 'approaches', label: 'Approaches', icon: GitBranch },
  { id: 'papers', label: `Papers (${PAPERS.length})`, icon: FileText },
  { id: 'leaders', label: `Leaders (${LEADERS.length})`, icon: Users },
  { id: 'players', label: `Players (${PLAYERS.length})`, icon: Building2 },
  { id: 'gtm', label: 'GTM playbook', icon: Rocket },
  { id: 'sources', label: 'Sources & method', icon: Info },
];

function useTheme() {
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('atlas-theme');
      if (saved) return saved === 'dark';
    } catch {
      /* storage can be unavailable */
    }
    return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  });
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('atlas-theme', dark ? 'dark' : 'light');
    } catch {
      /* ignore */
    }
  }, [dark]);
  return [dark, setDark] as const;
}

function useActiveSection() {
  const [active, setActive] = useState('overview');
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-15% 0px -70% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    // Keep the active item visible in the horizontal mobile nav (no animation: it changes often).
    document.querySelector(`.nav a[href="#${active}"]`)?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'auto' });
  }, [active]);
  return active;
}

export default function App() {
  const [dark, setDark] = useTheme();
  const active = useActiveSection();
  const [layerId, setLayerId] = useState('simulation');
  const layer = STACK_LAYERS.find((l) => l.id === layerId) ?? STACK_LAYERS[2];

  const [paperTheme, setPaperTheme] = useState('All');
  const [paperQuery, setPaperQuery] = useState('');
  const [paperSort, setPaperSort] = useState<{ key: 'year' | 'title' | 'theme'; dir: 1 | -1 }>({ key: 'year', dir: -1 });
  const papers = useMemo(() => {
    const q = paperQuery.trim().toLowerCase();
    return PAPERS.filter((p) => (paperTheme === 'All' || p.theme === paperTheme) && (!q || `${p.title} ${p.authors} ${p.arxivId} ${p.implication}`.toLowerCase().includes(q))).sort((a, b) => {
      if (paperSort.key === 'year') return ((a.year ?? 0) - (b.year ?? 0)) * paperSort.dir;
      return a[paperSort.key].localeCompare(b[paperSort.key]) * paperSort.dir;
    });
  }, [paperTheme, paperQuery, paperSort]);
  const sortBy = (key: 'year' | 'title' | 'theme') => setPaperSort((s) => ({ key, dir: s.key === key ? ((s.dir * -1) as 1 | -1) : -1 }));

  const [leaderFilter, setLeaderFilter] = useState('All');
  const leaders = LEADERS.filter((l) =>
    leaderFilter === 'All' ? true : leaderFilter === 'Contrarians' ? l.contrarian : leaderFilter === 'In both reports' ? l.coverage.claude && l.coverage.chatgpt : true,
  );

  const [playerCat, setPlayerCat] = useState('All');
  const [playerQuery, setPlayerQuery] = useState('');
  const players = PLAYERS.filter((p) => (playerCat === 'All' || p.category === playerCat) && (!playerQuery || `${p.name} ${p.signal} ${p.funding}`.toLowerCase().includes(playerQuery.toLowerCase())));

  const numberThemes = [...new Set(KEY_NUMBERS.map((k) => k.theme))];
  const [numTheme, setNumTheme] = useState('All');
  const numbers = KEY_NUMBERS.filter((k) => numTheme === 'All' || k.theme === numTheme);

  return (
    <div className="min-h-screen">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {/* ---------------- Sidebar (desktop) / top bar (mobile) ---------------- */}
      <aside className="sidebar" aria-label="Atlas navigation">
        <div className="flex items-center gap-2.5 px-3 py-4">
          <span className="logo" aria-hidden="true">
            <Layers className="w-4.5 h-4.5" />
          </span>
          <div className="leading-tight">
            <p className="font-bold text-[15px]">Sim Atlas</p>
            <p className="text-xs text-muted">Robotics simulation research</p>
          </div>
        </div>
        <nav className="nav">
          {NAV.map((n) => {
            const Icon = n.icon;
            return (
              <a key={n.id} href={`#${n.id}`} className={`nav-link ${active === n.id ? 'nav-link-active' : ''}`} aria-current={active === n.id ? 'true' : undefined}>
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{n.label}</span>
              </a>
            );
          })}
        </nav>
        <div className="sidebar-footer">
          <a href={REPORT_LINKS.library} className="nav-link">
            <BookOpen className="w-4 h-4" aria-hidden="true" /> Research library
          </a>
          <a href={REPORT_LINKS.repo} className="nav-link" target="_blank" rel="noopener noreferrer">
            <FolderGit2 className="w-4 h-4" aria-hidden="true" /> GitHub repo
          </a>
          <button type="button" onClick={() => setDark((d) => !d)} className="nav-link pressable w-full" aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>
            {dark ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
            {dark ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </aside>

      <main id="main" className="main">
        {/* ============================ OVERVIEW ============================ */}
        <Section
          id="overview"
          eyebrow="Research atlas · as of 8 Dec 2026"
          icon={<Target className="w-4 h-4" aria-hidden="true" />}
          title="Is simulation a wedge for physical-AI deployment and evaluation?"
          lead={
            <>
              Two independent deep-research reports (Claude and ChatGPT) reach the same verdict: <strong>sell evidence, not the simulator.</strong> The engine is free;
              what buyers lack is proof that a robot will work on <em>their</em> floor, and re-proof every time something changes.
            </>
          }
        >
          <div className="grid gap-4 lg:grid-cols-12">
            <Card className="lg:col-span-7 card-hero">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <p className="eyebrow !mb-0">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" /> The wedge verdict
                </p>
                <CoverageChip coverage={{ claude: true, chatgpt: true, note: 'ChatGPT ranks a site-acceptance test service first; Claude ranks change re-validation and acceptance evidence first. Same wedge, different wording.' }} />
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-2">Start with paid site-acceptance and incident-regression evidence for AMR and mobile-robot deployers</h3>
              <p className="text-[15px] text-muted leading-relaxed mb-4">
                Treat a horizontal evaluation platform as an expansion option. Start with one accessible fleet, ask for the last failed acceptance test, and prove that
                paired virtual and real evidence changes a release decision. Independence alone is weak: the moat is a permissioned library of field failures linked to
                tests, outcomes and sign-offs.
              </p>
              <ul className="consensus-list">
                <li><strong>Both reports agree:</strong> the solver layer is commoditising; value moves to calibrated site twins and regression workflows.</li>
                <li><strong>Both reports agree:</strong> rankings transfer from matched sims; absolute success rates and new model families do not.</li>
                <li><strong>Where they differ:</strong> ChatGPT sizes a $1–70M first-project AMR slice; Claude sizes $89–868M of sim compute and tooling. Different scopes, both low confidence.</li>
              </ul>
              <EvidenceBadge type="Judgment" confidence="Med" />
            </Card>
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Stat value="0.92 → 0.40" caption="SIMPLER sim-to-real correlation, 2024 policies vs 2026 VLAs. Generic benchmarks go stale.">
                <EvidenceBadge type="Fact" confidence="High" sourceUrl="https://arxiv.org/html/2606.10366v1" sourceLabel="arXiv 2606.10366" />
              </Stat>
              <Stat value="46% / 87%" caption="Dyna-1 / Dyna-2 pass rates at unseen customer sites, vs ~100% in-house.">
                <EvidenceBadge type="Fact" confidence="High" sourceUrl="https://www.dyna.co/dyna-2" sourceLabel="Dyna-2" />
              </Stat>
              <Stat value="65% → 92%" caption="Real AMR navigation success with a site twin + Cosmos; still 8.3pp behind the production stack.">
                <EvidenceBadge type="Fact" confidence="High" sourceUrl="https://arxiv.org/abs/2610.28432" sourceLabel="arXiv 2610.28432" />
              </Stat>
              <Stat value="73%" caption="Simulators pick the same winner as another team's real robot (260 matchups, 90% CI 59–86%).">
                <EvidenceBadge type="Fact" confidence="High" sourceUrl="https://www.withplayground.ai/research/sim-to-real-gap" sourceLabel="Playground" />
              </Stat>
            </div>
          </div>

          <Card className="mt-4">
            <h3 className="text-sm font-bold mb-2">How to read this atlas</h3>
            <div className="grid gap-4 md:grid-cols-2 text-sm text-muted">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge badge-fact">Fact</span> sourced
                <span className="badge badge-estimate">Estimate</span> analyst figure or calculation
                <span className="badge badge-judgment">Judgment</span> analysis
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <CoverageChip coverage={{ claude: true, chatgpt: true }} />
                <span>
                  Dots show which research report contains the claim: Claude, ChatGPT, then Gemini and Grok (dashed: not loaded yet). Nothing is assumed for unloaded
                  reports.
                </span>
              </div>
            </div>
          </Card>
        </Section>

        {/* ============================== STACK ============================== */}
        <Section
          id="stack"
          eyebrow="1 · Where the layer lives"
          icon={<Layers className="w-4 h-4" aria-hidden="true" />}
          title="Simulation sits in the control loop; value accrues at the release gate"
          lead="Select a layer to see who owns the boundary, what crosses it and where value accrues. Bars show relative value-accrual potential (judgment)."
        >
          <div className="grid gap-4 lg:grid-cols-12">
            <Card className="lg:col-span-7">
              <StackDiagram selectedId={layerId} onSelect={setLayerId} />
            </Card>
            <Card className="lg:col-span-5 card-accent-left" key={layer.id}>
              <div className="detail-swap">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <h3 className="font-bold">{layer.name}</h3>
                  <CoverageChip coverage={layer.coverage} />
                </div>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="label">Typical owner</dt>
                    <dd>{layer.owner}</dd>
                  </div>
                  <div>
                    <dt className="label">What crosses the boundary</dt>
                    <dd>{layer.crossesBoundary}</dd>
                  </div>
                  <div>
                    <dt className="label">Where value accrues</dt>
                    <dd>{layer.valueAccrual}</dd>
                  </div>
                </dl>
                <div className="mt-4">
                  <EvidenceBadge type={layer.evidence} confidence={layer.confidence} sourceUrl={layer.sourceUrl} sourceLabel={layer.sourceLabel} />
                </div>
              </div>
            </Card>
          </div>
        </Section>

        {/* ============================ EVIDENCE ============================ */}
        <Section
          id="evidence"
          eyebrow="2 · Does sim predict reality?"
          icon={<LineChart className="w-4 h-4" aria-hidden="true" />}
          title="Sim ranks policies well in matched setups, and the proof expires"
          lead="Correlation is a property of a simulator, a task and a policy family, not of a simulator alone. Rankings transfer; absolute success rates usually do not."
        >
          <div className="grid gap-4 lg:grid-cols-12">
            <Card className="lg:col-span-8">
              <CorrelationPlot />
            </Card>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Stat value="0.91" caption="Mirrored simulators vs their own real setup (rank correlation), about as close as repeating the real test (0.92).">
                <EvidenceBadge type="Fact" confidence="High" sourceUrl="https://www.withplayground.ai/research/sim-to-real-gap" sourceLabel="Playground" />
              </Stat>
              <Stat value="38 / 38" caption="Real-robot matchups won by world-action models over VLAs; simulation forecast only 78%. New model families break old sims.">
                <EvidenceBadge type="Fact" confidence="High" sourceUrl="https://www.withplayground.ai/research/sim-to-real-gap" sourceLabel="Playground" />
              </Stat>
              <Card>
                <p className="text-sm leading-relaxed">
                  <strong>Implication:</strong> a product that keeps re-measuring sim-to-real validity on each customer's tasks has recurring value. A static benchmark
                  does not.
                </p>
                <div className="mt-2">
                  <EvidenceBadge type="Judgment" confidence="Med" />
                </div>
              </Card>
            </div>
          </div>
        </Section>

        {/* ============================ ECONOMICS ============================ */}
        <Section
          id="economics"
          eyebrow="3 · Market & unit economics"
          icon={<DollarSign className="w-4 h-4" aria-hidden="true" />}
          title="Hundreds of millions, not billions, and compute is cheap while labour sets the floor"
          lead="Analysts disagree by 3× on robotics simulation software (and 92× on “physical AI”). The two reports' bottom-up estimates differ because they size different slices."
        >
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <h3 className="chart-title">Market size vs reachable slice</h3>
              <p className="caption mb-2">Solid: published analyst estimates. Dashed: bottom-up estimates. Log scale.</p>
              <MarketChart />
              <EvidenceBadge type="Estimate" confidence="Low" />
            </Card>
            <Card>
              <h3 className="chart-title">Cost per usable hour</h3>
              <p className="caption mb-2">Cheap GPU rollouts do not remove calibration labour. Log scale.</p>
              <CostChart />
              <EvidenceBadge type="Estimate" confidence="Med" />
            </Card>
            <Card className="lg:col-span-2">
              <div className="grid gap-4 lg:grid-cols-5 items-center">
                <div className="lg:col-span-3">
                  <h3 className="chart-title">Pilot gross margin vs delivery hours ($7,500 fee)</h3>
                  <p className="caption mb-2">($7,500 − $1,350 direct − $75 × hours) / $7,500. Repeat orders must stay ≤22 hours to hold 60% gross margin.</p>
                  <MarginBridge />
                </div>
                <div className="lg:col-span-2 space-y-3 text-sm">
                  <p>
                    <strong>Why it matters:</strong> software comparables run 74–89% gross margin (Unity, PTC, Ansys). Twin building is labour-heavy, so automate scene
                    construction or the business looks like consulting.
                  </p>
                  <EvidenceBadge type="Estimate" confidence="Low" sourceUrl="https://www.sec.gov/Archives/edgar/data/1810806/000181080626000011/unity-20251231.htm" sourceLabel="Unity 10-K" />
                </div>
              </div>
            </Card>
          </div>

          <Card className="mt-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-3">
              <h3 className="chart-title !mb-0">Key numbers ({numbers.length})</h3>
              <FilterPills label="Filter key numbers by theme" options={numberThemes} value={numTheme} onChange={setNumTheme} />
            </div>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Metric</th>
                    <th scope="col">Value</th>
                    <th scope="col">Label</th>
                    <th scope="col">Use in GTM</th>
                  </tr>
                </thead>
                <tbody>
                  {numbers.map((k) => (
                    <tr key={k.metric}>
                      <td className="font-medium">
                        {k.sourceUrl ? (
                          <a href={k.sourceUrl} target="_blank" rel="noopener noreferrer" className="link">
                            {k.metric}
                          </a>
                        ) : (
                          k.metric
                        )}
                        <span className="block text-xs text-muted">{k.asOf}</span>
                      </td>
                      <td className="mono text-[13px]">{k.value}</td>
                      <td>
                        <EvidenceBadge type={k.label === 'Fact' ? 'Fact' : 'Estimate'} confidence={k.confidence === 'H' ? 'High' : k.confidence === 'M' ? 'Med' : 'Low'} />
                      </td>
                      <td className="text-muted">{k.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </Section>

        {/* ============================ LANDSCAPE ============================ */}
        <Section
          id="landscape"
          eyebrow="4 · Competitive landscape"
          icon={<Compass className="w-4 h-4" aria-hidden="true" />}
          title="The engine layer is crowded and free; customer-specific physical evidence is open"
        >
          <div className="grid gap-4 lg:grid-cols-12 items-start">
            <Card className="lg:col-span-7">
              <Quadrant />
            </Card>
            <div className="lg:col-span-5 space-y-3">
              {COMPETITIVE_CLAIMS.map((c) => (
                <Card key={c.id} className={c.evidence === 'Fact' ? 'card-accent-left' : 'card-judgment'}>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3 className="text-sm font-bold">{c.title}</h3>
                    <CoverageChip coverage={c.coverage} />
                  </div>
                  <p className="text-sm text-muted leading-relaxed mb-3">{c.text}</p>
                  <EvidenceBadge type={c.evidence} confidence={c.confidence} sourceUrl={c.sourceUrl} sourceLabel={c.sourceLabel} />
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* ============================ TECHNOLOGY ============================ */}
        <Section
          id="technology"
          eyebrow="5 · Technology"
          icon={<Cpu className="w-4 h-4" aria-hidden="true" />}
          title="Solver ≠ simulator ≠ framework ≠ benchmark: pick by the decision bottleneck"
        >
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="chart-title !mb-0">Simulator capability scorecard (0–100)</h3>
              <EvidenceBadge type="Judgment" confidence="Med" sourceUrl="https://arxiv.org/abs/2607.13059" sourceLabel="GPUSimBench (independent)" />
            </div>
            <EngineScorecard />
            <p className="caption mt-2">
              Scores are analyst judgment (ChatGPT report). Independent benchmarks contradict vendor speed claims: Genesis was ~21× slower than Isaac Lab on a contact-heavy
              test, and MuJoCo Warp's claimed 252–475× speed-up over MJX measured ~2–31× on a consumer GPU.
            </p>
          </Card>
          <div className="grid gap-3 md:grid-cols-3 mt-4">
            {[
              ['Asset interchange trap', 'URDF, MJCF and USD convert imperfectly; ROS REP 2006 calls the conversion “inherently lossy”. Always test joint axes, units, inertias and collision proxies after conversion.'],
              ['Real-to-sim ≠ physics ID', 'Gaussian splats capture appearance fast, but a walkthrough video alone cannot identify loaded-wheel friction under braking. Tabletop twins take under an hour; facility-scale build time is unpublished.'],
              ['Sim-to-real audit protocol', 'Fit geometry and latency on a calibration set, freeze assets, test an unseen route or payload, and report false passes by failure family.'],
            ].map(([t, d]) => (
              <Card key={t}>
                <h3 className="text-sm font-bold mb-1">{t}</h3>
                <p className="text-sm text-muted leading-relaxed">{d}</p>
              </Card>
            ))}
          </div>
        </Section>

        {/* ============================ APPROACHES ============================ */}
        <Section
          id="approaches"
          eyebrow="6 · Approaches"
          icon={<GitBranch className="w-4 h-4" aria-hidden="true" />}
          title="Sim trains bodies, real data trains skills, and sim increasingly grades both"
        >
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {APPROACHES.map((a) => (
              <Card key={a.id} className="flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-sm font-bold">{a.name}</h3>
                    <CoverageChip coverage={a.coverage} />
                  </div>
                  <p className="verdict">{a.claudeVerdict}</p>
                  <dl className="space-y-2 text-sm mb-3">
                    <div>
                      <dt className="label text-emerald-700 dark:text-emerald-400">Works</dt>
                      <dd>{a.works}</dd>
                    </div>
                    <div>
                      <dt className="label text-rose-700 dark:text-rose-400">Breaks</dt>
                      <dd>{a.breaks}</dd>
                    </div>
                    <div>
                      <dt className="label">Commercial test</dt>
                      <dd>{a.test}</dd>
                    </div>
                  </dl>
                </div>
                <EvidenceBadge type={a.evidence} confidence={a.confidence} sourceUrl={a.sourceUrl} sourceLabel={a.sourceLabel} />
              </Card>
            ))}
          </div>
        </Section>

        {/* ============================== PAPERS ============================== */}
        <Section
          id="papers"
          eyebrow="7 · Research register"
          icon={<FileText className="w-4 h-4" aria-hidden="true" />}
          title={`${PAPERS.length} papers from both reports, deduplicated and link-checked`}
          actions={
            <label className="search">
              <Search className="w-4 h-4" aria-hidden="true" />
              <span className="sr-only">Search papers</span>
              <input type="search" value={paperQuery} onChange={(e) => setPaperQuery(e.target.value)} placeholder="Search title, author, arXiv ID…" />
            </label>
          }
        >
          <Card>
            <PaperTimeline papers={PAPERS} themes={PAPER_THEMES} active={paperTheme} onSelect={setPaperTheme} />
            <div className="my-3">
              <FilterPills label="Filter papers by theme" options={PAPER_THEMES} value={paperTheme} onChange={setPaperTheme} />
            </div>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">
                      <button type="button" className="th-sort" onClick={() => sortBy('title')}>
                        Paper <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col">
                      <button type="button" className="th-sort" onClick={() => sortBy('year')}>
                        Year <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col">
                      <button type="button" className="th-sort" onClick={() => sortBy('theme')}>
                        Theme <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col">Why it matters commercially</th>
                    <th scope="col">Reports</th>
                  </tr>
                </thead>
                <tbody>
                  {papers.map((p) => (
                    <tr key={p.arxivId || p.title}>
                      <td className="max-w-sm">
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="link font-semibold">
                          {p.title}
                        </a>
                        <span className="block text-xs text-muted mt-0.5">{p.authors}</span>
                        {p.arxivId && <span className="block mono text-xs text-primary mt-0.5">arXiv:{p.arxivId}</span>}
                      </td>
                      <td className="whitespace-nowrap">
                        {p.year}
                        {p.older && (
                          <span className="text-muted" title="Older than 12 months">
                            {' '}
                            †
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap">
                        <span className="pill pill-static">{p.theme}</span>
                      </td>
                      <td className="text-muted max-w-md">{p.implication}</td>
                      <td>
                        <CoverageChip coverage={p.coverage} />
                      </td>
                    </tr>
                  ))}
                  {papers.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center text-muted py-8">
                        No papers match this filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="caption mt-2">† Older than 12 months (before 8 Dec 2025). Every arXiv ID was re-checked on 9 Dec 2026.</p>
          </Card>
        </Section>

        {/* ============================== LEADERS ============================== */}
        <Section
          id="leaders"
          eyebrow="8 · Key opinion leaders"
          icon={<Users className="w-4 h-4" aria-hidden="true" />}
          title="Four camps disagree on training but converge on sim for evaluation"
          actions={<FilterPills label="Filter leaders" options={['Contrarians', 'In both reports']} value={leaderFilter} onChange={setLeaderFilter} />}
        >
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {leaders.map((l) => (
              <Card key={l.name} className="flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-sm font-bold">
                        {l.name}
                        {l.contrarian && <span className="tag-contrarian">Contrarian</span>}
                      </h3>
                      <p className="text-xs text-muted">{l.affiliation}</p>
                    </div>
                    <CoverageChip coverage={l.coverage} />
                  </div>
                  {l.shiftingView && <p className="shift-note">Shifting view: {l.shiftingView}</p>}
                  <p className="text-sm leading-relaxed mb-2">{l.stance}</p>
                  {l.keyQuestion && <p className="text-sm text-primary font-medium mb-2">Diligence question: {l.keyQuestion}</p>}
                  {l.posts && <p className="text-xs text-muted mb-3">Posts: {l.posts}</p>}
                </div>
                {l.sourceUrl && <EvidenceBadge type="Fact" confidence="Med" sourceUrl={l.sourceUrl} sourceLabel={l.sourceLabel} />}
              </Card>
            ))}
          </div>
        </Section>

        {/* ============================== PLAYERS ============================== */}
        <Section
          id="players"
          eyebrow="9 · Key players & capital"
          icon={<Building2 className="w-4 h-4" aria-hidden="true" />}
          title="Capital flows to model owners; pure sim and eval infrastructure raises small rounds"
          actions={
            <label className="search">
              <Search className="w-4 h-4" aria-hidden="true" />
              <span className="sr-only">Search companies</span>
              <input type="search" value={playerQuery} onChange={(e) => setPlayerQuery(e.target.value)} placeholder="Search companies…" />
            </label>
          }
        >
          <div className="mb-3">
            <FilterPills label="Filter companies by category" options={PLAYER_CATEGORIES} value={playerCat} onChange={setPlayerCat} />
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {players.map((p) => (
              <Card key={p.name} className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="pill pill-static">{p.category}</span>
                    <CoverageChip coverage={p.coverage} />
                  </div>
                  <h3 className="text-sm font-bold mb-0.5">{p.name}</h3>
                  <p className="text-sm font-semibold text-primary mb-1">{p.funding}</p>
                  <p className="text-xs text-muted mb-2">Headcount: {p.headcount}</p>
                  <p className="text-sm text-muted leading-relaxed mb-3">{p.signal}</p>
                </div>
                <EvidenceBadge type={p.evidence} confidence={p.confidence} sourceUrl={p.sourceUrl || undefined} sourceLabel="Source" />
              </Card>
            ))}
            {players.length === 0 && <p className="text-muted">No companies match this filter.</p>}
          </div>
        </Section>

        {/* ================================ GTM ================================ */}
        <Section
          id="gtm"
          eyebrow="10 · What we can offer"
          icon={<Rocket className="w-4 h-4" aria-hidden="true" />}
          title="Seven product hypotheses, ranked, and who to sell them to"
          lead="Ranking from the ChatGPT report, with the matching idea from the Claude report beside each. Both put deployment-side acceptance evidence first."
        >
          <div className="space-y-3">
            {OFFERS.map((o) => (
              <Card key={o.rank} className={o.rank === 1 ? 'card-accent-left-strong' : ''}>
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className={`rank ${o.rank === 1 ? 'rank-top' : ''}`}>#{o.rank}</span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold">{o.title}</h3>
                        <span className="pill pill-static">Effort: {o.effortWeeks}</span>
                        <span className={`pill pill-static ${o.impact === 'High' ? 'pill-good' : ''}`}>Impact: {o.impact}</span>
                      </div>
                      <p className="text-sm text-muted mt-1">
                        <strong className="text-ink">Buyer:</strong> {o.buyer}. {o.pain}
                      </p>
                      <p className="text-xs mt-1 text-primary font-medium">{o.claudeMatch}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <CoverageChip coverage={o.coverage} />
                    <EvidenceBadge type="Judgment" confidence="Med" sourceUrl={o.sourceUrl} sourceLabel={o.sourceLabel} />
                  </div>
                </div>
                <div className="grid gap-3 md:grid-cols-3 mt-3 pt-3 border-t border-[var(--c-border)] text-sm">
                  <p>
                    <span className="label">MVP scope</span>
                    {o.mvp}
                  </p>
                  <p>
                    <span className="label">Defensibility</span>
                    {o.defensibility}
                  </p>
                  <p>
                    <span className="label">Principal risk</span>
                    {o.risk}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          <h3 className="subsection-title">Persona playbooks</h3>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {PERSONAS.map((p) => (
              <a key={p.slug} href={`library/docs/gtm/personas/${p.slug}/`} className="card card-link pressable">
                <span className="pill pill-static mb-2">{p.role}</span>
                <span className="block text-sm font-bold mb-1">{p.title}</span>
                <span className="block text-sm text-muted">“{p.message}”</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-3">
                  Open playbook <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-2 mt-4">
            <Card>
              <div className="flex items-center justify-between mb-3">
                <h3 className="chart-title !mb-0">ICP fit and willingness to pay</h3>
                <EvidenceBadge type="Estimate" confidence="Low" />
              </div>
              <div className="space-y-3">
                {[
                  { name: 'AMR / industrial integrator', wtp: '$5k–12k per pilot', cycle: '2–8 weeks, warm', score: 92, tone: 'var(--c-teal)' },
                  { name: 'Humanoid / manipulation lab', wtp: '$15k–50k per campaign', cycle: '1–4 months', score: 74, tone: 'var(--c-primary)' },
                  { name: 'AV autonomy program', wtp: '$100k–500k per year', cycle: '6–18 months', score: 45, tone: 'var(--c-muted)' },
                  { name: 'Academic research lab', wtp: '$0–5k per campaign', cycle: 'Days–3 months', score: 30, tone: 'var(--c-faint)' },
                ].map((s) => (
                  <div key={s.name}>
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold">{s.name}</span>
                      <span className="font-bold mono text-[13px]">{s.wtp}</span>
                    </div>
                    <div className="bar-track w-full my-1" role="img" aria-label={`Entry fit score ${s.score} of 100`}>
                      <span className="bar-fill" style={{ width: `${s.score}%`, background: s.tone }} />
                    </div>
                    <div className="flex justify-between text-xs text-muted">
                      <span>Sales cycle: {s.cycle}</span>
                      <span>Entry fit {s.score}/100</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <div className="flex items-center justify-between mb-3">
                <h3 className="chart-title !mb-0">30-day validation (go / hold)</h3>
                <EvidenceBadge type="Judgment" confidence="Med" />
              </div>
              <ol className="funnel">
                {[
                  ['Days 1–5', 'Discovery: 10–15 calls', '2 artifacts and 1 named budget owner'],
                  ['Days 6–10', 'Controller access', 'Reproduce 1 historical failure in a twin'],
                  ['Days 11–20', '40 paired trials', '40 real + 40 matched sim runs'],
                  ['Days 21–25', 'Sim-to-real audit', '≥80% agreement, 0 blind false passes'],
                  ['Days 26–30', 'Go / hold gate', 'Paid PO and a ≤22-hour repeat path'],
                ].map(([d, t, g], i) => (
                  <li key={d} style={{ width: `${100 - i * 12}%` }}>
                    <span className="mono text-xs">{d}</span>
                    <span className="font-semibold">{t}</span>
                    <span className="text-xs text-muted">{g}</span>
                  </li>
                ))}
              </ol>
            </Card>
          </div>
        </Section>

        {/* ============================== SOURCES ============================== */}
        <Section id="sources" eyebrow="Sources & method" icon={<Info className="w-4 h-4" aria-hidden="true" />} title="Where this comes from, and what is not loaded yet">
          <div className="grid gap-3 md:grid-cols-3 text-sm">
            <Card>
              <h3 className="font-bold mb-1.5">Two reports loaded, two pending</h3>
              <p className="text-muted leading-relaxed">
                Claude's report and its eight research notes live in the{' '}
                <a className="link" href={REPORT_LINKS.library}>
                  research library
                </a>
                . The ChatGPT report reaches this atlas through the curated base file. Gemini and Grok reports are not loaded, so their dots stay dashed: no agreement is
                assumed for them.
              </p>
            </Card>
            <Card>
              <h3 className="font-bold mb-1.5">Link and arXiv checks</h3>
              <p className="text-muted leading-relaxed">
                Every arXiv ID in the register and the key company and study links were opened and matched on 9 Dec 2026. Figures marked “self-reported” come from the
                evaluator's own authors and lack independent replication.
              </p>
            </Card>
            <Card>
              <h3 className="font-bold mb-1.5">Evidence discipline</h3>
              <p className="text-muted leading-relaxed">
                Every figure carries a Fact / Estimate / Judgment grade and a confidence level. Data comes from the repo's{' '}
                <code className="mono text-xs">data/</code> folder at build time, so the atlas and the library never drift apart.
              </p>
            </Card>
          </div>
        </Section>

        <footer className="site-footer">
          <span>
            <strong>Curated by Hanif</strong> · Sim Atlas
          </span>
          <span>Last updated 9 Dec 2026 · Data cutoff 8 Dec 2026</span>
        </footer>
      </main>
    </div>
  );
}
