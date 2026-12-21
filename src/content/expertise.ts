/** Every tool listed here appears in at least one of Hammad's resumes. */

export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    title: "Programming & Data Science",
    blurb: "Daily tools for analysis, statistics and modelling.",
    skills: ["Python", "SQL", "TypeScript", "Pandas", "NumPy", "Statistical modelling", "EDA", "Hypothesis & A/B testing", "Jupyter", "Matplotlib", "Seaborn", "Plotly"],
  },
  {
    id: "ml",
    title: "Machine Learning & Deep Learning",
    blurb: "From gradient boosting to transformers, validated properly.",
    skills: ["scikit-learn", "XGBoost", "LightGBM", "Random Forest", "PyTorch", "TensorFlow / Keras", "CNNs", "Vision Transformers", "Transfer learning", "Text classification", "Recommendation systems", "Time-series (ARIMA)", "Optuna", "Ensembling & stacking"],
  },
  {
    id: "genai",
    title: "Generative AI & LLMs",
    blurb: "Working across closed and open models.",
    skills: ["GPT-4o", "OpenAI API", "Anthropic Claude API", "Azure OpenAI", "Ollama", "Hugging Face Transformers", "Fine-tuning (ByT5)", "Prompt & context engineering", "System prompt design"],
  },
  {
    id: "rag",
    title: "Agentic AI & RAG",
    blurb: "Grounded retrieval and agents that know when to refuse.",
    skills: ["RAG pipelines", "Hybrid search", "Embeddings & chunking", "FAISS", "Chroma", "PostgreSQL full-text", "LangChain", "LangServe", "Tool / function calling", "Multi-agent workflows", "Agent memory", "MCP", "Voice agents"],
  },
  {
    id: "safety",
    title: "AI Evaluation & Safety",
    blurb: "Finding out how a system fails before users do.",
    skills: ["LLM evals", "Guardrail testing", "Adversarial inputs", "Entailment checks", "Citation verification", "Refusal & abstention", "Human approval gates", "Audit logging", "Agent evaluation tasks", "Leakage tests", "Bias & false-positive analysis"],
  },
  {
    id: "data",
    title: "Data Analytics & Engineering",
    blurb: "Pipelines that are repeatable and auditable.",
    skills: ["ETL pipelines", "PySpark", "Databricks", "PostgreSQL", "MySQL", "SQLite", "Parquet", "Data quality reports", "De-duplication", "BI dashboards", "SHAP"],
  },
  {
    id: "backend",
    title: "Backend & API Development",
    blurb: "Typed, tested services around models.",
    skills: ["FastAPI", "Flask", "Pydantic", "REST APIs", "SSE streaming", "Next.js", "React", "zod", "Drizzle ORM", "pytest"],
  },
  {
    id: "mlops",
    title: "Cloud, Deployment & MLOps",
    blurb: "Shipping, monitoring and integrating.",
    skills: ["Docker & Compose", "CI/CD (GitHub)", "MLflow", "Drift detection", "Model monitoring", "Azure ML", "Azure AI Services", "Vercel", "Railway", "n8n", "Make.com", "Zapier"],
  },
];

export const principles = [
  {
    title: "Grounded, or silent",
    body: "Assistants I build answer from sources and say “I don’t know” when the sources don’t cover it. Citations and audit logs make every answer reviewable.",
  },
  {
    title: "Validated before trusted",
    body: "Time-based splits, leakage tests and fixed baselines. A model earns its place by beating something simple on data it has never seen.",
  },
  {
    title: "Production is the finish line",
    body: "Typed APIs, Docker, CI/CD and monitoring for latency, quality and drift — a notebook isn’t a product.",
  },
  {
    title: "Plain-language trade-offs",
    body: "Clients get results and trade-offs explained without jargon, so they can make the business decision with confidence.",
  },
];
