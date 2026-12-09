export type EvidenceType = 'Fact' | 'Estimate' | 'Judgment';
export type ConfidenceLevel = 'High' | 'Med' | 'Low';

/** The four deep-research reports this atlas synthesises. */
export type ReportId = 'claude' | 'chatgpt' | 'gemini' | 'grok';

/** Reports whose content has actually been loaded and checked. */
export const LOADED_REPORTS: ReportId[] = ['claude', 'chatgpt'];
export const ALL_REPORTS: { id: ReportId; label: string }[] = [
  { id: 'claude', label: 'Claude' },
  { id: 'chatgpt', label: 'ChatGPT' },
  { id: 'gemini', label: 'Gemini' },
  { id: 'grok', label: 'Grok' },
];

/**
 * Which loaded reports contain this claim. Gemini and Grok stay "not loaded"
 * until their raw reports are added; nothing is inferred for them.
 */
export interface Coverage {
  claude: boolean;
  chatgpt: boolean;
  note?: string;
}

export interface StackLayer {
  id: string;
  name: string;
  shortName: string;
  valueScore: number;
  highlighted?: boolean;
  owner: string;
  crossesBoundary: string;
  valueAccrual: string;
  evidence: EvidenceType;
  confidence: ConfidenceLevel;
  sourceUrl: string;
  sourceLabel: string;
  coverage: Coverage;
}

export interface ClaimItem {
  id: string;
  title: string;
  text: string;
  evidence: EvidenceType;
  confidence: ConfidenceLevel;
  sourceUrl: string;
  sourceLabel: string;
  coverage: Coverage;
}

export interface ApproachItem {
  id: string;
  name: string;
  works: string;
  breaks: string;
  test: string;
  claudeVerdict: string;
  sourceUrl: string;
  sourceLabel: string;
  evidence: EvidenceType;
  confidence: ConfidenceLevel;
  coverage: Coverage;
}

export interface Paper {
  arxivId: string;
  title: string;
  authors: string;
  year: number | null;
  theme: string;
  contribution: string;
  implication: string;
  older: boolean;
  url: string;
  coverage: Coverage;
}

export interface Leader {
  name: string;
  affiliation: string;
  stance: string;
  posts?: string;
  keyQuestion?: string;
  shiftingView?: string;
  contrarian?: boolean;
  sourceUrl: string;
  sourceLabel: string;
  coverage: Coverage;
}

export interface Player {
  name: string;
  category: string;
  funding: string;
  headcount: string;
  signal: string;
  evidence: EvidenceType;
  confidence: ConfidenceLevel;
  sourceUrl: string;
  coverage: Coverage;
}

export interface Offer {
  rank: number;
  title: string;
  buyer: string;
  pain: string;
  mvp: string;
  effortWeeks: string;
  impact: 'High' | 'Med-High' | 'Med';
  defensibility: string;
  risk: string;
  sourceUrl: string;
  sourceLabel: string;
  claudeMatch: string;
  coverage: Coverage;
}

export interface KeyNumber {
  theme: string;
  metric: string;
  value: string;
  asOf: string;
  label: string;
  confidence: string;
  sourceUrl: string;
  use: string;
}
