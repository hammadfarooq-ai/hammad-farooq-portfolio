export type Service = {
  title: string;
  /** The business result, in the client's language. */
  outcome: string;
  /** What the client actually receives. */
  deliverables: string[];
  /** Real work on this site that backs the service up. */
  proof: string;
};

export const services: Service[] = [
  {
    title: "AI assistants & RAG systems",
    outcome: "Let your team or customers ask questions of your documents and get answers with the source attached — not guesses.",
    deliverables: ["Document ingestion & search", "Grounded, cited answers", "Streaming chat API or web app"],
    proof: "The Archive · Loophole Larry",
  },
  {
    title: "AI agents & automation",
    outcome: "Hand repetitive, multi-step work to agents and workflows that use your tools — and know when to stop and refuse.",
    deliverables: ["Tool-using LLM agents", "CRM, email & messaging integrations", "Guardrails and audit logs"],
    proof: "Voice Legal Intake · Northern News Monitor",
  },
  {
    title: "Generative AI product features",
    outcome: "Ship LLM features inside your product — summaries, Q&A, extraction — with evaluation so quality doesn’t drift.",
    deliverables: ["OpenAI, Claude, Azure OpenAI or local models", "Prompt & context design", "Evals before and after launch"],
    proof: "Parley · AI Data Analyst",
  },
  {
    title: "Predictive analytics & forecasting",
    outcome: "Forecast demand, score leads or flag risk, with honest uncertainty you can plan inventory, staff and budget around.",
    deliverables: ["Leakage-proof validation", "Forecasts with prediction intervals", "Model served as an API"],
    proof: "Retail Sales Prediction · Demand Scoring",
  },
  {
    title: "Data science & analytics",
    outcome: "Turn messy data into clear answers and decisions — explained in plain language for non-technical stakeholders.",
    deliverables: ["EDA & statistical testing", "Explainable models (SHAP)", "Dashboards & written findings"],
    proof: "Explainable AI Platform · Fraud Detection",
  },
  {
    title: "Production ML & MLOps",
    outcome: "Get the model out of the notebook and into a reliable service your engineers can maintain.",
    deliverables: ["FastAPI services in Docker", "CI/CD on GitHub", "Latency, quality & drift monitoring"],
    proof: "Explainable AI Platform · Retail Sales Prediction",
  },
];

export const engagement = [
  {
    step: "Discovery",
    body: "A short call and a first look at your data to agree on the problem, success metric and constraints.",
  },
  {
    step: "Prototype",
    body: "A working baseline, evaluated honestly, so you see what’s possible before committing to a full build.",
  },
  {
    step: "Build & deploy",
    body: "A typed, tested API or app in Docker with CI/CD — integrated with the tools you already use.",
  },
  {
    step: "Monitor & hand over",
    body: "Monitoring for latency, quality and drift, plus documentation and a plain-language walkthrough.",
  },
];
