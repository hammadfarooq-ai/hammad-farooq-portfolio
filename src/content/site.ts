/**
 * Single source of truth for identity, contact details and links.
 * All values come from Hammad's latest resumes (Nov 2026) or links he supplied.
 */

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hammadfarooq.net";

export const site = {
  url: rawSiteUrl.replace(/\/$/, ""),
  name: "Hammad Farooq",
  fullName: "Muhammad Hammad Farooq",
  role: "Data Scientist & AI/ML Engineer",
  tagline: "Production AI, machine learning and data science — for remote teams and growing businesses.",
  roles: ["Data Scientist", "AI/ML Engineer", "Generative AI Specialist"],
  title: "Hammad Farooq | Data Scientist, AI/ML & Generative AI Engineer",
  description:
    "Hammad Farooq is a Data Scientist and AI/ML Engineer available for remote roles and freelance projects. He builds production RAG systems, LLM agents, predictive models and analytics for international clients in finance, real estate, legal-tech and healthcare.",
  location: "Lahore, Pakistan",
  availability: "Open to remote roles & freelance projects",
  email: "info@hammadfarooq.net",
  phone: "+92 342 1487523",
  phoneHref: "tel:+923421487523",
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
    previousPortfolio: "https://malikhammad.lovable.app/",
  },
} as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#expertise" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
] as const;

/** Topics a visitor can pick in the contact form; CTAs can preselect one with data-topic. */
export const contactTopics = ["Remote role", "Freelance project", "AI/ML solution", "Technical consulting"] as const;
export type ContactTopic = (typeof contactTopics)[number];

export type SocialKey = "linkedin" | "github" | "kaggle" | "upwork";

export const socials: { key: SocialKey; label: string; href: string; handle: string }[] = [
  { key: "linkedin", label: "LinkedIn", href: site.links.linkedin, handle: "in/hammadfarooq-ai" },
  { key: "github", label: "GitHub", href: site.links.github, handle: "hammadfarooq-ai" },
  { key: "kaggle", label: "Kaggle", href: site.links.kaggle, handle: "malikhammadfarooq" },
  { key: "upwork", label: "Upwork", href: site.links.upwork, handle: "hammadfarooq" },
];
