/**
 * Projects, written from Hammad's resumes, project documentation and public repositories.
 * Client names are never shown. Figures are only those documented in the project itself.
 */

export type ProjectCategory = "Agentic AI & LLMs" | "Machine Learning" | "Data Engineering" | "Computer Vision";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured?: boolean;
  /** Short line used on cards. */
  summary: string;
  /** Business value, in plain language for clients and hiring managers. */
  impact: string;
  problem: string;
  approach: string[];
  features: string[];
  /** Only documented figures. */
  results?: { value: string; label: string }[];
  stack: string[];
  /** Pipeline stages drawn by the ProjectDiagram visual. */
  pipeline: string[];
  github?: string;
  live?: string;
  /** Business systems: shown in Business Impact and as extra sections on the project page. */
  caseStudy?: {
    industry: string;
    before: string;
    transformation: string;
    evidence: { value: string; label: string }[];
    /** What is and isn't documented. */
    note: string;
  };
  /** How finished it is, when that isn't obvious. */
  status?: string;
  /** Shown when there is no public repository. */
  availability?: string;
};

export const projects: Project[] = [
  {
    slug: "loophole-larry",
    title: "Loophole Larry",
    subtitle: "Multi-agent legal AI platform for UK legal aid & CPD",
    category: "Agentic AI & LLMs",
    summary:
      "Legal Q&A over UK law that only answers when it can cite a source, drops unsupported claims with entailment checks, and says “I don’t know” when the corpus is silent.",
    impact:
      "Answers a legal team can defend: every claim is cited, unsupported ones are removed, and each response is logged for review.",
    problem:
      "Legal-aid users and practitioners need answers they can trust. A general chatbot that guesses, overstates confidence or invents case law is worse than no answer at all.",
    approach: [
      "Multi-agent workflow in LangChain: retrieval, answering and verification are separate responsibilities.",
      "Hybrid search finds candidate passages; entailment checks remove any claim the sources do not support.",
      "Refusal handling returns “I don’t know” when the answer is not in the corpus, instead of filling gaps from memory.",
      "Full audit logs so every answer can be traced back to its sources and reviewed later.",
    ],
    features: [
      "Citation-grounded legal Q&A over UK law",
      "Case-matching engine that ranks similar precedents with confidence bands (target ≥ 85% precision)",
      "CPD course recommender with sensible defaults for thin profiles",
      "Eligibility calculators and full audit trail",
    ],
    results: [
      { value: "≥85%", label: "Precision target for precedent matching" },
    ],
    stack: ["Python", "LangChain", "GPT-4o", "RAG", "FAISS", "FastAPI", "PostgreSQL"],
    pipeline: ["Question", "Hybrid search", "Agents", "Entailment check", "Cited answer"],
    caseStudy: {
      industry: "Legal-tech",
      before: "The usual alternative was a general chatbot, which can guess, overstate its confidence or invent case law.",
      transformation: "Every claim links to its source, unsupported ones are removed, and each answer is logged so it can be reviewed later.",
      evidence: [
        { value: "Cited", label: "Or the system declines to answer" },
        { value: "Logged", label: "Full audit trail for every answer" },
      ],
      note: "Precedent matching has a design target of at least 85% precision. A measured result, and any time or cost saving, has not been documented.",
    },
    availability: "Client project · code not public",
  },
  {
    slug: "the-archive",
    title: "The Archive",
    subtitle: "Grounded multi-turn document Q&A",
    category: "Agentic AI & LLMs",
    featured: true,
    summary:
      "A document assistant whose system prompt is a grounding contract: answer only from the passages, name the source, and say “nothing in the collection covers this” when it can’t.",
    impact:
      "Teams query their own documents and can check every answer against its source — no invented facts.",
    problem:
      "Teams keep knowledge in PDFs and notes. Generic chatbots can’t see private documents, and when they can, they blend document facts with things they half-remember.",
    approach: [
      "System prompt written as a grounding contract: answer only from supplied passages, cite the document for each claim, never fill gaps from general knowledge.",
      "Context is assembled in a fixed order — grounding rules, labelled passages with source, chunk and relevance score, the last 6 turns of history, then the question.",
      "~800-token overlapping chunks in FAISS; retrieval can be scoped to user-selected documents with an exact search over only those passages.",
      "Edge cases handled: history is read before the new question is stored, so the question is never duplicated into its own prompt.",
    ],
    features: [
      "Answers stream over Server-Sent Events",
      "Partial answers saved if the connection drops",
      "Pydantic contracts on every endpoint",
      "Clear error if the embedding model changes under an existing index",
    ],
    stack: ["Python", "FastAPI", "Pydantic", "FAISS", "GPT-4o", "Next.js", "SSE"],
    pipeline: ["Upload", "Chunk ~800 tok", "Embed", "FAISS", "Scoped retrieval", "Grounded answer"],
    github: "https://github.com/hammadfarooq-ai/retrieval-gpt",
  },
  {
    slug: "supplierguard",
    title: "SupplierGuard",
    subtitle: "Supplier exception agent that needs a human to approve",
    category: "Agentic AI & LLMs",
    featured: true,
    summary:
      "Reads orders, invoices, receipts and inspection reports, reconciles them, cites the exact line behind each finding and sends the decision to a named person.",
    impact:
      "A manager sees what is wrong, what it could cost and the evidence. Nothing restricted runs until they approve it.",
    problem:
      "Supplier errors hide across four different documents. An automated agent can find them, but shouldn’t guess when evidence is missing or act without permission.",
    approach: [
      "A deterministic rule engine over local TF-IDF retrieval reconciles the documents. It uses no LLM, so the same input always gives the same finding.",
      "When a report is missing or sources conflict, it abstains and lists what it needs.",
      "The approval gate is enforced in the backend, not the interface. The agent’s own identity can never approve.",
      "Every step goes to an append-only, hash-chained audit log that can be verified.",
      "Compared with a rules-only baseline on 11 test cases, including unauthorised and revoked approvals.",
    ],
    features: ["Citation behind every finding", "Abstains on weak evidence", "Role-based approval limits", "63 automated tests"],
    results: [
      { value: "11 / 11", label: "Synthetic cases passed (baseline: 8 / 11)" },
      { value: "11 / 11", label: "Abstained when it should (baseline: 7 / 11)" },
      { value: "198 / 198", label: "Findings with a verified citation" },
    ],
    stack: ["Python", "FastAPI", "Streamlit", "TF-IDF retrieval", "SQLite", "pytest"],
    pipeline: ["Documents", "Reconcile", "Cite", "Abstain or flag", "Human approval"],
    status: "Demonstration on synthetic data. Execution is simulated.",
    availability: "Private repository",
  },
  {
    slug: "retail-sales-prediction",
    title: "Retail Sales Prediction System",
    subtitle: "7-day demand forecasting for 6,400+ store-product pairs",
    category: "Machine Learning",
    featured: true,
    summary:
      "End-to-end demand forecasting on 7.4M rows of retail data. LightGBM (Tweedie) cut MAE by 19% against a naive baseline, served through FastAPI and a React dashboard.",
    impact:
      "Planners see next week’s demand per store and product with a realistic range, so inventory and staffing decisions rest on data.",
    problem:
      "Store managers need to know what will sell next week to plan inventory and staffing. Forecasts are only useful if they are honest about uncertainty and never peek at future data.",
    approach: [
      "33 engineered features: lags, rolling averages, promotions and calendar effects, with tests that prove no future data leaks into training.",
      "Compared 7 models on a time-based split; LightGBM with a Tweedie objective won.",
      "80% prediction intervals so planners see a range, not just a point estimate.",
      "FastAPI + PostgreSQL backend, React/TypeScript dashboard, Dockerised and deployed on Vercel and Railway.",
    ],
    features: [
      "Leakage tests guarding the feature pipeline",
      "Calibrated 80% prediction intervals",
      "Interactive forecasting dashboard",
      "100+ automated tests",
    ],
    results: [
      { value: "−19%", label: "MAE vs. naive baseline" },
      { value: "4.4%", label: "WAPE on daily store totals" },
      { value: "81%", label: "Coverage of 80% intervals" },
      { value: "7.4M", label: "Rows of training data" },
    ],
    stack: ["Python", "LightGBM", "XGBoost", "scikit-learn", "FastAPI", "PostgreSQL", "React", "TypeScript", "Docker"],
    pipeline: ["7.4M rows", "33 features", "Leakage tests", "LightGBM", "Intervals", "Dashboard"],
    github: "https://github.com/hammadfarooq-ai/retail-sales-prediction-system",
  },
  {
    slug: "explainable-ai-decision-platform",
    title: "Explainable AI Decision Platform",
    subtitle: "AutoML with SHAP, MLflow tracking and drift detection",
    category: "Machine Learning",
    featured: true,
    summary:
      "Upload a CSV and get a compared, tuned and explained model — with MLflow tracking, PSI drift detection and a RAG pipeline that writes business recommendations.",
    impact:
      "Predictions business users can explain and defend, with tracking and drift alerts that keep models trustworthy over time.",
    problem:
      "Business teams want predictions they can act on and defend. Black-box models without tracking, explanations or drift monitoring don’t survive contact with production.",
    approach: [
      "CSV upload, EDA, ColumnTransformer feature engineering and automatic problem-type detection.",
      "Cross-validated comparison of Logistic/Linear Regression, Random Forest, XGBoost, LightGBM and a PyTorch MLP, tuned with Optuna.",
      "SHAP explanations per prediction, MLflow experiment tracking and model loading for inference, PSI-based drift detection.",
      "RAG pipeline (FAISS + LangChain) turns model output into written business recommendations.",
    ],
    features: [
      "Typed FastAPI schemas and PostgreSQL via SQLAlchemy",
      "Dockerised stack: API, PostgreSQL, MLflow and frontend",
      "Structured logging and tests",
      "Vite + React frontend",
    ],
    stack: ["Python", "scikit-learn", "XGBoost", "LightGBM", "PyTorch", "Optuna", "SHAP", "MLflow", "LangChain", "FAISS", "FastAPI", "Docker"],
    pipeline: ["CSV", "EDA", "AutoML + Optuna", "SHAP", "MLflow", "Drift (PSI)"],
    github: "https://github.com/hammadfarooq-ai/Explainable-AI-Decision-Platform",
  },
  {
    slug: "drawing-to-bom",
    title: "Drawing to BOM",
    subtitle: "Engineering drawings to a verified bill of materials",
    category: "Agentic AI & LLMs",
    summary:
      "Extracts parts, dimensions and materials from drawing PDFs and links every value to the exact words it came from.",
    impact: "Reviewers check only the flagged fields, and can see the source of any value in one click.",
    problem: "Copying a parts list from a drawing is slow, and vision models are unreliable about where on the page they read a value.",
    approach: [
      "PyMuPDF gives every word on the page an ID and an exact position.",
      "The model returns each value with the word IDs it read, so it is never asked for coordinates.",
      "The backend checks that the value really appears in the cited text, and flags it if not.",
      "Rule-based checks catch blank revisions, zero quantities and mixed units.",
    ],
    features: ["Source link on every value", "Pass, warn and fail checks", "Audit log of human edits", "CSV and JSON export"],
    results: [
      { value: "54 / 54", label: "Values matched their cited source on two clean sample drawings" },
      { value: "67", label: "Automated tests" },
    ],
    stack: ["Python", "FastAPI", "PyMuPDF", "OpenAI Structured Outputs", "Tesseract", "JavaScript"],
    pipeline: ["Drawing PDF", "Word IDs", "Vision model", "Verify source", "Review"],
    status: "Demo, tested on synthetic sample drawings.",
    github: "https://github.com/hammadfarooq-ai/drawing-to-bom-demo",
  },
  {
    slug: "change-order-extraction",
    title: "Change-Order Extraction",
    subtitle: "Construction documents to validated, structured data",
    category: "Agentic AI & LLMs",
    summary:
      "Turns signed forms, emails and field notes into structured JSON with a confidence score and the exact source text for each field.",
    impact: "Contradictions and missing amounts are surfaced for a person to resolve, never silently filled in.",
    problem: "Change orders state the same fact in many ways, contradict themselves and leave amounts as “TBD”. Confident but wrong output is worse than none.",
    approach: [
      "A deterministic engine extracts fields, with an optional local or hosted LLM as a second reader.",
      "Conflicting values are kept and flagged. Missing ones stay empty.",
      "Business rules check the arithmetic and dates without changing source values.",
    ],
    features: ["Runs fully offline", "Evidence with page and position", "Explained confidence scores", "124 automated tests"],
    stack: ["Python", "FastAPI", "Pydantic", "PyMuPDF", "Streamlit", "Ollama"],
    pipeline: ["Document", "Parse", "Extract", "Validate", "Score", "JSON"],
    status: "Technical assessment, evaluated on 15 synthetic documents.",
    github: "https://github.com/hammadfarooq-ai/sledge-change-order-extraction",
  },
  {
    slug: "dentavoice",
    title: "DentaVoice",
    subtitle: "Voice AI receptionist for dental practices",
    category: "Agentic AI & LLMs",
    summary:
      "Answers patient questions from a curated knowledge base and takes appointment requests by voice, with every reply checked by code before it is spoken.",
    impact: "Front-desk staff get complete appointment requests in a dashboard, ready to follow up.",
    problem: "Reception staff repeat the same answers all day, but a voice assistant that improvises about treatment or bookings is a risk.",
    approach: [
      "Streams speech to text, retrieves from the practice’s own content, answers and speaks, and can be interrupted at any time.",
      "Code enforces a 20-word limit, validates details and owns the booking state. The model never has the last word.",
      "Emergency phrases get a fixed answer directing the caller to phone the office.",
    ],
    features: ["Interruptible voice", "Grounded answers", "Staff dashboard", "Requests, never false confirmations"],
    stack: ["Next.js", "TypeScript", "Whisper", "GPT-OSS", "PostgreSQL", "BM25"],
    pipeline: ["Speech", "Retrieve", "Answer", "Code checks", "Request saved"],
    status: "Working build, not yet used with real patients.",
    availability: "Private repository",
  },
  {
    slug: "parley",
    title: "Parley",
    subtitle: "AI meeting notes & cited Q&A across meetings",
    category: "Agentic AI & LLMs",
    summary:
      "Turns transcripts into notes, action items and highlights, with an “Ask” feature that answers questions across meetings and cites the exact transcript lines.",
    impact:
      "Decisions and action items from meetings become searchable, with answers that point to the exact transcript line.",
    problem:
      "Decisions and action items get lost in long meeting transcripts, and summaries without citations can’t be trusted when it matters.",
    approach: [
      "Ask is retrieval, then synthesis: Postgres full-text search ranks candidate meetings, a deterministic engine scores decisions, action items and transcript lines.",
      "Claude writes the final cited answer when an API key is configured.",
      "Transcript import pipeline for WebVTT, SRT and plain text.",
      "Every endpoint validated with zod, returning clear 400/404/422 errors.",
    ],
    features: [
      "Notes, action items, highlights and shareable clips",
      "Cross-meeting Q&A with line-level citations",
      "Unit and integration tests",
      "Deployed live on Vercel with Neon Postgres",
    ],
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Drizzle ORM", "zod", "Claude API", "Vercel"],
    pipeline: ["Transcript", "Import", "Full-text rank", "Score lines", "Cited answer"],
    live: "https://fathom-ai-clone-seven.vercel.app/",
  },
  {
    slug: "ai-data-analyst",
    title: "AI Data Analyst",
    subtitle: "Analytics assistant over customer data",
    category: "Agentic AI & LLMs",
    summary:
      "Automated EDA, model training and SHAP explanations, plus a dataset chatbot that stays inside a defined set of safe analytical intents.",
    impact:
      "Non-technical users ask plain-language questions about their data and get answers tied to the numbers — safely.",
    problem:
      "Analysts want to ask plain-language questions about a dataset, but free-form code execution by an LLM is unsafe and its answers drift away from the data.",
    approach: [
      "Assistant restricted to safe analytical intents — averages, totals, filtered counts and SHAP feature questions — instead of free-form execution.",
      "Structured JSON responses from a FastAPI backend keep answers tied to the data.",
      "Automated EDA, target detection, model training and PDF reports.",
    ],
    features: ["CSV upload & automated EDA", "Target detection and model training", "SHAP explanations", "PDF reports", "Docker Compose packaging"],
    stack: ["Python", "FastAPI", "Next.js", "scikit-learn", "XGBoost", "SHAP", "MySQL", "Docker"],
    pipeline: ["CSV", "EDA", "Train", "SHAP", "Safe-intent chat"],
    github: "https://github.com/hammadfarooq-ai/ai-data-analyst-saas",
  },
  {
    slug: "ai-voice-legal-intake",
    title: "AI Voice Legal Intake Assistant",
    subtitle: "End-to-end automated client intake for a law firm",
    category: "Agentic AI & LLMs",
    summary:
      "A router agent takes the call, passes it to one of five specialist intake agents, checks the details it collected, then saves them and notifies the legal team.",
    impact:
      "The firm no longer handles intake calls and data entry by hand.",
    problem: "A law firm’s staff were spending their time answering intake calls and re-typing case details into their systems.",
    approach: [
      "Live speech-to-text (Deepgram) and text-to-speech (ElevenLabs) around a GPT-4o conversation.",
      "Twilio call routing; extracted case details saved to PostgreSQL and reported through Flask APIs.",
      "A router agent sends each caller to a specialist for motor accidents, premises liability, employment, harassment or medical malpractice.",
      "An LLM normalises and validates the collected details, with an optional check against the call recording.",
      "If the database is unavailable, the record is held and saved later, so a call is not lost.",
      "Automatic email and CRM handoffs at the end of each call, and live transfer to an attorney or reception.",
    ],
    features: ["Real-time voice conversation", "Structured case-detail extraction", "CRM and email handoff", "Reporting APIs"],
    stack: ["Python", "LiveKit Agents", "GPT-4o", "LangChain", "Deepgram", "ElevenLabs", "Twilio", "PostgreSQL", "Flask"],
    pipeline: ["Call", "Router agent", "Intake agent", "Validate", "CRM handoff"],
    caseStudy: {
      industry: "Law firm",
      before: "Staff handled intake calls and entered the case details by hand.",
      transformation: "Calls are answered, routed and written up automatically. The legal team starts from a structured summary.",
      evidence: [
        { value: "5", label: "Case types, each with its own intake agent" },
        { value: "Live", label: "Transfer to an attorney or reception" },
      ],
      note: "Call volumes and hours saved have not been documented, so none are quoted.",
    },
    availability: "Client project · code not public",
  },
  {
    slug: "northern-news-monitor",
    title: "Northern News Monitor",
    subtitle: "Scheduled multi-source hazard & weather data pipeline",
    category: "Data Engineering",
    summary:
      "Collects weather and hazard news for Pakistan’s northern areas from Google News, ~12 English and Urdu feeds, NDMA/PDMA/PMD advisories and Open-Meteo forecasts for 16 locations.",
    impact:
      "One clean, de-duplicated daily record of hazard news and forecasts instead of a dozen scattered sources.",
    problem: "Hazard information for northern Pakistan is scattered across many sources and languages, with no single, de-duplicated daily record.",
    approach: [
      "Scheduled n8n workflow triggers an API-key-protected FastAPI endpoint.",
      "Filters and de-duplicates items, stores them in PostgreSQL and writes a daily CSV.",
      "Retries failed fetches, runs migrations on start and runs in a non-root Docker container.",
      "Secrets redacted from logs, official APIs only, documented data-minimisation rules.",
    ],
    features: ["16 forecast locations", "English & Urdu sources", "pytest + ruff", "Daily CSV export"],
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker", "n8n", "pytest"],
    pipeline: ["n8n schedule", "Fetch sources", "Filter", "De-duplicate", "PostgreSQL"],
    availability: "Private repository",
  },
  {
    slug: "ai-fraud-detection",
    title: "AI Fraud Detection System",
    subtitle: "Fraud detection on heavily imbalanced transactions",
    category: "Machine Learning",
    summary:
      "Fraud under 1% of cases, handled with SMOTE and compared across supervised models and an unsupervised Isolation Forest — chosen recall-first and served in real time.",
    impact:
      "Built for the expensive mistake: models chosen to miss as few fraud cases as possible on rare-event data.",
    problem: "When fraud is under 1% of transactions, accuracy is meaningless; the cost of a missed fraud case dominates.",
    approach: [
      "SMOTE for class imbalance.",
      "Compared Logistic Regression, Random Forest and an unsupervised Isolation Forest for previously unseen fraud patterns.",
      "Model selection on recall first, tracking precision, ROC-AUC and precision-recall curves.",
    ],
    features: ["Real-time predictions in Streamlit", "Precision-recall analysis", "Unsupervised anomaly detection"],
    stack: ["Python", "scikit-learn", "imbalanced-learn", "Streamlit"],
    pipeline: ["Transactions", "SMOTE", "Models", "Recall-first", "Streamlit"],
    github: "https://github.com/hammadfarooq-ai/AI-Fraud-Detection-System",
  },
  {
    slug: "demand-scoring-engine",
    title: "Demand Scoring Engine",
    subtitle: "Real estate SaaS analytics platform",
    category: "Machine Learning",
    summary:
      "Brought 14,000+ property records into one analytics platform and ranked properties by expected demand for an executive dashboard.",
    impact:
      "Leadership sees where demand is across 14,000+ properties in one executive dashboard.",
    problem: "Property, supply and lead data lived in separate places, so leadership had no single view of where demand was.",
    approach: [
      "Unified 14,000+ property records with automated processing.",
      "Demand-scoring model on features from listings, supply and lead activity.",
      "Scores served through a FastAPI endpoint; lead reports feed the executive dashboard.",
    ],
    features: ["Automated data processing", "Demand ranking", "Executive lead reports"],
    results: [{ value: "14,000+", label: "Property records unified" }],
    stack: ["Python", "FastAPI", "PostgreSQL", "AI Agents"],
    pipeline: ["Listings", "Supply", "Leads", "Score", "Dashboard"],
    caseStudy: {
      industry: "Real estate",
      before: "Listings, supply and lead activity sat in separate places, so nobody could see demand across the portfolio.",
      transformation: "One platform ranks properties by expected demand, and leadership works from the same dashboard.",
      evidence: [
        { value: "14,000+", label: "Property records unified" },
        { value: "3", label: "Data sources behind each score" },
      ],
      note: "Effect on lettings or revenue has not been documented.",
    },
    availability: "Client project · code not public",
  },
  {
    slug: "langchain-ai-chatbot-lab",
    title: "RAG + Agents Chatbot Lab",
    subtitle: "OpenAI and local Ollama models behind one API",
    category: "Agentic AI & LLMs",
    summary:
      "Q&A chatbots that switch between OpenAI and local open-source models via Ollama, with agents that choose between retrieval tools for multi-step questions.",
    impact:
      "Compare closed and open-source models — and keep sensitive data on local models — without rewriting the app.",
    problem: "Teams want to compare closed and open-source models, and keep sensitive data on local models, without rewriting their app.",
    approach: [
      "Chatbots served through FastAPI with LangServe, switching between OpenAI and Ollama models.",
      "Multi-source RAG chatbot with agents that pick between retrieval tools.",
      "JSON-structured responses (question, context, answer) with SentenceTransformer and CLIP embeddings for multimodal input.",
    ],
    features: ["Model switching", "Tool-choosing agents", "Multimodal embeddings"],
    stack: ["Python", "LangChain", "LangServe", "FastAPI", "Ollama", "FAISS", "Chroma"],
    pipeline: ["Query", "Agent", "Retriever tools", "OpenAI / Ollama", "JSON answer"],
    github: "https://github.com/hammadfarooq-ai/LangChain-AI-Chatbot-Lab",
  },
  {
    slug: "realtime-vision-monitor",
    title: "Realtime Vision Monitor",
    subtitle: "AI camera analytics with YOLO",
    category: "Computer Vision",
    summary:
      "Reads live RTSP camera streams, runs YOLO person and vehicle detection, and stores counts behind a REST API.",
    impact:
      "People and vehicle counts from cameras a site already owns, behind a simple API.",
    problem: "Sites with existing cameras want people and vehicle counts without buying a proprietary analytics system.",
    approach: [
      "YOLO detection on live RTSP streams; counts stored in SQLite or PostgreSQL.",
      "REST API for latest counts, totals and health.",
      "Docker Compose deployment, background reconnection and a view-only camera account instead of admin access.",
    ],
    features: ["Person & vehicle detection", "REST API", "Resilient stream reconnection"],
    stack: ["Python", "YOLO", "OpenCV", "PostgreSQL", "Docker"],
    pipeline: ["RTSP", "YOLO", "Count", "Store", "REST API"],
    github: "https://github.com/hammadfarooq-ai/realtime-vision-monitor",
  },
  {
    slug: "satellite-image-classification",
    title: "Satellite Image Classification",
    subtitle: "Agricultural land detection with CNNs & Vision Transformers",
    category: "Computer Vision",
    summary:
      "Deep learning classifiers that separate agricultural from non-agricultural land, comparing Keras and PyTorch CNNs with hybrid CNN + ViT models.",
    impact:
      "Training pipelines that scale to large satellite image sets for mapping agricultural land.",
    problem: "Mapping agricultural land from satellite imagery at scale needs models that train efficiently on large image sets.",
    approach: [
      "CNNs in Keras and PyTorch compared with hybrid CNN + Vision Transformer models.",
      "Memory-efficient, generator-based data loaders and custom augmentation.",
      "Built-in vs. custom loaders compared in both frameworks for scalable training.",
    ],
    features: ["Framework comparison", "Custom loaders", "Hybrid CNN-ViT"],
    stack: ["Python", "PyTorch", "TensorFlow/Keras", "CNNs", "Vision Transformers"],
    pipeline: ["Imagery", "Loader", "Augment", "CNN / ViT", "Classify"],
    github: "https://github.com/hammadfarooq-ai/AI-Capstone-Satellite-Classification",
  },
  {
    slug: "pakistan-ecommerce-price-tracker",
    title: "Pakistan E-commerce Price Tracker",
    subtitle: "Multi-source data pipeline across 16 online stores",
    category: "Data Engineering",
    summary:
      "Pulled 358,873 listings (159,270 products) from 16 stores into one schema with 32 categories and 1,931 brands, plus append-only price history.",
    impact:
      "Comparable prices across 16 stores, with weekly history that shows real trends.",
    problem: "Prices across Pakistani e-commerce sites can’t be compared because every store structures its catalogue differently.",
    approach: [
      "Repeatable pipeline that parses, tags and normalises listings into a single schema.",
      "Append-only price history so weekly re-runs build real trends.",
      "Data dictionary, automated quality report, unchanged raw extracts and per-run logs.",
    ],
    features: ["16 stores", "32 categories", "1,931 brands", "Quality reports"],
    results: [
      { value: "358,873", label: "Listings collected" },
      { value: "159,270", label: "Unique products" },
    ],
    stack: ["Python", "SQL", "SQLite", "Pandas", "Parquet"],
    pipeline: ["16 stores", "Parse", "Normalise", "Quality report", "Price history"],
    github: "https://github.com/hammadfarooq-ai/pakistan-ecommerce-price-tracker",
  },
  {
    slug: "vehicle-speed-estimation",
    title: "Vehicle Speed Estimation",
    subtitle: "Real-world speed from video with YOLOv8",
    category: "Computer Vision",
    summary:
      "Detects and tracks vehicles across frames and converts pixel movement into km/h using a calibrated metres-per-pixel factor and the frame rate.",
    impact:
      "Physical speed measurements from ordinary video, without radar hardware.",
    problem: "Measuring vehicle speed usually needs radar hardware; a calibrated camera can provide the same physical measurement.",
    approach: [
      "YOLOv8 detection and multi-frame tracking with OpenCV.",
      "Pixel displacement converted to real-world speed using calibration and frame rate.",
    ],
    features: ["Detection & tracking", "Calibrated speed in km/h"],
    stack: ["Python", "YOLOv8", "OpenCV"],
    pipeline: ["Video", "YOLOv8", "Track", "Calibrate", "km/h"],
    github: "https://github.com/hammadfarooq-ai/speed_estimation_yolo",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
/** Business systems with a before and after. */
export const clientProjects = projects.filter((p) => p.caseStudy);
export const otherProjects = projects.filter((p) => !p.featured && !p.caseStudy);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
