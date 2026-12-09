/**
 * One searchable catalogue of every research asset in the atlas, in the
 * spirit of a data catalog (OpenMetadata-style Explore). Each asset keeps its
 * evidence grade, confidence, source and per-report coverage.
 */
import { APPROACHES, COMPETITIVE_CLAIMS, OFFERS, STACK_LAYERS } from '../data/atlas';
import { KEY_NUMBERS, LEADERS, PAPERS, PLAYERS } from '../data/merged';
import type { ConfidenceLevel, Coverage, EvidenceType } from '../data/types';

export type AssetType = 'paper' | 'player' | 'leader' | 'number' | 'approach' | 'offer' | 'claim' | 'layer';

export interface Field {
  label: string;
  value: string;
  tone?: 'good' | 'bad' | 'primary';
}

export interface Asset {
  type: AssetType;
  id: string;
  name: string;
  subtitle?: string;
  description: string;
  category: string;
  evidence: EvidenceType;
  confidence?: ConfidenceLevel;
  coverage: Coverage;
  sourceUrl?: string;
  sourceLabel?: string;
  year?: number | null;
  fields: Field[];
  tags: string[];
  search: string;
}

export const TYPE_META: Record<AssetType, { label: string; plural: string; slug: string; categoryLabel: string }> = {
  paper: { label: 'Paper', plural: 'Papers', slug: 'papers', categoryLabel: 'Theme' },
  player: { label: 'Company', plural: 'Companies', slug: 'companies', categoryLabel: 'Category' },
  leader: { label: 'Leader', plural: 'Leaders', slug: 'leaders', categoryLabel: 'Stance' },
  number: { label: 'Key number', plural: 'Key numbers', slug: 'numbers', categoryLabel: 'Theme' },
  approach: { label: 'Approach', plural: 'Approaches', slug: 'approaches', categoryLabel: 'Group' },
  offer: { label: 'Offer', plural: 'Offers', slug: 'offers', categoryLabel: 'Impact' },
  claim: { label: 'Competitive claim', plural: 'Competitive claims', slug: 'claims', categoryLabel: 'Grade' },
  layer: { label: 'Stack layer', plural: 'Stack layers', slug: 'layers', categoryLabel: 'Role' },
};
export const TYPE_ORDER: AssetType[] = ['paper', 'player', 'leader', 'number', 'approach', 'offer', 'claim', 'layer'];
export const typeFromSlug = (slug?: string) => TYPE_ORDER.find((t) => TYPE_META[t].slug === slug);

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .slice(0, 64);

const conf = (c: string): ConfidenceLevel => (c === 'H' || c === 'High' ? 'High' : c === 'M' || c === 'Med' ? 'Med' : 'Low');
const host = (u?: string) => {
  try {
    return u ? new URL(u).hostname.replace(/^www\./, '') : undefined;
  } catch {
    return undefined;
  }
};

function build(): Asset[] {
  const out: Asset[] = [];
  const used = new Set<string>();
  const push = (a: Omit<Asset, 'id' | 'search'> & { id?: string }) => {
    let id = a.id ?? slug(a.name);
    while (used.has(`${a.type}/${id}`)) id = `${id}-2`;
    used.add(`${a.type}/${id}`);
    out.push({ ...a, id, search: [a.name, a.subtitle, a.description, a.category, ...a.tags, ...a.fields.map((f) => f.value)].join(' ').toLowerCase() });
  };

  for (const p of PAPERS) {
    push({
      type: 'paper',
      id: p.arxivId ? p.arxivId.replace('.', '-') : undefined,
      name: p.title,
      subtitle: p.authors,
      description: p.implication,
      category: p.theme,
      evidence: 'Fact',
      confidence: 'High',
      coverage: p.coverage,
      sourceUrl: p.url,
      sourceLabel: p.arxivId ? `arXiv:${p.arxivId}` : host(p.url),
      year: p.year,
      fields: [
        { label: 'Year', value: p.year ? String(p.year) + (p.older ? ' (older than 12 months)' : '') : '—' },
        { label: 'Contribution', value: p.contribution || '—' },
        { label: 'Why it matters commercially', value: p.implication || '—', tone: 'primary' },
      ],
      tags: [p.theme, p.arxivId ? 'arXiv' : 'Paper', ...(p.older ? ['Older than 12 months'] : [])],
    });
  }
  for (const p of PLAYERS) {
    push({
      type: 'player',
      name: p.name,
      subtitle: p.funding,
      description: p.signal,
      category: p.category,
      evidence: p.evidence,
      confidence: p.confidence,
      coverage: p.coverage,
      sourceUrl: p.sourceUrl || undefined,
      sourceLabel: host(p.sourceUrl),
      fields: [
        { label: 'Funding', value: p.funding || '—', tone: 'primary' },
        { label: 'Headcount', value: p.headcount || '—' },
        { label: 'Signal', value: p.signal || '—' },
      ],
      tags: [p.category],
    });
  }
  for (const l of LEADERS) {
    push({
      type: 'leader',
      name: l.name,
      subtitle: l.affiliation,
      description: l.stance,
      category: l.contrarian ? 'Contrarian' : 'Mainstream',
      evidence: 'Fact',
      confidence: 'Med',
      coverage: l.coverage,
      sourceUrl: l.sourceUrl || undefined,
      sourceLabel: host(l.sourceUrl),
      fields: [
        { label: 'Affiliation', value: l.affiliation || '—' },
        { label: 'Stance', value: l.stance || '—' },
        ...(l.shiftingView ? [{ label: 'Shifting view', value: l.shiftingView }] : []),
        ...(l.keyQuestion ? [{ label: 'Diligence question', value: l.keyQuestion, tone: 'primary' as const }] : []),
        ...(l.posts ? [{ label: 'Posts', value: l.posts }] : []),
      ],
      tags: [l.contrarian ? 'Contrarian' : 'Mainstream', ...(l.coverage.claude && l.coverage.chatgpt ? ['In both reports'] : [])],
    });
  }
  for (const k of KEY_NUMBERS) {
    push({
      type: 'number',
      name: k.metric,
      subtitle: k.value,
      description: k.use,
      category: k.theme,
      evidence: k.label === 'Fact' ? 'Fact' : 'Estimate',
      confidence: conf(k.confidence),
      coverage: { claude: true, chatgpt: false },
      sourceUrl: k.sourceUrl || undefined,
      sourceLabel: host(k.sourceUrl),
      fields: [
        { label: 'Value', value: k.value, tone: 'primary' },
        { label: 'As of', value: k.asOf || '—' },
        { label: 'Use in GTM', value: k.use || '—' },
      ],
      tags: [k.theme, k.label],
    });
  }
  for (const a of APPROACHES) {
    push({
      type: 'approach',
      id: a.id,
      name: a.name,
      subtitle: a.claudeVerdict,
      description: a.works,
      category: /eval|benchmark/i.test(a.name) ? 'Evaluation' : /twin|world/i.test(a.name) ? 'Environment' : 'Training',
      evidence: a.evidence,
      confidence: a.confidence,
      coverage: a.coverage,
      sourceUrl: a.sourceUrl,
      sourceLabel: a.sourceLabel,
      fields: [
        { label: 'Verdict', value: a.claudeVerdict, tone: 'primary' },
        { label: 'Works', value: a.works, tone: 'good' },
        { label: 'Breaks', value: a.breaks, tone: 'bad' },
        { label: 'Commercial test', value: a.test },
      ],
      tags: ['Approach'],
    });
  }
  for (const o of OFFERS) {
    push({
      type: 'offer',
      id: `rank-${o.rank}`,
      name: `#${o.rank} ${o.title}`,
      subtitle: o.buyer,
      description: o.pain,
      category: `${o.impact} impact`,
      evidence: 'Judgment',
      confidence: 'Med',
      coverage: o.coverage,
      sourceUrl: o.sourceUrl,
      sourceLabel: o.sourceLabel,
      fields: [
        { label: 'Buyer', value: o.buyer },
        { label: 'Pain', value: o.pain },
        { label: 'MVP scope', value: o.mvp },
        { label: 'Effort', value: o.effortWeeks },
        { label: 'Defensibility', value: o.defensibility },
        { label: 'Principal risk', value: o.risk, tone: 'bad' },
        { label: 'Claude report match', value: o.claudeMatch, tone: 'primary' },
      ],
      tags: [`Effort ${o.effortWeeks}`, `${o.impact} impact`],
    });
  }
  for (const c of COMPETITIVE_CLAIMS) {
    push({
      type: 'claim',
      id: c.id,
      name: c.title,
      description: c.text,
      category: c.evidence,
      evidence: c.evidence,
      confidence: c.confidence,
      coverage: c.coverage,
      sourceUrl: c.sourceUrl,
      sourceLabel: c.sourceLabel,
      fields: [{ label: 'Claim', value: c.text }],
      tags: ['Landscape'],
    });
  }
  for (const l of STACK_LAYERS) {
    push({
      type: 'layer',
      id: l.id,
      name: l.name,
      subtitle: `Value-accrual score ${l.valueScore}/100`,
      description: l.valueAccrual,
      category: l.highlighted ? 'Simulation layer' : l.id === 'eval' || l.id === 'fleet' ? 'Release & operations' : 'Supporting layer',
      evidence: l.evidence,
      confidence: l.confidence,
      coverage: l.coverage,
      sourceUrl: l.sourceUrl,
      sourceLabel: l.sourceLabel,
      fields: [
        { label: 'Typical owner', value: l.owner },
        { label: 'What crosses the boundary', value: l.crossesBoundary },
        { label: 'Where value accrues', value: l.valueAccrual, tone: 'primary' },
        { label: 'Value-accrual score (judgment)', value: `${l.valueScore} / 100` },
      ],
      tags: ['Stack'],
    });
  }
  return out;
}

export const ASSETS: Asset[] = build();
export const assetHref = (a: Asset) => `#/asset/${TYPE_META[a.type].slug}/${encodeURIComponent(a.id)}`;
export const findAsset = (typeSlug?: string, id?: string) => {
  const t = typeFromSlug(typeSlug);
  return ASSETS.find((a) => a.type === t && a.id === id);
};
export const countByType = (t: AssetType) => ASSETS.filter((a) => a.type === t).length;

export type CoverageKey = 'both' | 'claude' | 'chatgpt';
export const coverageKey = (c: Coverage): CoverageKey => (c.claude && c.chatgpt ? 'both' : c.claude ? 'claude' : 'chatgpt');
export const COVERAGE_LABEL: Record<CoverageKey, string> = { both: 'Both reports', claude: 'Claude only', chatgpt: 'ChatGPT only' };
