import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { shareImage, site } from "@/content/site";
import { projectJsonLd } from "@/lib/structured-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProjectDiagram } from "@/components/project-diagram";
import { ProjectLinks } from "@/components/project-links";
import { Reveal } from "@/components/reveal";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.title} — ${p.subtitle}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}/` },
    openGraph: { type: "article", title, description: p.summary, url: `/projects/${p.slug}/`, images: [shareImage] },
    twitter: { card: "summary_large_image", title, description: p.summary, images: [shareImage] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${site.url}/#work` },
      { "@type": "ListItem", position: 3, name: project.title, item: `${site.url}/projects/${project.slug}/` },
    ],
  };

  return (
    <>
      <SiteHeader home={false} />
      <main id="main" tabIndex={-1} className="outline-none">
        <article className="pt-24 md:pt-28">
          <div className="shell">
            <nav aria-label="Breadcrumb">
              <Link href="/#work" className="group inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-fg">
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden /> All projects
              </Link>
            </nav>

            <header className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-9">
                <p className="flex items-center gap-3 text-[0.82rem] text-muted">
                  <span className="font-mono text-xs text-accent">Case study</span>
                  <span aria-hidden className="h-px w-6 bg-line-strong" />
                  {project.category}
                </p>
                <h1 className="display mt-6 text-[clamp(2.6rem,6vw,5rem)] text-fg">{project.title}</h1>
                <p className="mt-5 max-w-3xl text-[1.2rem] font-medium text-fg-2 md:text-[1.45rem]">{project.subtitle}</p>
                {project.status && <p className="mt-3 text-[0.95rem] text-muted">{project.status}</p>}
              </div>
              <div className="lg:col-span-3 lg:justify-self-end">
                <ProjectLinks project={project} />
              </div>
            </header>

            <Reveal className="mt-10 overflow-hidden rounded-[1.75rem] border border-line bg-surface-2 shadow-[var(--shadow-lift)]">
              <ProjectDiagram project={project} index={index} className="aspect-[16/10] w-full md:aspect-[16/8]" />
            </Reveal>

            {project.results && !project.caseStudy && (
              <dl className="mt-12 grid grid-cols-2 border-y border-line md:grid-cols-4">
                {project.results.map((r, i) => (
                  <div
                    key={r.label}
                    className={`py-7 ${i % 2 ? "border-l border-line pl-6" : "pr-6"} md:border-l md:border-line md:px-6 md:first:border-l-0 md:first:pl-0`}
                  >
                    <dt className="sr-only">{r.label}</dt>
                    <dd className="display text-[clamp(2.4rem,4.5vw,3.6rem)] text-fg">{r.value}</dd>
                    <dd className="mt-2 text-sm text-muted">{r.label}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-14 grid gap-12 pb-16 md:mt-16 lg:grid-cols-12">
              <aside className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <p className="label mb-4">Stack</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {project.stack.map((s) => (
                      <li key={s} className="tag">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <p className="label mb-4 mt-10">Pipeline</p>
                  <ol className="border-t border-line">
                    {project.pipeline.map((s, i) => (
                      <li key={s} className="flex items-center gap-3 border-b border-line py-2.5 text-[0.92rem] text-fg-2">
                        <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
              </aside>

              <div className="space-y-12 lg:col-span-8">
                <Reveal>
                  <blockquote className="border-l-2 border-accent pl-6 md:pl-8">
                    <h2 className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-accent">{project.caseStudy ? "Business transformation" : "Why it matters"}</h2>
                    <p className="mt-4 font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-medium leading-[1.15] tracking-[-0.03em] text-fg">
                      {project.caseStudy?.transformation ?? project.impact}
                    </p>
                  </blockquote>
                </Reveal>

                <Reveal>
                  <h2 className="label mb-5">{project.caseStudy ? "Business challenge" : "The problem"}</h2>
                  <p className="text-[1.3rem] leading-[1.5] text-fg-2 md:text-[1.5rem]">{project.problem}</p>
                </Reveal>

                {project.caseStudy && (
                  <>
                    <Reveal>
                      <h2 className="label mb-5">Previous situation</h2>
                      <p className="text-[1.08rem] leading-relaxed text-fg-2">{project.caseStudy.before}</p>
                    </Reveal>
                    <Reveal>
                      <h2 className="label mb-5">My solution</h2>
                      <p className="text-[1.08rem] leading-relaxed text-fg-2">{project.summary}</p>
                    </Reveal>
                  </>
                )}

                <Reveal>
                  <h2 className="label mb-6">{project.caseStudy ? "Implementation" : "Technical approach"}</h2>
                  <ol className="border-t border-line">
                    {project.approach.map((a, i) => (
                      <li key={a} className="grid grid-cols-[3rem_1fr] border-b border-line py-5 text-[1.05rem] leading-relaxed text-fg-2">
                        <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                        {a}
                      </li>
                    ))}
                  </ol>
                </Reveal>

                {project.caseStudy && (
                  <Reveal>
                    <h2 className="label mb-5">What is documented</h2>
                    <dl className="grid gap-6 border-y border-line py-6 sm:grid-cols-2">
                      {project.caseStudy.evidence.map((e) => (
                        <div key={e.label} className="flex flex-col-reverse justify-end">
                          <dt className="mt-1 text-[0.9rem] text-muted">{e.label}</dt>
                          <dd className="display text-[2.4rem] text-fg">{e.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{project.caseStudy.note}</p>
                  </Reveal>
                )}

                <Reveal>
                  <h2 className="label mb-6">Key features</h2>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {project.features.map((f) => (
                      <li key={f} className="panel p-5 text-[0.98rem] leading-relaxed text-fg-2">
                        {f}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </div>

          <div className="shell pb-14">
            <div className="panel flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-10">
              <div>
                <p className="display text-[clamp(1.9rem,3.4vw,3rem)] text-fg">
                  Need something <span className="serif-accent text-accent">like this?</span>
                </p>
                <p className="mt-3 text-muted">I build similar systems for clients, and I’m open to remote roles.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/#contact" className="btn btn-primary">
                  Discuss your project
                </Link>
                <a href={site.resume.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  View résumé
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-line">
            <Link href={`/projects/${next.slug}`} className="group shell flex items-center justify-between gap-6 py-12 md:py-14">
              <span>
                <span className="label block">Next case study</span>
                <span className="display mt-4 block text-[clamp(2rem,4.5vw,3.75rem)] text-fg transition-colors group-hover:text-accent">
                  {next.title}
                </span>
              </span>
              <ArrowRight className="size-9 shrink-0 text-faint transition-all group-hover:translate-x-2 group-hover:text-accent" aria-hidden />
            </Link>
          </div>
        </article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([projectJsonLd(project), breadcrumbs]) }}
        />
      </main>
      <SiteFooter home={false} />
    </>
  );
}
