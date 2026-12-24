export const nav_links = [
    {label:"Home",href:"/"},
    {label:"About",href:"/about"},
    {label:"WorkSpace",href:"/chat"},
]

export interface ModalityCapability {
  name: string;
  metric: string;
  delta: string;
  code: string;
}


// Row 1: Core workspace capabilities (User perspective — what's live)
export const MODALITY_TICKERS_ROW_1: ModalityCapability[] = [
  { name: "Deep Research", metric: "Multi-Step", delta: "LIVE", code: "DR" },
  { name: "Document Q&A", metric: "PDF & Files", delta: "CITED", code: "DQ" },
  { name: "Context Memory", metric: "Session + Long", delta: "SYNCED", code: "CM" },
  { name: "Instant Answers", metric: "Streaming", delta: "FAST", code: "IA" },
  { name: "Semantic Search", metric: "Knowledge Base", delta: "GROUNDED", code: "SS" },
  { name: "Private Workspace", metric: "Scoped Access", delta: "SECURE", code: "PW" },
];

// Row 2: Specialized agents & prospective capabilities
export const MODALITY_TICKERS_ROW_2: ModalityCapability[] = [
  { name: "Code Copilot", metric: "Repo & PRs", delta: "NEXT", code: "CC" },
  { name: "Creative Studio", metric: "Visual & Copy", delta: "NEXT", code: "CS" },
  { name: "Data Analyst", metric: "Charts & SQL", delta: "NEXT", code: "DA" },
  { name: "Agent Handoffs", metric: "Orchestrated", delta: "AUTO", code: "AH" },
  { name: "Task Pipelines", metric: "Background", delta: "ASYNC", code: "TP" },
  { name: "Tool Execution", metric: "Web & APIs", delta: "ACTIVE", code: "TE" },
];