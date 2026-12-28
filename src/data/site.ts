export type ReadingMode = "technical" | "business";

export type ProjectStatus =
  | "Live"
  | "Completed"
  | "Early alpha"
  | "In development";

export type Project = {
  slug: string;
  title: string;
  status: ProjectStatus;
  synthetic: boolean;
  year: number;
  domain: string;
  tags: string[];
  summaryTechnical: string;
  summaryBusiness: string;
  scope: string;
  stack: string[];
  screenshot?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
  github?: string;
  demo?: string;
  problemTechnical: string;
  problemBusiness: string;
  approach: string;
  decisions: string[];
  engineering?: string[];
  limitations?: string[];
  evaluation: { metric: string; method: string; interpretation: string }[];
  resultsTechnical: string[];
  resultsBusiness: string[];
};

export const siteConfig = {
  name: "Tejas Parjane",
  role: "Applied AI Engineer",
  location: "Pune, India · Open to full-time AI roles",
  email: "tejasparjane7334@gmail.com",
  url: "https://tejasparjane.vercel.app",
  github: "https://github.com/tejas-parjane",
  linkedin: "https://www.linkedin.com/in/tejas-parjane/",
  x: "https://x.com/tejasparjane",
};

export const stats = [
  { value: "41 passed", label: "backend tests", scope: "RevenueOps · 1 opt-in live LLM check skipped" },
  { value: "Approval first", label: "external actions require human approval", scope: "RevenueOps execution flow" },
  { value: "Tenant scoped", label: "organization context on service queries", scope: "RevenueOps auth and data access" },
  { value: "3", label: "integrations", scope: "Gmail · HubSpot · Google Sheets · mock-first demo" },
];

export const featuredProjectOrder = [
  "revenueops-agent",
  "bi-rag-agent",
  "agentci",
  "attention-os",
  "jaheeratech",
];

export const projects: Project[] = [
  {
    slug: "revenueops-agent",
    title: "RevenueOps Agent",
    status: "Live",
    synthetic: true,
    year: 2026,
    domain: "Agent engineering",
    tags: ["AI Agents", "LangGraph", "FastAPI", "Human approval"],
    summaryTechnical:
      "A multi-tenant revenue-operations workflow that investigates pipeline risk, proposes actions, waits for approval, executes, and verifies outcomes.",
    summaryBusiness:
      "Helps revenue teams spot neglected opportunities and safely follow up, with human review before actions touch connected systems.",
    scope:
      "Live demo uses seeded sample workspace data and mock integrations by default; it is a demonstration system, not a production-readiness claim.",
    stack: ["Python", "LangGraph", "FastAPI", "PostgreSQL", "Redis", "Celery", "React"],
    github: "https://github.com/tejas-parjane/revenueops-agent",
    demo: "https://revenueopsagent-tejas-parjane.vercel.app/",
    screenshot: {
      src: "/projects/revenueops-overview.png",
      alt: "RevenueOps Agent overview dashboard with pipeline metrics, neglected opportunities, and recent activity",
      width: 1365,
      height: 654,
      caption: "Overview from the live demo. The shared workspace uses seeded sample data and mock integrations by default.",
    },
    problemTechnical:
      "Revenue work is split across CRM records, email, spreadsheets, and activity history. A useful recommendation needs traceable evidence and a safe path from investigation to an external action.",
    problemBusiness:
      "High-value opportunities can go stale when follow-ups are missed or CRM context is incomplete. This product gathers the context, suggests a bounded action, and leaves the final approval with a person.",
    approach: "Detect pipeline risk → investigate evidence → recommend action → human approval → execute → verify",
    decisions: [
      "Model workflow steps explicitly with LangGraph so investigation and approval can be reviewed and tested.",
      "Require an authorized approver and a canonical action hash before any external side effect.",
      "Use deterministic idempotency keys and provider references to protect retries from duplicate writes.",
      "Confirm execution only when an adapter verifies the external reference; uncertain outcomes require reconciliation.",
    ],
    engineering: [
      "Built a FastAPI backend and React + TypeScript frontend over a PostgreSQL-backed, organization-scoped application.",
      "Implemented LangGraph investigation nodes, deterministic tools, an optional sanitized LLM path, and fallback behavior.",
      "Added mock and live adapters for HubSpot, Gmail, and Google Sheets, plus approval, execution, verification, and audit-event services.",
      "Documented an evaluation suite covering workflow, execution reliability, integrations, security, and LLM fallback behavior.",
    ],
    limitations: [
      "The public demo contains seeded sample data; mock integrations are the default path.",
      "Live adapters have fake-HTTP test coverage, but no real provider account or LLM credential was available for live verification.",
      "The production worker is defined but not deployed on the current Render free plan; queued executions require a running worker.",
      "The published backend result is 41 passed and 1 skipped; the skipped check is an opt-in live LLM evaluation.",
    ],
    evaluation: [
      {
        metric: "Backend test suite",
        method: "pytest -q (result documented in repository README)",
        interpretation: "41 passed, 1 skipped; skipped case is the opt-in live LLM evaluation.",
      },
      {
        metric: "Frontend checks",
        method: "lint, typecheck, production build",
        interpretation: "All checks reported passing in the repository README.",
      },
      {
        metric: "External action safety",
        method: "Approval, idempotency, adapter verification, audit events",
        interpretation: "Tested system behavior; not a measured real-world revenue outcome.",
      },
    ],
    resultsTechnical: [
      "The end-to-end workflow covers investigation through approval, execution, and verification.",
      "The system records idempotency keys, execution state, verification results, and audit events.",
      "The LLM is optional; CI and tests use a deterministic path with schema validation and fallback behavior.",
    ],
    resultsBusiness: [
      "Revenue teams can review evidence and an action proposal before anything is sent or changed.",
      "Execution outcomes are verified and recorded instead of being treated as successful by assumption.",
      "The live demo is limited to seeded sample data and mock-first integrations.",
    ],
  },
  {
    slug: "jaheeratech",
    title: "JaheeraTech",
    status: "In development",
    synthetic: false,
    year: 2026,
    domain: "Advertising intelligence",
    tags: ["Meta Ads", "Analytics", "API integrations", "Decision support"],
    summaryTechnical:
      "An in-development advertising intelligence product that brings Meta Ads spend and conversion metrics into seven-day performance comparisons.",
    summaryBusiness:
      "Makes campaign performance easier to read by bringing spend, conversions, CPA, and ROAS into one decision-support workflow.",
    scope:
      "In development. No public demo, production verification, or quantified campaign outcome is claimed.",
    stack: ["Python", "SQL", "REST APIs", "FastAPI", "LLM APIs"],
    problemTechnical:
      "Advertising metrics and comparisons need to be consolidated into a dependable workflow before AI-assisted recommendations can be useful.",
    problemBusiness:
      "Teams need a clearer way to compare recent campaign performance and decide what to investigate or adjust next.",
    approach: "Meta Ads metrics → seven-day comparison → analytics → campaign decision support",
    decisions: [
      "Keep spend, conversions, CPA, and ROAS visible as the core comparison measures.",
      "Treat the current product as in development rather than implying a public or production-ready service.",
      "Do not publish campaign-performance lift or model-quality claims without a verified evaluation.",
    ],
    engineering: [
      "Current stated scope includes Meta Ads API integrations and backend automation.",
      "The product consolidates spend, conversions, CPA, and ROAS for seven-day performance comparisons.",
      "AI-assisted analytics are part of the planned product scope; public implementation and evaluation details are not yet available.",
    ],
    limitations: [
      "The product is in development and has no public demo or source repository linked here.",
      "No production deployment, live-account verification, or measured campaign outcome is claimed.",
    ],
    evaluation: [
      {
        metric: "Campaign comparison",
        method: "Seven-day performance comparison",
        interpretation: "Planned product workflow; public evaluation results are not available.",
      },
    ],
    resultsTechnical: [
      "The current implementation scope is API-backed campaign analytics and comparison.",
      "No public benchmark or verified live-account result is published yet.",
    ],
    resultsBusiness: [
      "The product is being developed to make campaign trends and decisions easier to review.",
      "No campaign lift or production outcome is claimed while development continues.",
    ],
  },
  {
    slug: "attention-os",
    title: "AttentionOS",
    status: "Completed",
    synthetic: true,
    year: 2026,
    domain: "Predictive decisioning",
    tags: ["ML", "Prediction", "FastAPI", "Streamlit"],
    summaryTechnical:
      "Leakage-safe feature engineering and model comparison across a hold-out pipeline for decision support.",
    summaryBusiness:
      "A decision system for identifying where human attention and follow-up actions could improve retention and revenue outcomes.",
    scope:
      "Synthetic retention and monetization data; ROC-AUC is the evaluation metric, not production performance.",
    stack: ["Python", "Pandas", "Scikit-learn", "XGBoost", "FastAPI", "Streamlit"],
    github: "https://github.com/tejas-parjane/attention-os",
    demo: "https://tejas-parjane.github.io/attention-os",
    problemTechnical:
      "Build a predictive decision layer that compares multiple algorithms while respecting temporal leakage boundaries and preserving a clear model selection process.",
    problemBusiness:
      "Identify customers or cohorts most likely to respond to intervention, using a process that teams can trust before they operationalize it.",
    approach: "Rolling-window features → model comparison → deterministic decision rules → offline evaluation",
    decisions: [
      "Use a chronological 70/15/15 split to preserve the prediction timeline.",
      "Compute rolling-window features strictly before each prediction point.",
      "Keep the decision layer deterministic, with guardrails around model output.",
    ],
    engineering: [
      "Implemented 40 leakage-safe rolling-window features and compared Logistic Regression, Random Forest, and XGBoost.",
      "Used a chronological 70/15/15 split and deterministic decision engine.",
      "Built FastAPI and Streamlit interfaces and offline variant evaluation using Welch's t-test.",
    ],
    limitations: [
      "Retention and monetization data are synthetic; results are not production performance.",
      "The CV reports ROC-AUC of 0.84 for retention and 0.89 for monetization, while the repository README reports different values; reconcile before treating them as canonical benchmarks.",
      "The CV reports a +0.143 offline variant difference (p < 0.0001) on synthetic data; this is not a production or causal outcome.",
    ],
    evaluation: [
      {
        metric: "ROC-AUC (CV-reported)",
        method: "Chronological 70/15/15 split",
        interpretation: "0.84 retention / 0.89 monetization on synthetic data; repository README figures differ.",
      },
      {
        metric: "Offline variant comparison (CV-reported)",
        method: "Welch's t-test",
        interpretation: "+0.143 measured difference, p < 0.0001 on synthetic data; not a production or causal result.",
      },
    ],
    resultsTechnical: [
      "Chronological 70/15/15 split with leakage-safe rolling features.",
      "Logistic Regression, Random Forest, and XGBoost compared on the same hold-out set.",
      "CV-reported ROC-AUC: 0.84 retention and 0.89 monetization on synthetic data; repository README figures differ.",
      "CV-reported offline variant comparison: +0.143 (Welch's t-test, p < 0.0001) on synthetic data.",
    ],
    resultsBusiness: [
      "A clear decision brief for prioritizing outreach and retention actions.",
      "Prioritization grounded in evidence rather than intuition.",
      "Evaluation and thresholds are documented to support stakeholder trust.",
    ],
  },
  {
    slug: "forecasting-engine",
    title: "Forecasting & Decision Intelligence Engine",
    status: "Completed",
    synthetic: false,
    year: 2026,
    domain: "Forecasting",
    tags: ["Forecasting", "Backtesting", "Python", "ML"],
    summaryTechnical:
      "Backtesting framework comparing Naive, Seasonal Naive, ETS, ARIMA, and XGBoost against sMAPE on expanding-window validation.",
    summaryBusiness:
      "A forecasting system that turns noisy operational metrics into decision briefs and uncertainty-aware recommendations.",
    scope:
      "Forecasting accuracy is evaluated on historical data with compact uncertainty bands and business-impact framing.",
    stack: ["Python", "StatsModels", "XGBoost", "FastAPI", "Streamlit"],
    github: "https://github.com/tejas-parjane/forecasting-engine",
    problemTechnical:
      "Estimate future demand or trend behaviour under non-stationary conditions while comparing model candidates via expanding-window validation.",
    problemBusiness:
      "Help teams decide which forecasting model is reliable enough to support operational decisions rather than relying on a single baseline.",
    approach: "Historical series → expanding-window backtests → model comparison → decision brief",
    decisions: [
      "Use expanding-window validation to preserve time order between training and forecast periods.",
      "Compare simple Naive and Seasonal Naive baselines alongside ETS, ARIMA, and XGBoost.",
      "Pair forecast output with uncertainty estimates and a business-oriented brief.",
    ],
    evaluation: [
      {
        metric: "sMAPE",
        method: "Expanding-window backtesting",
        interpretation: "Naive, Seasonal Naive, ETS, ARIMA, and XGBoost are compared over time.",
      },
    ],
    resultsTechnical: [
      "Expanding-window backtesting pipeline with Naive, Seasonal Naive, ETS, ARIMA, and XGBoost.",
      "Accuracy compared using sMAPE and uncertainty estimates.",
      "Decision briefs translated forecast output into business guidance.",
    ],
    resultsBusiness: [
      "The model comparison process is transparent and defensible.",
      "Teams can understand what forecast is most stable before planning around it.",
      "Forecasts are paired with recommendation context, not just raw numbers.",
    ],
  },
  {
    slug: "bi-rag-agent",
    title: "Business Intelligence RAG Agent",
    status: "Completed",
    synthetic: false,
    year: 2026,
    domain: "LLM / RAG",
    tags: ["LLM", "RAG", "SQL", "FastAPI"],
    summaryTechnical:
      "Evidence-first analytics assistant that grounds responses in KPI definitions, revenue data, and governed SQL templates.",
    summaryBusiness:
      "An AI assistant that helps business teams answer metric questions with citations and defensible calculations.",
    scope:
      "The project emphasizes grounding, citation coverage, and governed query construction rather than raw model creativity.",
    stack: ["Python", "LangChain", "FastAPI", "PostgreSQL", "pgvector", "PyTorch", "Docker"],
    github: "https://github.com/tejas-parjane/business-intelligent-rag-agent",
    screenshot: {
      src: "/projects/bi-rag-analytics.png",
      alt: "Business Intelligence RAG Agent analytics dashboard showing retrieval metrics, strategy mix, and recent query traces",
      width: 1920,
      height: 920,
      caption: "Analytics and query traces from the live demo; displayed metrics reflect the demo workspace at capture time.",
    },
    problemTechnical:
      "Design a retrieval workflow that blends business documents, structured revenue data, and KPI definitions while preventing unsafe model-generated SQL.",
    problemBusiness:
      "Answer business questions with evidence, not guesses, so stakeholders can trust the analytical output behind a recommendation.",
    approach: "Business question → evidence retrieval → governed SQL → cited answer",
    decisions: [
      "Use governed SQL templates rather than model-generated SQL.",
      "Include grounding and citation-coverage checks in the answer workflow.",
      "Retain a deterministic lexical fallback when LLM output is not reliable.",
    ],
    engineering: [
      "Built retrieval over business documents, structured revenue data, and explicit KPI definitions.",
      "Implemented governed SQL templates so the model does not author executable queries.",
      "Added grounding and citation-coverage endpoints and a deterministic lexical fallback.",
      "Packaged the service with FastAPI and Docker.",
    ],
    limitations: [
      "The public project describes evaluation endpoints but does not state numeric benchmark results.",
      "Grounding and citation coverage do not, by themselves, guarantee every answer is correct.",
    ],
    evaluation: [
      {
        metric: "Grounding and citation coverage",
        method: "Evaluation endpoints",
        interpretation: "No numeric score is asserted in the source brief.",
      },
    ],
    resultsTechnical: [
      "Governed SQL templates replace untrusted model-generated SQL.",
      "Grounding and citation coverage endpoints add evidence checks before answer delivery.",
      "Deterministic lexical fallback improves reliability when LLM outputs fall short.",
    ],
    resultsBusiness: [
      "The system is designed for explainability and auditability.",
      "It reduces the risk of answering with unsupported numbers or invented metrics.",
      "Business users get answers anchored to actual definitions and data context.",
    ],
  },
  {
    slug: "agentci",
    title: "AgentCI",
    status: "Early alpha",
    synthetic: false,
    year: 2026,
    domain: "Tooling",
    tags: ["CLI", "Testing", "AI Agents", "Open Source"],
    summaryTechnical:
      "Open-source CLI for validating AI-agent behavior through assertions, trace replay, diffing, and release gates.",
    summaryBusiness:
      "A quality gate for AI-agent tools so teams can verify tool use, cost, and policy compliance before shipping experiments.",
    scope:
      "This is an early-stage open-source project designed for agent testing, not a production deployment system.",
    stack: ["Python", "CLI", "Testing", "Policy checks"],
    github: "https://github.com/tejas-parjane/agentci",
    problemTechnical:
      "Create a reproducible test harness for AI-agent behaviour, including assertions on tool usage, cost, and policy adherence.",
    problemBusiness:
      "Give engineering teams a structured way to prove AI agents remain safe and useful as they evolve.",
    approach: "Agent trace → assertions → record / replay / diff → release gate",
    decisions: [
      "Record and replay traces to make agent-behaviour checks reproducible.",
      "Assert tool usage, cost, and policy outcomes rather than only final text.",
      "Use change-aware test selection to focus validation on affected behaviour.",
    ],
    engineering: [
      "Built an open-source CLI that records, replays, and diffs agent traces.",
      "Added assertions for tool usage, cost, and policy outcomes.",
      "Implemented change-aware test selection and release gates.",
    ],
    limitations: [
      "Status is Early alpha; behavior and interfaces may change.",
      "The repository describes a testing tool, not a guarantee of agent safety or production behavior.",
    ],
    evaluation: [
      {
        metric: "Agent assertions",
        method: "Trace record / replay / diff and release gates",
        interpretation: "Covers tool usage, cost, and policy; no benchmark figures are claimed.",
      },
    ],
    resultsTechnical: [
      "Trace capture and replay support regression testing.",
      "Change-aware selection reduces the cost of validating upstream modifications.",
      "Release gates help keep tool behaviour predictable.",
    ],
    resultsBusiness: [
      "The project lowers the risk of shipping brittle or policy-violating agents.",
      "It creates a repeatable QA process for AI workflows where there is not yet a standard.",
    ],
  },
  {
    slug: "growth-decision-engine",
    title: "Growth Decision Engine",
    status: "Completed",
    synthetic: false,
    year: 2026,
    domain: "Decision support",
    tags: ["Churn", "Random Forest", "Decision Rules", "FastAPI"],
    summaryTechnical:
      "Churn-risk model with explainable next-best-action rules and deployment-focused decision support tooling.",
    summaryBusiness:
      "A practical decision engine that flags at-risk accounts and suggests the next-best action with transparent logic.",
    scope:
      "The model is built to help decisions, not to represent a fully mature production customer-risk system.",
    stack: ["Python", "Scikit-learn", "FastAPI", "Streamlit"],
    github: "https://github.com/tejas-parjane/growth-decision-engine",
    problemTechnical:
      "Apply explainable ML to churn risk prediction while packaging the outputs in a deterministic decision framework.",
    problemBusiness:
      "Turn churn risk from a vague alert into a specific operational recommendation for retention or intervention teams.",
    approach: "Account data → churn risk → decision rules → next-best action",
    decisions: [
      "Use model output as a risk signal rather than the final business decision.",
      "Map prediction results to next-best-action rules for operational use.",
      "Keep the scoring and action layers separate so recommendations remain inspectable.",
    ],
    evaluation: [
      {
        metric: "ROC-AUC",
        method: "Model evaluation",
        interpretation: "No numeric score is quoted in the source brief.",
      },
    ],
    resultsTechnical: [
      "Random Forest model with ROC-AUC evaluation and explainability-oriented feature review.",
      "Decision rules map model outputs to actionable next-best-action workflows.",
      "FastAPI and Streamlit make the system easier to validate and share.",
    ],
    resultsBusiness: [
      "The output is easier to act on than a raw probability score.",
      "It supports a tighter feedback loop between analytics and operational teams.",
    ],
  },
];

export const experience = [
  {
    company: "Savytics",
    role: "AI Product Engineer (Freelance)",
    period: "Feb 2026 – Present",
    location: "Remote",
    description:
      "Building JaheeraTech, an AI-powered advertising intelligence platform that consolidates Meta Ads campaign performance and supports marketing decisions.",
    whatChanged:
      "Developing backend workflows and API integrations for spend, conversions, CPA and ROAS, including seven-day comparisons and change detection.",
    stack: ["Python", "SQL", "REST APIs", "LLM APIs", "FastAPI"],
  },
  {
    company: "TSL Consulting Pvt. Ltd.",
    role: "Data Analyst",
    period: "Jul 2023 – Mar 2026",
    location: "Pune, India",
    description:
      "Analyzed datasets across 30+ B2B technology client accounts using Python, SQL and exploratory analysis to surface trends, anomalies and business opportunities.",
    whatChanged:
      "Automated extraction, transformation and validation workflows, reducing manual reporting effort by more than 15 hours per week.",
    stack: ["SQL", "Python", "Power BI", "Excel", "Stakeholder reporting"],
  },
  {
    company: "Jade Global",
    role: "Associate Analyst",
    period: "May 2022 – Nov 2022",
    location: "Pune, India",
    description:
      "Prepared, cleaned, transformed and validated datasets for machine-learning model training and operational analysis.",
    whatChanged:
      "Used SQL and advanced Excel to investigate data patterns and anomalies and support reliable modeling workflows.",
    stack: ["SQL", "Excel", "Data validation", "Data prep"],
  },
];

export const skills = {
  primary: [
    "Python",
    "SQL",
    "Power BI",
    "FastAPI",
    "Machine Learning",
    "Forecasting",
  ],
  ai: [
    "LLM APIs",
    "LangChain",
    "RAG architectures",
    "Embeddings and vector search",
    "AI agent evaluation",
    "Decision-support products",
  ],
  ml: [
    "Logistic Regression",
    "Random Forest",
    "XGBoost",
    "Time-series validation",
    "Churn modelling",
    "A/B and backtesting",
  ],
  infra: [
    "Docker",
    "REST APIs",
    "PostgreSQL",
    "pgvector",
    "FastAPI",
    "pytest and CI/CD",
  ],
};

export const education = [
  {
    title: "MBA, Data Science",
    school: "Amity University Online",
    period: "Jan 2026 – Apr 2026",
    detail: "CGPA 7.88/10",
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    school: "Bharati Vidyapeeth University",
    period: "Jul 2018 – Oct 2021",
    detail: "CGPA 8.03/10",
  },
];

export const projectCategories = [
  "All",
  "AI agents",
  "LLM/RAG",
  "ML",
  "Ads & analytics",
  "Tooling",
  "Forecasting",
];

export const homeBullets = {
  build: [
    "Forecasting and decision-support systems",
    "Predictive models with honest evaluation",
    "RAG and LLM analytics apps",
    "API-backed dashboards and automation",
  ],
  openTo: [
    "AI Engineer",
    "Applied AI Engineer",
    "AI Product Engineer",
    "AI Agent Engineer",
    "AI Solutions Engineer",
  ],
};
