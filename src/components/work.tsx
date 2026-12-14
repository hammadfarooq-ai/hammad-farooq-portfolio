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
    <section id="work" aria-labelledby="work-title" className="relative border-t border-line py-28 md:py-40">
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

        <div className="mt-16 md:mt-24">
          {featuredProjects.map((p, i) => {
            const idx = projects.findIndex((x) => x.slug === p.slug);
            const flip = i % 2 === 1;
            return (
              <article key={p.slug} aria-labelledby={`case-${p.slug}`} className="border-t border-line py-14 md:py-20">
                <Reveal className="flex flex-wrap items-center justify-between gap-4">
                  <p className="flex items-center gap-3 text-[0.82rem] text-muted">
                    <span className="font-mono text-xs text-accent">Case {String(i + 1).padStart(2, "0")}</span>
                    <span aria-hidden className="h-px w-6 bg-line-strong" />
                    {p.category}
                  </p>
                  <ProjectLinks project={p} size="sm" />
                </Reveal>

                <Reveal>
                  <h3 id={`case-${p.slug}`} className="display mt-7 text-[clamp(2.6rem,6.6vw,6.2rem)] text-fg">
                    <Link href={`/projects/${p.slug}`} className="transition-colors hover:text-accent">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-4 max-w-3xl text-[1.15rem] font-medium text-fg-2 md:text-[1.3rem]">{p.subtitle}</p>
                </Reveal>

                <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
                  <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                    <Link
                      href={`/projects/${p.slug}`}
                      aria-label={`Read the ${p.title} case study`}
                      className="group relative block overflow-hidden rounded-[1.75rem] border border-line bg-surface-2 shadow-[var(--shadow-card)] transition-shadow duration-700 hover:shadow-[var(--shadow-lift)]"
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
                  </Reveal>

                  <Reveal delay={0.08} className={`flex flex-col lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                    <p className="text-[1rem] leading-relaxed text-muted">{p.summary}</p>

                    <blockquote className="mt-7 border-l-2 border-accent pl-5">
                      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-accent">Business value</p>
                      <p className="mt-2 text-[1.08rem] leading-snug text-fg">{p.impact}</p>
                    </blockquote>

                    {p.results && (
                      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6">
                        {p.results.slice(0, 4).map((r) => (
                          <div key={r.label}>
                            <dt className="sr-only">{r.label}</dt>
                            <dd className="font-display text-[2.1rem] font-semibold leading-none tracking-[-0.04em] text-fg">{r.value}</dd>
                            <dd className="mt-2 text-[0.8rem] leading-snug text-muted">{r.label}</dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    <ul className="mt-8 flex flex-wrap gap-1.5" aria-label="Technology stack">
                      {p.stack.slice(0, 6).map((s) => (
                        <li key={s} className="tag">
                          {s}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/projects/${p.slug}`}
                      className="group mt-9 inline-flex items-center gap-2 self-start text-[0.95rem] font-semibold text-fg"
                    >
                      <span className="link-line">Read the case study</span>
                      <ArrowUpRight className="size-4 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>

        <ProjectIndex projects={otherProjects} />
      </div>
    </section>
  );
}
