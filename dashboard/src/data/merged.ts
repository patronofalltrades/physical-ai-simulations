import generated from './generated.json';
import { GPT_LEADERS, GPT_PAPERS, GPT_PLAYERS } from './atlas';
import type { KeyNumber, Leader, Paper, Player } from './types';

type Gen = {
  keyNumbers: KeyNumber[];
  claudePapers: Omit<Paper, 'coverage'>[];
  claudeLeaders: { name: string; contrarian: boolean; affiliation: string; argument: string; posts: string; url: string }[];
  claudePlayers: { name: string; category: string; rawCategory: string; funding: string; headcount: string; customers: string; news: string; url: string }[];
};
const g = generated as unknown as Gen;

export const KEY_NUMBERS: KeyNumber[] = g.keyNumbers;

/** Papers from both reports, deduplicated by arXiv ID. */
export const PAPERS: Paper[] = (() => {
  const byId = new Map<string, Paper>();
  for (const p of g.claudePapers) {
    const key = p.arxivId || p.title;
    byId.set(key, { ...p, coverage: { claude: true, chatgpt: false } });
  }
  for (const p of GPT_PAPERS) {
    const existing = byId.get(p.arxivId);
    if (existing) {
      existing.coverage = { claude: true, chatgpt: true };
      continue;
    }
    byId.set(p.arxivId, {
      ...p,
      venue: '',
      older: p.year !== null && p.year <= 2025,
      url: `https://arxiv.org/abs/${p.arxivId}`,
      coverage: { claude: false, chatgpt: true },
    } as Paper);
  }
  return [...byId.values()];
})();

const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, '');

/** Opinion leaders from both reports, deduplicated by name. */
export const LEADERS: Leader[] = (() => {
  const list: Leader[] = g.claudeLeaders.map((l) => ({
    name: l.name,
    affiliation: l.affiliation,
    stance: l.argument,
    posts: l.posts,
    contrarian: l.contrarian,
    sourceUrl: l.url,
    sourceLabel: 'Source',
    coverage: { claude: true, chatgpt: false },
  }));
  for (const l of GPT_LEADERS) {
    const match = list.find((x) => norm(x.name).includes(norm(l.name)) || norm(l.name).includes(norm(x.name)));
    if (match) {
      match.coverage = { claude: true, chatgpt: true };
      match.keyQuestion = l.keyQuestion;
      match.shiftingView = l.shiftingView;
      continue;
    }
    list.push({ ...l, coverage: { claude: false, chatgpt: true } });
  }
  return list;
})();

/** Companies from both reports, deduplicated via `claudeName`. */
export const PLAYERS: Player[] = (() => {
  const linked = new Set(GPT_PLAYERS.map((p) => p.claudeName).filter(Boolean));
  const fromClaude: Player[] = g.claudePlayers
    .filter((p) => !linked.has(p.name))
    .map((p) => ({
      name: p.name,
      category: p.category,
      funding: p.funding,
      headcount: p.headcount === 'Not found' ? '—' : p.headcount,
      signal: [p.news, p.customers && p.customers !== 'See Section 2' ? `Customers: ${p.customers}` : '']
        .filter(Boolean)
        .join(' · '),
      evidence: 'Fact',
      confidence: 'Med',
      sourceUrl: p.url,
      coverage: { claude: true, chatgpt: false },
    }));
  return [...GPT_PLAYERS.map(({ claudeName: _c, ...p }) => p), ...fromClaude];
})();

export const PAPER_THEMES = ['Sim-to-Real', 'Real-to-Sim Twins', 'Sim Benchmarks', 'Policy Evaluation', 'World Models', 'Synthetic Data'];
export const PLAYER_CATEGORIES = [...new Set(PLAYERS.map((p) => p.category))];
