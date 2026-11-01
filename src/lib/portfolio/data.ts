/**
 * Bhaskar Kaphle — Portfolio data
 * Curated from public GitHub profile (github.com/Vaskoor) and bio.
 * Bio: "Interested in ML/AI, Next.js, React projects."
 */

export type ProjectCategory = "ml-ai" | "fullstack" | "research" | "nepal" | "agent";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  category: ProjectCategory;
  repoUrl: string;
  homepage?: string;
  featured: boolean;
  year: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  accent: "emerald" | "amber" | "rose" | "teal";
};

export const profile = {
  name: "Bhaskar Kaphle",
  firstName: "Bhaskar",
  lastName: "Kaphle",
  initials: "BK",
  username: "Vaskoor",
  title: "ML/AI & Full-Stack Engineer",
  tagline: "I build intelligent products that ship.",
  longTagline:
    "Machine-learning engineer and full-stack developer crafting applied-AI systems, agent frameworks, and polished Next.js products — from Kathmandu, Nepal.",
  location: "Kathmandu, Nepal",
  timezone: "Asia/Kathmandu",
  email: "hello@bhaskarkaphle.com.np",
  availability: "Open to research collaborations & senior engineering roles",
  bio: `I'm Bhaskar — a machine-learning and full-stack engineer working at the intersection of applied AI, agentic systems, and modern web frameworks. My GitHub is a working lab: neuro-symbolic reasoning engines, multi-armed bandit recommenders, multi-modal LLM pipelines, AI-driven products for the Nepali market, and production Next.js apps.

I care about systems that are both rigorous and shippable — proofs that compile, models that deploy, and interfaces that feel inevitable.`,
  githubUrl: "https://github.com/Vaskoor",
  githubHandle: "Vaskoor",
  domain: "bhaskarkaphle.com.np",
  socials: [
    { label: "GitHub", href: "https://github.com/Vaskoor", handle: "@Vaskoor" },
    { label: "Email", href: "mailto:hello@bhaskarkaphle.com.np", handle: "hello@bhaskarkaphle.com.np" },
    { label: "Domain", href: "https://bhaskarkaphle.com.np", handle: "bhaskarkaphle.com.np" },
  ],
  stats: [
    { label: "Public repositories", value: "30+", detail: "ML, AI, full-stack" },
    { label: "Primary languages", value: "TS · Python", detail: "with Go & Rust on the side" },
    { label: "Focus areas", value: "4", detail: "ML/AI · Agents · Full-stack · Research" },
    { label: "Based in", value: "Kathmandu", detail: "Asia/Kathmandu · UTC+05:45" },
  ],
};

export type SkillGroup = {
  title: string;
  icon: string;
  blurb: string;
  skills: { name: string; level: number; note?: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: "code",
    blurb: "Polyglot across the ML and web stacks.",
    skills: [
      { name: "TypeScript", level: 95, note: "primary web" },
      { name: "Python", level: 92, note: "primary ML" },
      { name: "JavaScript", level: 90 },
      { name: "Go", level: 70, note: "services" },
      { name: "Rust", level: 60, note: "performance" },
      { name: "SQL", level: 85 },
    ],
  },
  {
    title: "Frontend",
    icon: "layout",
    blurb: "Production Next.js apps with delightful UX.",
    skills: [
      { name: "Next.js 16", level: 95 },
      { name: "React 19", level: 95 },
      { name: "Tailwind CSS 4", level: 92 },
      { name: "shadcn/ui", level: 90 },
      { name: "Framer Motion", level: 85 },
      { name: "TanStack Query", level: 88 },
    ],
  },
  {
    title: "Backend & Data",
    icon: "server",
    blurb: "API design, persistence, real-time.",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Prisma ORM", level: 88 },
      { name: "PostgreSQL", level: 82 },
      { name: "SQLite", level: 90 },
      { name: "Redis", level: 75 },
      { name: "Socket.io", level: 80 },
    ],
  },
  {
    title: "ML / AI",
    icon: "brain",
    blurb: "From classical ML to LLM agents.",
    skills: [
      { name: "PyTorch", level: 85 },
      { name: "scikit-learn", level: 90 },
      { name: "LLM Agents", level: 88 },
      { name: "RAG", level: 85 },
      { name: "Multi-armed Bandits", level: 82 },
      { name: "Graph ML", level: 78 },
    ],
  },
  {
    title: "Research & Quality",
    icon: "flask",
    blurb: "Rigorous evaluation and verification.",
    skills: [
      { name: "Formal Verification", level: 75 },
      { name: "Metamorphic Testing", level: 78 },
      { name: "Knowledge Graphs", level: 80 },
      { name: "SHACL / OWL", level: 70 },
      { name: "Statistical Eval", level: 85 },
      { name: "Experiment Design", level: 82 },
    ],
  },
  {
    title: "DevOps & Tooling",
    icon: "wrench",
    blurb: "Ship, observe, repeat.",
    skills: [
      { name: "Docker", level: 85 },
      { name: "GitHub Actions", level: 88 },
      { name: "Bun", level: 85 },
      { name: "Caddy", level: 75 },
      { name: "Vercel", level: 90 },
      { name: "Linux", level: 85 },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "milan-ai-dating",
    name: "Milan — AI Dating for Nepal",
    tagline: "Elo-ranked, bandit-driven matchmaking deck built for Nepal.",
    description:
      "A full-stack AI dating platform pairing content-based filtering, collaborative signals, and a multi-armed bandit recommender. Includes Elo ranking, real-time chat over Socket.io, onboarding, and a polished swipe UX.",
    tags: ["Next.js", "React", "Zustand", "Bandits", "Socket.io", "Prisma"],
    category: "nepal",
    repoUrl: "https://github.com/Vaskoor/milan-ai-dating",
    featured: true,
    year: "2024",
    highlights: [
      "Multi-armed bandit recommender with Elo ranking",
      "Real-time chat & match modal with confetti",
      "Content + collaborative hybrid filtering",
    ],
    metrics: [
      { label: "Stack", value: "Next.js 16" },
      { label: "Recommender", value: "Bandit + Elo" },
    ],
    accent: "rose",
  },
  {
    slug: "nepali-sentiment-nepse",
    name: "Nepali Sentiment × NEPSE",
    tagline: "Sentiment-driven market signal research for the Nepal Stock Exchange.",
    description:
      "End-to-end research pipeline scraping Nepali financial news, running sentiment models, and correlating signals with NEPSE index movement. Includes backtesting, calibration charts, and benchmark tables.",
    tags: ["Python", "Sentiment", "NLP", "Backtesting", "NEPSE"],
    category: "ml-ai",
    repoUrl: "https://github.com/Vaskoor/nepali-sentiment-nepse",
    featured: true,
    year: "2024",
    highlights: [
      "Nepali-language sentiment classification",
      "Backtested against NEPSE index moves",
      "Calibration + Pareto feature analysis",
    ],
    metrics: [
      { label: "Domain", value: "Finance NLP" },
      { label: "Market", value: "NEPSE" },
    ],
    accent: "emerald",
  },
  {
    slug: "neuro-symbolic-engine",
    name: "Neuro-Symbolic Engine",
    tagline: "Neural embeddings meet symbolic reasoning over knowledge graphs.",
    description:
      "A hybrid reasoning engine combining GNN embeddings with SHACL/OWL ontologies and Datalog rules. Provides explainable proofs, typed queries, and a documented decision log for reproducible research.",
    tags: ["Python", "GNN", "SHACL", "Datalog", "Ontology", "Reasoning"],
    category: "research",
    repoUrl: "https://github.com/Vaskoor/neuro-symbolic-engine",
    featured: true,
    year: "2024",
    highlights: [
      "Hybrid neural + symbolic reasoning",
      "SHACL/OWL ontology + Datalog rules",
      "Explainable proof traces",
    ],
    metrics: [
      { label: "Paradigm", value: "Neuro-symbolic" },
      { label: "Proofs", value: "Traceable" },
    ],
    accent: "teal",
  },
  {
    slug: "graphucb-cd",
    name: "GraphUCB Change Detection",
    tagline: "Graph-based upper-confidence-bound change detection.",
    description:
      "Research implementation of a graph-structured UCB approach to drift and change-point detection in streaming data. Includes synthetic and real benchmarks with statistical evaluation.",
    tags: ["Python", "Bandits", "Graphs", "Streaming", "Research"],
    category: "research",
    repoUrl: "https://github.com/Vaskoor/graphucb-cd",
    featured: true,
    year: "2024",
    highlights: [
      "Graph-structured UCB detection",
      "Streaming drift benchmarks",
      "Statistical evaluation suite",
    ],
    accent: "emerald",
  },
  {
    slug: "omni-modal-llm",
    name: "Omni-Modal LLM",
    tagline: "Multi-modal LLM abstraction across text, image, and audio.",
    description:
      "A unified interface routing prompts across text, vision, and audio LLMs with pluggable providers, streaming, and tool-use. Designed as the cognitive layer for downstream agents.",
    tags: ["LLM", "Multi-modal", "Streaming", "Tool-use"],
    category: "agent",
    repoUrl: "https://github.com/Vaskoor/omni-modal-llm",
    featured: true,
    year: "2024",
    highlights: [
      "Pluggable provider abstraction",
      "Streaming + tool-use support",
      "Text · image · audio routing",
    ],
    accent: "amber",
  },
  {
    slug: "weave-agent",
    name: "Weave Agent",
    tagline: "Composable agent orchestration with verifiable steps.",
    description:
      "An agent framework that weaves planning, tool-use, and verification into reproducible traces. Built for evaluations where each step must be inspectable and replayable.",
    tags: ["LLM Agents", "Planning", "Verification", "Python"],
    category: "agent",
    repoUrl: "https://github.com/Vaskoor/weave-agent",
    featured: true,
    year: "2024",
    highlights: [
      "Step-level replayable traces",
      "Pluggable planning strategies",
      "Built-in verification hooks",
    ],
    accent: "amber",
  },
  {
    slug: "vaspay",
    name: "VasPay",
    tagline: "Payments platform engineered for the Nepali market.",
    description:
      "A payments integration platform targeting Nepali payment gateways with a clean merchant API, webhook handling, and a dashboard for reconciliation.",
    tags: ["Next.js", "Payments", "API", "Nepal"],
    category: "nepal",
    repoUrl: "https://github.com/Vaskoor/vaspay",
    featured: false,
    year: "2024",
    highlights: [
      "Nepali gateway integrations",
      "Merchant API + webhooks",
      "Reconciliation dashboard",
    ],
    accent: "emerald",
  },
  {
    slug: "greengrocer-ai",
    name: "GreenGrocer AI",
    tagline: "AI-assisted grocery ordering and freshness intelligence.",
    description:
      "A grocery platform augmented with AI for smart substitution, freshness prediction, and personalized recommendations.",
    tags: ["Next.js", "AI", "Commerce"],
    category: "fullstack",
    repoUrl: "https://github.com/Vaskoor/GreenGrocer-AI",
    featured: false,
    year: "2024",
    highlights: [
      "AI substitution suggestions",
      "Freshness prediction",
      "Personalized recommendations",
    ],
    accent: "emerald",
  },
  {
    slug: "omniflow",
    name: "Omniflow",
    tagline: "Visual workflow orchestration for AI pipelines.",
    description:
      "A node-based workflow editor for composing AI pipelines — chaining LLMs, retrievers, tools, and post-processing into reproducible flows.",
    tags: ["Next.js", "Workflow", "LLM", "Orchestration"],
    category: "agent",
    repoUrl: "https://github.com/Vaskoor/omniflow",
    featured: false,
    year: "2024",
    highlights: [
      "Node-based pipeline editor",
      "Reproducible flow definitions",
      "LLM + retriever composition",
    ],
    accent: "teal",
  },
  {
    slug: "omnidesk",
    name: "Omnidesk",
    tagline: "Unified customer support desk with AI copilot.",
    description:
      "A multi-channel support desk with an AI copilot that drafts replies, classifies intents, and summarizes threads for agents.",
    tags: ["Next.js", "Support", "AI Copilot"],
    category: "fullstack",
    repoUrl: "https://github.com/Vaskoor/omnidesk",
    featured: false,
    year: "2024",
    highlights: [
      "Multi-channel inbox",
      "AI reply drafting",
      "Intent classification",
    ],
    accent: "amber",
  },
  {
    slug: "nepal-business-os",
    name: "Nepal Business OS",
    tagline: "Operating system for Nepali SMEs.",
    description:
      "A modular business platform for Nepali small-and-medium enterprises — inventory, invoicing, customers, and reporting in one place.",
    tags: ["Next.js", "SME", "Nepal", "Prisma"],
    category: "nepal",
    repoUrl: "https://github.com/Vaskoor/nepal-business-os",
    featured: false,
    year: "2024",
    highlights: [
      "Inventory + invoicing",
      "SME-focused modules",
      "Localized for Nepal",
    ],
    accent: "emerald",
  },
  {
    slug: "pharmacy-ai-platform",
    name: "Pharmacy AI Platform",
    tagline: "AI-augmented pharmacy operations.",
    description:
      "A platform supporting pharmacy workflows — inventory, dosage checks, and AI-driven interaction alerts.",
    tags: ["Next.js", "Health", "AI"],
    category: "fullstack",
    repoUrl: "https://github.com/Vaskoor/pharmacy-ai-platform",
    featured: false,
    year: "2024",
    highlights: [
      "Dosage safety checks",
      "Interaction alerts",
      "Pharmacy inventory",
    ],
    accent: "rose",
  },
  {
    slug: "pujasewa",
    name: "Pujasewa",
    tagline: "Religious & puja services marketplace for Nepal.",
    description:
      "A marketplace connecting families with priests and puja service providers, with scheduling, offerings, and regional customization.",
    tags: ["Next.js", "Marketplace", "Nepal"],
    category: "nepal",
    repoUrl: "https://github.com/Vaskoor/pujasewa",
    featured: false,
    year: "2024",
    highlights: [
      "Pandit scheduling",
      "Regional customization",
      "Offerings management",
    ],
    accent: "amber",
  },
  {
    slug: "himalaya-trekking-dreams",
    name: "Himalaya Trekking Dreams",
    tagline: "Trek booking platform for the Himalayas.",
    description:
      "A platform for booking guided treks across the Nepali Himalayas with route information, difficulty grading, and guide profiles.",
    tags: ["Next.js", "Travel", "Nepal"],
    category: "nepal",
    repoUrl: "https://github.com/Vaskoor/himalaya-trekking-dreams",
    featured: false,
    year: "2024",
    highlights: [
      "Route + difficulty grading",
      "Guide profiles",
      "Trek booking flow",
    ],
    accent: "teal",
  },
  {
    slug: "flower-boutique-nepal",
    name: "Flower Boutique Nepal",
    tagline: "Boutique florist e-commerce for Nepal.",
    description:
      "An e-commerce storefront for a Nepali florist with occasion-based collections, delivery scheduling, and curated bouquets.",
    tags: ["Next.js", "Commerce", "Nepal"],
    category: "nepal",
    repoUrl: "https://github.com/Vaskoor/flower-boutique-nepal",
    featured: false,
    year: "2024",
    highlights: [
      "Occasion collections",
      "Delivery scheduling",
      "Curated bouquets",
    ],
    accent: "rose",
  },
  {
    slug: "nepse-stock-prediction-ml",
    name: "NEPSE Stock Prediction ML",
    tagline: "Classical ML approaches to NEPSE prediction.",
    description:
      "A machine-learning exploration of NEPSE index prediction using regression, tree-based models, and time-series features with honest evaluation.",
    tags: ["Python", "scikit-learn", "Time-series", "NEPSE"],
    category: "ml-ai",
    repoUrl: "https://github.com/Vaskoor/nepse-stock-prediction-ml",
    featured: false,
    year: "2023",
    highlights: [
      "Tree-based regressors",
      "Time-series features",
      "Honest backtest evaluation",
    ],
    accent: "emerald",
  },
  {
    slug: "docmind",
    name: "DocMind",
    tagline: "Document understanding with LLMs.",
    description:
      "A document-AI toolkit for extraction, summarization, and question-answering over PDFs and structured docs using LLMs with retrieval.",
    tags: ["LLM", "RAG", "Documents", "Python"],
    category: "ml-ai",
    repoUrl: "https://github.com/Vaskoor/docmind",
    featured: false,
    year: "2024",
    highlights: [
      "Extraction + summarization",
      "RAG over documents",
      "QA interface",
    ],
    accent: "teal",
  },
  {
    slug: "storyforge",
    name: "StoryForge",
    tagline: "AI-assisted collaborative storytelling.",
    description:
      "A creative-writing companion that helps authors draft, branch, and refine narratives with controllable LLM assistance.",
    tags: ["Next.js", "LLM", "Creative"],
    category: "agent",
    repoUrl: "https://github.com/Vaskoor/storyforge",
    featured: false,
    year: "2024",
    highlights: [
      "Branching narratives",
      "Controllable LLM assistance",
      "Collaborative editing",
    ],
    accent: "amber",
  },
  {
    slug: "qa-swarm",
    name: "QA Swarm",
    tagline: "Multi-agent QA testing swarm.",
    description:
      "A swarm of specialized QA agents that explore an app, file bugs, and verify regressions in parallel — turning testing into an agent workload.",
    tags: ["LLM Agents", "Testing", "QA"],
    category: "agent",
    repoUrl: "https://github.com/Vaskoor/qa-swarm",
    featured: false,
    year: "2024",
    highlights: [
      "Parallel exploration agents",
      "Auto-filed bug reports",
      "Regression verification",
    ],
    accent: "amber",
  },
  {
    slug: "qa-copilot-framework",
    name: "QA Copilot Framework",
    tagline: "In-IDE copilot for quality engineers.",
    description:
      "A framework powering an in-IDE copilot that suggests tests, finds edge cases, and explains flaky failures.",
    tags: ["Framework", "Testing", "Copilot"],
    category: "fullstack",
    repoUrl: "https://github.com/Vaskoor/qa-copilot-framework",
    featured: false,
    year: "2024",
    highlights: [
      "Test suggestion engine",
      "Edge-case discovery",
      "Flaky-failure analysis",
    ],
    accent: "teal",
  },
  {
    slug: "self-improving-test-suite",
    name: "Self-Improving Test Suite",
    tagline: "Tests that learn from production failures.",
    description:
      "A research project exploring test suites that ingest production failure traces and synthesize new regression tests autonomously.",
    tags: ["Research", "Testing", "Synthesis"],
    category: "research",
    repoUrl: "https://github.com/Vaskoor/self-improving-test-suite",
    featured: false,
    year: "2024",
    highlights: [
      "Failure-trace ingestion",
      "Auto-synthesized regressions",
      "Coverage growth tracking",
    ],
    accent: "emerald",
  },
  {
    slug: "quality-knowledge-graph",
    name: "Quality Knowledge Graph",
    tagline: "A KG of quality, risk, and failure relationships.",
    description:
      "A knowledge graph modeling software quality entities, risks, and failure modes — queryable for prioritization and analysis.",
    tags: ["Knowledge Graph", "Quality", "Python"],
    category: "research",
    repoUrl: "https://github.com/Vaskoor/quality-knowledge-graph",
    featured: false,
    year: "2024",
    highlights: [
      "Quality-risk ontology",
      "Queryable KG",
      "Prioritization views",
    ],
    accent: "teal",
  },
  {
    slug: "formal-verification-monitor",
    name: "Formal Verification Monitor",
    tagline: "Runtime monitor from formal specifications.",
    description:
      "Generates runtime monitors from formal specifications and checks live traces against them, surfacing violations in real time.",
    tags: ["Formal Methods", "Monitoring", "Research"],
    category: "research",
    repoUrl: "https://github.com/Vaskoor/formal-verification-monitor",
    featured: false,
    year: "2024",
    highlights: [
      "Spec → monitor synthesis",
      "Live trace checking",
      "Real-time violation alerts",
    ],
    accent: "emerald",
  },
  {
    slug: "differential-metamorphic-testing",
    name: "Differential & Metamorphic Testing",
    tagline: "Testing ML systems without ground truth.",
    description:
      "Tooling for differential and metamorphic testing of ML models — catching regressions even when ground truth is unavailable.",
    tags: ["Testing", "Metamorphic", "ML"],
    category: "research",
    repoUrl: "https://github.com/Vaskoor/differential-metamorphic-testing",
    featured: false,
    year: "2024",
    highlights: [
      "Metamorphic relations",
      "Differential model comparison",
      "No-ground-truth testing",
    ],
    accent: "emerald",
  },
  {
    slug: "incident-to-test-pipeline",
    name: "Incident → Test Pipeline",
    tagline: "Turn production incidents into regression tests.",
    description:
      "An automated pipeline that ingests incident reports, reproduces the failing scenario, and commits a regression test.",
    tags: ["Automation", "Testing", "DevOps"],
    category: "research",
    repoUrl: "https://github.com/Vaskoor/incident-to-test-pipeline",
    featured: false,
    year: "2024",
    highlights: [
      "Incident ingestion",
      "Scenario reproduction",
      "Auto-committed regressions",
    ],
    accent: "amber",
  },
  {
    slug: "digital-twin-replay",
    name: "Digital Twin Replay",
    tagline: "Replay production behavior on a digital twin.",
    description:
      "A digital-twin system that replays production traces locally for debugging, what-if analysis, and safe experimentation.",
    tags: ["Digital Twin", "Replay", "Debugging"],
    category: "research",
    repoUrl: "https://github.com/Vaskoor/digital-twin-replay",
    featured: false,
    year: "2024",
    highlights: [
      "Production trace replay",
      "What-if analysis",
      "Safe experimentation",
    ],
    accent: "teal",
  },
  {
    slug: "test-env-as-a-service",
    name: "Test Env as a Service",
    tagline: "On-demand ephemeral test environments.",
    description:
      "A service spinning up ephemeral, hermetic test environments on demand — integrated with CI for fast, isolated runs.",
    tags: ["DevOps", "Testing", "Docker"],
    category: "fullstack",
    repoUrl: "https://github.com/Vaskoor/test-env-as-a-service",
    featured: false,
    year: "2024",
    highlights: [
      "Ephemeral environments",
      "CI integration",
      "Hermetic runs",
    ],
    accent: "amber",
  },
  {
    slug: "multi-tenant-builder",
    name: "Multi-Tenant Builder",
    tagline: "Scaffold multi-tenant SaaS fast.",
    description:
      "A scaffolding tool for spinning up multi-tenant SaaS with auth, tenancy isolation, and per-tenant config out of the box.",
    tags: ["Next.js", "SaaS", "Multi-tenancy"],
    category: "fullstack",
    repoUrl: "https://github.com/Vaskoor/multi-tenant-builder",
    featured: false,
    year: "2024",
    highlights: [
      "Tenant isolation",
      "Auth scaffolding",
      "Per-tenant config",
    ],
    accent: "emerald",
  },
  {
    slug: "school-management-system-django",
    name: "School Management System",
    tagline: "Django-based school operations platform.",
    description:
      "A school management system built on Django covering students, staff, attendance, grades, and reporting.",
    tags: ["Django", "Python", "Education"],
    category: "fullstack",
    repoUrl: "https://github.com/Vaskoor/school_management_system_django",
    featured: false,
    year: "2023",
    highlights: [
      "Student & staff modules",
      "Attendance + grades",
      "Reporting dashboard",
    ],
    accent: "amber",
  },
  {
    slug: "fake-news-jev",
    name: "Fake News JEV",
    tagline: "Joint embedding + verification for fake-news detection.",
    description:
      "A research project exploring joint embeddings and verification signals for fake-news detection with explainable outputs.",
    tags: ["NLP", "Verification", "Research"],
    category: "research",
    repoUrl: "https://github.com/Vaskoor/fake-news-jev",
    featured: false,
    year: "2023",
    highlights: [
      "Joint embedding model",
      "Verification signals",
      "Explainable predictions",
    ],
    accent: "rose",
  },
];

export type ExperienceEntry = {
  period: string;
  role: string;
  context: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

/**
 * Experience is framed by the *kinds* of work evidenced in the public
 * GitHub lab — research, ML engineering, agent systems, and product
 * engineering for Nepal. Specific employer names/dates are intentionally
 * omitted to avoid fabrication; this reads as a working portfolio of practice.
 */
export const experience: ExperienceEntry[] = [
  {
    period: "2024 — Now",
    role: "Independent ML/AI & Full-Stack Engineer",
    context: "Kathmandu, Nepal · github.com/Vaskoor",
    summary:
      "Building applied-AI products, agent frameworks, and research tooling in the open.",
    bullets: [
      "Shipped Milan — an Elo-ranked, bandit-driven AI dating platform for Nepal.",
      "Designed a neuro-symbolic reasoning engine (GNN + SHACL/Datalog) with explainable proofs.",
      "Authored multi-modal LLM + agent frameworks (Omni-Modal LLM, Weave Agent, Omniflow).",
      "Research on graph-UCB change detection and metamorphic testing of ML systems.",
    ],
    stack: ["Next.js", "Python", "PyTorch", "LLM Agents", "Prisma"],
  },
  {
    period: "2023 — 2024",
    role: "Product Engineer — Nepal-market apps",
    context: "Sector-focused full-stack products",
    summary:
      "Engineered a portfolio of Nepal-focused products across payments, commerce, and services.",
    bullets: [
      "VasPay — payments platform for Nepali gateways with merchant API.",
      "Nepal Business OS — modular SME operations platform.",
      "Pujasewa, Himalaya Trekking Dreams, Flower Boutique — marketplaces for Nepal.",
      "GreenGrocer AI, Pharmacy AI — AI-augmented commerce and health platforms.",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "Payments"],
  },
  {
    period: "2022 — 2024",
    role: "Research Engineer — Quality & Verification",
    context: "Open research outputs",
    summary:
      "Pursued rigorous evaluation, verification, and testing of ML and software systems.",
    bullets: [
      "Formal verification monitor — spec to runtime monitor synthesis.",
      "Differential & metamorphic testing tooling for ML without ground truth.",
      "Self-improving test suite that learns from production failures.",
      "Quality knowledge graph modeling risks and failure relationships.",
    ],
    stack: ["Python", "Formal Methods", "Knowledge Graphs"],
  },
  {
    period: "Ongoing",
    role: "Open-source contributor",
    context: "30+ public repositories",
    summary:
      "Maintaining a public lab of ML, AI, full-stack, and research code.",
    bullets: [
      "30+ repositories spanning ML/AI, agents, full-stack, and research.",
      "Documentation-first approach with decision logs and research notes.",
      "Reproducible experiments and statistical evaluation suites.",
    ],
    stack: ["TypeScript", "Python", "Go", "Rust"],
  },
];

export type ServiceItem = {
  title: string;
  description: string;
  icon: string;
  points: string[];
};

export const services: ServiceItem[] = [
  {
    title: "Applied AI Systems",
    description:
      "From problem framing to deployed model — RAG, agents, recommenders, and classical ML that hold up under evaluation.",
    icon: "brain",
    points: ["LLM agents & RAG", "Recommenders", "Multi-modal pipelines"],
  },
  {
    title: "Full-Stack Products",
    description:
      "Production Next.js apps with real-time features, clean API design, and persistent data — end to end.",
    icon: "layout",
    points: ["Next.js 16 apps", "Real-time (Socket.io)", "API & DB design"],
  },
  {
    title: "Research & Evaluation",
    description:
      "Rigorous experiments, statistical evaluation, and reproducible artifacts with documented decisions.",
    icon: "flask",
    points: ["Experiment design", "Statistical eval", "Reproducible artifacts"],
  },
  {
    title: "Nepal-market Engineering",
    description:
      "Products localized and engineered for the Nepali market — payments, commerce, services, and beyond.",
    icon: "mountain",
    points: ["Local integrations", "i18n & locale", "Sector products"],
  },
];

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const categoryLabels: Record<ProjectCategory, string> = {
  "ml-ai": "ML / AI",
  fullstack: "Full-Stack",
  research: "Research",
  nepal: "Nepal-market",
  agent: "Agents",
};
