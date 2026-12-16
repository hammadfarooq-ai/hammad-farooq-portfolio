import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, otherProjects, projects } from "@/content/projects";
import { ProjectDiagram } from "./project-diagram";
import { ProjectIndex } from "./project-index";
import { ProjectLinks } from "./project-links";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative border-t border-line section">
      <div className="shell">
        <SectionHead
          num="03"
          label="Selected work"
          id="work-title"
          title={
            <>
              Case studies, <span className="serif-accent text-accent">not mock-ups.</span>
            </>
          }
          intro="Real systems, explained by the problem they solve and the value they create. Every figure comes from the project itself."
          aside={<p className="text-sm text-muted">{projects.length} projects · {featuredProjects.length} featured</p>}
        />

        <ul className="mt-10 grid gap-x-8 gap-y-14 md:mt-14 lg:grid-cols-2">
          {featuredProjects.map((p, i) => {
            const idx = projects.findIndex((x) => x.slug === p.slug);
            return (
              <li key={p.slug} className="list-none">
                <Reveal delay={(i % 2) * 0.08} className="flex h-full flex-col">
                  <article aria-labelledby={`case-${p.slug}`} className="flex h-full flex-col">
                    <Link
                      href={`/projects/${p.slug}`}
                      aria-label={`Read the ${p.title} case study`}
                      className="group relative block overflow-hidden rounded-[1.5rem] border border-line bg-surface-2 shadow-[var(--shadow-card)] transition-shadow duration-700 hover:shadow-[var(--shadow-lift)]"
                    >
                      <ProjectDiagram
                        project={p}
                        index={idx}
                        className="aspect-[16/10] w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.025]"
                      />
                      <span className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-fg text-bg opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                        <ArrowUpRight className="size-5" aria-hidden />
                      </span>
                    </Link>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                      <p className="flex items-center gap-3 text-[0.82rem] text-muted">
                        <span className="font-mono text-xs text-accent">Case {String(i + 1).padStart(2, "0")}</span>
                        <span aria-hidden className="h-px w-6 bg-line-strong" />
                        {p.category}
                      </p>
                      <ProjectLinks project={p} size="sm" />
                    </div>

                    <h3 id={`case-${p.slug}`} className="display mt-5 text-[clamp(2.1rem,3.6vw,3.2rem)] text-fg">
                      <Link href={`/projects/${p.slug}`} className="transition-colors hover:text-accent">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[1.05rem] font-medium text-fg-2">{p.subtitle}</p>
                    <p className="mt-4 border-l-2 border-accent pl-4 text-[0.98rem] leading-relaxed text-muted">
                      <span className="sr-only">Business value: </span>
                      {p.impact}
                    </p>

                    {p.results && (
                      <dl className="mt-6 grid grid-cols-2 gap-x-6 border-t border-line pt-5">
                        {p.results.slice(0, 2).map((r) => (
                          <div key={r.label}>
                            <dt className="sr-only">{r.label}</dt>
                            <dd className="font-display text-[1.8rem] font-semibold leading-none tracking-[-0.04em] text-fg">{r.value}</dd>
                            <dd className="mt-1.5 text-[0.8rem] leading-snug text-muted">{r.label}</dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    <Link
                      href={`/projects/${p.slug}`}
                      className="group mt-auto inline-flex items-center gap-2 self-start pt-7 text-[0.95rem] font-semibold text-fg"
                    >
                      <span className="link-line">Read the case study</span>
                      <ArrowUpRight className="size-4 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <ProjectIndex projects={otherProjects} />
      </div>
    </section>
  );
}
