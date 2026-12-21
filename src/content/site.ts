/**
 * Single source of truth for identity, contact details and links.
 * All values come from Hammad's latest resumes (Nov 2026) or links he supplied.
 */

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hammadfarooq.net";

export const site = {
  url: rawSiteUrl.replace(/\/$/, ""),
  name: "Hammad Farooq",
  fullName: "Muhammad Hammad Farooq",
  role: "AI/ML Engineer & Data Scientist",
  tagline: "Agentic AI, LLM systems and data science, with independent research into reasoning and AI safety.",
  roles: ["AI/ML Engineer", "Agentic AI Engineer", "Data Scientist"],
  title: "Hammad Farooq | AI/ML Engineer, Agentic AI & AGI Research",
  description:
    "AI/ML engineer building LLM agents, multi-agent and RAG systems for businesses, with independent research in AI safety, LLM evaluation and ARC-AGI.",
  location: "Lahore, Pakistan",
  availability: "Open to remote roles, consulting & research collaborations",
  email: "info@hammadfarooq.net",
  phone: "+92 371 7530970",
  phoneHref: "tel:+923717530970",
  /** Résumé hosted on Google Drive (opens in a new tab, where it can be viewed or downloaded). */
  resume: {
    href: "https://drive.google.com/file/d/163ZjV9dKPvaibZKqom6O3XdLosNtZ5cv/view?usp=drive_link",
    updated: "November 2026",
  },
  links: {
    linkedin: "https://www.linkedin.com/in/hammadfarooq-ai/",
    github: "https://github.com/hammadfarooq-ai",
    kaggle: "https://www.kaggle.com/malikhammadfarooq",
    upwork: "https://upwork.com/freelancers/hammadfarooq",
    calendly: "https://calendly.com/hammadfarooq470/30min",
    whatsapp: "https://wa.me/923717530970",
    previousPortfolio: "https://malikhammad.lovable.app/",
  },
} as const;

/** Share card for pages that set their own Open Graph tags (those replace the inherited image). */
export const shareImage = {
  url: "/opengraph-image/",
  width: 1200,
  height: 630,
  alt: "Hammad Farooq, AI/ML Engineer: agentic AI, LLM systems and AI safety evaluation",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Impact", href: "#impact" },
  { label: "Work", href: "#work" },
  { label: "Research", href: "#research" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Credentials", href: "#credentials" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
] as const;

/** Subjects suggested in the contact form; CTAs can prefill one with data-topic. */
export const contactTopics = ["Remote role", "Freelance project", "AI consulting", "Research collaboration"] as const;

export type SocialKey = "linkedin" | "github" | "kaggle" | "upwork";

export const socials: { key: SocialKey; label: string; href: string; handle: string }[] = [
  { key: "linkedin", label: "LinkedIn", href: site.links.linkedin, handle: "in/hammadfarooq-ai" },
  { key: "github", label: "GitHub", href: site.links.github, handle: "hammadfarooq-ai" },
  { key: "kaggle", label: "Kaggle", href: site.links.kaggle, handle: "malikhammadfarooq" },
  { key: "upwork", label: "Upwork", href: site.links.upwork, handle: "hammadfarooq" },
];
