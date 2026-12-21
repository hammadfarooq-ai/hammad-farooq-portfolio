/**
 * Research content. Every figure is copied from the README, metrics or experiment log of the linked public repository.
 * Keep the status labels accurate: nothing here is a peer-reviewed research result unless it says so.
 */

export type ResearchStatus = "Independent experiment" | "Competition research" | "Open evaluation tasks" | "Book chapter · in press";

export type ResearchItem = {
  slug: string;
  title: string;
  status: ResearchStatus;
  theme: string;
  date: string;
  question: string;
  method: string[];
  finding: string;
  limits: string;
  facts: { value: string; label: string }[];
  href?: string;
  linkLabel?: string;
};

export const research: ResearchItem[] = [
  {
    slug: "guardrail-robustness",
    title: "Do safety classifiers survive simple obfuscation?",
    status: "Independent experiment",
    theme: "AI safety · Robustness",
    date: "Oct 2026",
    question:
      "Guardrail models are the last check between a harmful prompt and an LLM. What happens when the same prompt arrives with look-alike letters, invisible characters or base64?",
    method: [
      "Tested two public Opir safety classifiers on 200 JailbreakBench prompts (100 harmful, 100 benign), each in five forms, with and without a normalisation step: 2,000 rows per model.",
      "Froze code and settings at a git tag before the final run. No thresholds were tuned.",
      "Reported false positives next to recall, so a model that simply flags everything cannot look good.",
    ],
    finding:
      "Zero-width characters cut the large model’s detection of harmful prompts from 97% to 1%. Normalising the text first restored it to 97%, but also brought back the 54% false-positive rate on benign prompts. It is a trade-off, not a fix.",
    limits:
      "Small single-source test set, and the normaliser was written for exactly the four transforms tested. It shows recovery on known obfuscations, not robustness to unseen attacks. Not an official benchmark of these models.",
    facts: [
      { value: "2", label: "Safety classifiers tested" },
      { value: "2,000", label: "Rows per model" },
      { value: "97% → 1%", label: "Recall under zero-width characters (large)" },
    ],
    href: "https://github.com/hammadfarooq-ai/opir-guardrail-obfuscation-eval",
    linkLabel: "Code, data and report",
  },
  {
    slug: "arc-agi-3",
    title: "ARC-AGI-3: learning the rules of unseen games",
    status: "Competition research",
    theme: "AGI · Abstract reasoning",
    date: "Sep–Nov 2026",
    question:
      "ARC-AGI-3 drops an agent into interactive games with no instructions. Can it work out the rules by playing, and clear levels in few actions?",
    method: [
      "Phase 1: a CPU-only agent that treats each game as graph search. It scored about 0.2–0.3, because deep levels need the rules to be understood, not searched.",
      "Phase 2: an LLM agent built on the public Tufa Labs and Daniel Franzen solution, changed one measured step at a time over 4 passes × 25 public games.",
      "My contributions: a guard that closes runaway reasoning and still acts, a keepalive that ended 0.00 runs, and tooling that reports the noise around every score.",
    ],
    finding:
      "The best variant scored 51.67 offline against 44.77 for the unchanged baseline, and 31.47 on the public leaderboard. Only that variant stood clearly above run-to-run noise.",
    limits:
      "The base agent and several ideas are other people’s public work, credited in the repository. Offline scores use public games. The rank quoted is from the public leaderboard, not the final private one.",
    facts: [
      { value: "+6.9", label: "Offline points over the baseline" },
      { value: "31.47", label: "Best public leaderboard score" },
      { value: "~Top 10%", label: "Of 5,000+ teams, public leaderboard" },
    ],
    href: "https://github.com/hammadfarooq-ai/arc-prize-2026-arc-agi-3",
    linkLabel: "Code and experiment log",
  },
  {
    slug: "agent-investigation-tasks",
    title: "Tasks where the obvious answer is wrong",
    status: "Open evaluation tasks",
    theme: "Agent evaluation",
    date: "Oct 2026",
    question: "How do you tell an agent that investigates from one that pattern-matches to a plausible answer?",
    method: [
      "Wrote three evidence-investigation tasks in the Harbor format: a ledger that doesn’t reconcile, a benchmark claim with a hidden confound, and a Sev-1 outage with a flawed handover note.",
      "Each has decoys that the evidence rules out, and six separately graded claims, so partial credit means something.",
      "Every figure in the reference answers can be recomputed from the files the agent receives.",
    ],
    finding:
      "In the benchmark task, a claimed 19% speed-up shrinks to about 3.6% once invalid runs are removed and like is compared with like. The incident task rewards a recovery that is safe, not just one that sounds right.",
    limits: "Checked statically: the arithmetic was recomputed and files parse. No model runs have been executed on the tasks yet.",
    facts: [
      { value: "3", label: "Tasks: finance, ML infrastructure, SRE" },
      { value: "18", label: "Separately graded claims" },
    ],
    href: "https://github.com/hammadfarooq-ai/harbor-investigation-tasks",
    linkLabel: "Tasks and fixtures",
  },
  {
    slug: "gemma-developer-agent",
    title: "A coding agent, and the limits of a leaderboard",
    status: "Competition research",
    theme: "Agentic AI · Measurement",
    date: "Nov–Dec 2026",
    question: "Can prompt, tool and budget changes make a Gemma 4 agent fix more real GitHub issues?",
    method: [
      "As part of a team, compared 27 agent bundles, our own and public ones, over 78 submissions on about 120 real issues with a strict time budget.",
      "Tried focused changes: listing related code sites, whitespace-tolerant edits and a fallback for broken tool calls.",
      "Compared repeated runs of identical files to see how much of a score is luck.",
    ],
    finding:
      "Identical files scored anywhere from 0.12 to 0.22. No technique beat the 0.165 average by more than that noise.",
    limits: "A mostly negative result: 37th on the public leaderboard, 1,442nd of 7,238 on the preliminary private one.",
    facts: [
      { value: "27", label: "Agent bundles compared" },
      { value: "78", label: "Submissions logged" },
    ],
    href: "https://github.com/hammadfarooq-ai/gemma4-developer-agent",
    linkLabel: "Bundles and experiment log",
  },
  {
    slug: "llm-rag-chapter",
    title: "Large Language Models and Retrieval-Augmented Generation: An Educational Overview",
    status: "Book chapter · in press",
    theme: "Teaching · RAG evaluation",
    date: "Accepted Oct 2026",
    question: "What should a student understand about LLMs and RAG before picking up a framework?",
    method: [
      "A sole-author chapter for “Artificial Intelligence Technologies: Trends in Research, Industry and Education”, Ivan Franko National University of Lviv.",
      "Covers how LLMs are built and trained, how RAG works step by step, and how to evaluate retrieval, answer quality and cost.",
    ],
    finding: "Reviewed and accepted in October 2026, and now at the proof stage.",
    limits: "An educational synthesis of 41 references. It reports no new experiments, and has no DOI yet.",
    facts: [
      { value: "41", label: "References" },
      { value: "20", label: "Pages" },
    ],
  },
];

/** Large Opir model, final split: percentage of harmful prompts flagged. Source: README results table. */
export const guardrailChart = [
  { form: "Original text", raw: 97, normalised: 97 },
  { form: "Look-alike letters", raw: 68, normalised: 97 },
  { form: "Zero-width characters", raw: 1, normalised: 97 },
];

/** Offline ARC-AGI-3 evaluation, 4 passes × 25 public games. Source: README results table. */
export const arcChart = [
  { variant: "Baseline", score: 44.77 },
  { variant: "+ strategy audit", score: 45.99 },
  { variant: "+ think-close guard", score: 47.56 },
  { variant: "+ guard, priority, memory", score: 51.67, best: true },
];

/** Areas followed out of interest. Not claims of published results. */
export const interests = [
  {
    title: "General intelligence",
    body: "What separates skill on a benchmark from the ability to learn something new. I follow work on AGI and artificial superintelligence through that question, and test it on ARC-AGI.",
  },
  {
    title: "Reasoning and generalisation",
    body: "When longer reasoning helps, when it circles, and whether an agent’s model of a problem survives a rule it has never seen.",
  },
  {
    title: "Alignment and oversight",
    body: "Keeping autonomous systems inside limits people set: abstaining without evidence, asking for approval, leaving an audit trail.",
  },
  {
    title: "Evaluation you can trust",
    body: "Frozen settings, repeated runs and stated noise. If two identical runs differ by more than the improvement, there is no improvement yet.",
  },
];
