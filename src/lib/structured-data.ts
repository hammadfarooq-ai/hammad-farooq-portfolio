import { site, socials } from "@/content/site";
import { experience, education } from "@/content/experience";
import { certificates } from "@/content/credentials";
import type { Project } from "@/content/projects";

export function personJsonLd() {
  const current = experience.find((r) => !r.end);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    alternateName: site.fullName,
    url: site.url,
    image: `${site.url}/opengraph-image`,
    email: `mailto:${site.email}`,
    jobTitle: site.roles.join(", "),
    description: site.description,
    address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
    worksFor: current ? { "@type": "Organization", name: current.company } : undefined,
    alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.institution })),
    sameAs: socials.map((s) => s.href),
    knowsAbout: [
      "Data Science",
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Agentic AI",
      "Multi-agent Systems",
      "AI Safety",
      "AI Alignment",
      "LLM Evaluation",
      "Artificial General Intelligence",
      "Natural Language Processing",
      "Time-series Forecasting",
      "MLOps",
    ],
    hasCredential: certificates.slice(0, 10).map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.title,
      credentialCategory: c.kind,
      recognizedBy: { "@type": "Organization", name: c.issuer },
      ...(c.verifyUrl ? { url: c.verifyUrl } : {}),
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: `${site.name} — Portfolio`,
    author: { "@id": `${site.url}/#person` },
    inLanguage: "en",
  };
}

export function projectJsonLd(p: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: p.title,
    description: p.summary,
    url: `${site.url}/projects/${p.slug}/`,
    ...(p.github ? { codeRepository: p.github } : {}),
    programmingLanguage: p.stack.filter((s) => ["Python", "TypeScript", "SQL"].includes(s)),
    keywords: p.stack.join(", "),
    author: { "@id": `${site.url}/#person` },
  };
}
