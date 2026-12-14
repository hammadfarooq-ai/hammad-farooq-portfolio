export type Role = {
  company: string;
  role: string;
  type: string;
  period: string;
  start: string; // ISO yyyy-mm for structured data
  end?: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: "seKer AI",
    role: "Data Scientist & AI Developer",
    type: "Full-time · Remote",
    period: "May 2023 — Present",
    start: "2023-05",
    summary:
      "Build and ship LLM and ML systems for international clients in finance, real estate, legal-tech and healthcare, owning each one from the first look at the data through to production.",
    highlights: [
      "Build RAG-based document search and Q&A assistants on FAISS and Chroma, with ingestion pipelines that pull from several sources so client teams can query their own documents.",
      "Build agents with tool calling and memory for multi-step questions, with retrieval checks so they don’t answer from thin or unrelated context.",
      "Ship models and LLM services as FastAPI APIs with the engineering team, then monitor latency, prediction quality and drift once they are live.",
      "Add evaluation checks and guardrails so unsupported or off-topic answers are caught before they reach users.",
      "Build classification, regression, clustering and forecasting models in Python, scikit-learn and PyTorch.",
      "Explain results and trade-offs to non-technical clients in plain language so they can decide what to do next.",
    ],
    stack: ["Python", "LangChain", "FAISS", "Chroma", "FastAPI", "PyTorch", "scikit-learn", "n8n"],
  },
  {
    company: "IT Loops",
    role: "AI Engineer",
    type: "Part-time · Remote",
    period: "Feb 2025 — May 2026",
    start: "2025-02",
    end: "2026-05",
    summary:
      "Built predictive models, chatbots and LLM-based automations for enterprise clients alongside my main role.",
    highlights: [
      "Developed and maintained ML APIs in FastAPI and set up CI/CD on GitHub so every release was tested and versioned.",
      "Turned client requirements into data pipelines and model designs with the engineering team, cutting manual steps out of their processes.",
      "Linked models to CRMs and messaging tools with n8n, Make.com and Zapier, so staff no longer moved data around by hand.",
    ],
    stack: ["FastAPI", "GitHub Actions", "n8n", "Make.com", "Zapier", "LLMs"],
  },
  {
    company: "Kaggle & research challenges",
    role: "Independent Data Scientist & Competitor",
    type: "Self-employed · Remote",
    period: "Feb 2025 — Present",
    start: "2025-02",
    summary:
      "Compete in Kaggle competitions and research challenges such as ARC-AGI, Legal Information Retrieval and NVIDIA reasoning benchmarks, against thousands of teams.",
    highlights: [
      "Silver medal — 32nd of 2,673 teams in the Deep Past Challenge (Akkadian → English translation), fine-tuning ByT5 models for a low-resource language end to end.",
      "Design validation (stratified and group K-fold, time-based splits) so results hold up on the private leaderboard, not just the public one.",
      "Compare gradient boosting, deep learning and transformer models side by side, and combine the best through ensembling and stacking.",
      "Publish reproducible notebooks and datasets, and bring techniques that work back into client projects.",
    ],
    stack: ["PyTorch", "Hugging Face", "ByT5", "LightGBM", "XGBoost", "TabPFN"],
  },
];

export const education = [
  { degree: "BS in Data Science", institution: "Virtual University of Pakistan" },
  { degree: "Intermediate in Computer Science (ICS)", institution: "Punjab Group of Colleges" },
];
