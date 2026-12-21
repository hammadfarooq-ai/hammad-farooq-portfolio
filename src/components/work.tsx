import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredProjects, otherProjects, projects, type Project } from "@/content/projects";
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
          label={`Selected work · ${projects.length} projects`}
          id="work-title"
          title={
            <>
              Selected systems, <span className="serif-accent text-accent">end to end.</span>
            </>
          }
          intro="The problem, how it was solved and what it makes possible. Figures come from the projects’ own tests, and demos are labelled."
        />

        <ul className="swipe swipe-lg mt-9 grid gap-5 lg:grid-cols-2">
          {featuredProjects.map((p) => (
            <li key={p.slug}>
              <Reveal className="h-full">
                <CaseCard project={p} />
              </Reveal>
            </li>
          ))}
        </ul>

        {/* Only what the cards show is sent to the browser; full text stays on the case-study pages. */}
        <ProjectIndex
          projects={otherProjects.map(({ slug, title, subtitle, category, impact, github, live, availability }) => ({
            slug,
            title,
            subtitle,
            category,
            impact,
            github,
            live,
            availability,
          }))}
        />
      </div>
    </section>
  );
}

function CaseCard({ project: p }: { project: Project }) {
  return (
    <article aria-labelledby={`case-${p.slug}`} className="panel flex h-full flex-col overflow-hidden transition-colors hover:border-line-strong">
      <ol
        aria-label="Pipeline"
        className="dots flex flex-wrap items-center gap-x-1 gap-y-1.5 border-b border-line bg-surface-2 px-5 py-4 font-mono text-[0.7rem] text-fg-2 md:px-7"
      >
        {p.pipeline.map((s, i) => (
          <li key={s} className="flex items-center gap-1">
            {i > 0 && <ArrowRight className="size-3 text-accent" aria-hidden />}
            <span
              className={`rounded-full border px-2 py-0.5 ${
                i === p.pipeline.length - 1 ? "border-accent bg-accent text-accent-ink" : "border-line-strong bg-surface"
              }`}
            >
              {s}
            </span>
          </li>
        ))}
      </ol>

      <div className="flex flex-1 flex-col p-5 md:p-7">
        <p className="label">{p.category}</p>
        <h3 id={`case-${p.slug}`} className="display mt-2 text-[clamp(1.6rem,2.4vw,2.1rem)] !leading-[1.05] text-fg">
          <Link href={`/projects/${p.slug}/`} className="transition-colors hover:text-accent">
            {p.title}
          </Link>
        </h3>
        <p className="mt-1.5 font-medium text-fg-2">{p.subtitle}</p>
        {p.status && <p className="mt-1.5 text-[0.82rem] text-muted">{p.status}</p>}

        <dl className="mt-5 grid gap-x-7 gap-y-4 text-[0.93rem] leading-relaxed text-muted sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-fg">Problem</dt>
            <dd className="mt-1">{p.problem}</dd>
          </div>
          <div>
            <dt className="font-semibold text-fg">Solution</dt>
            <dd className="mt-1">{p.summary}</dd>
          </div>
          <div className="border-l-2 border-accent pl-4 sm:col-span-2">
            <dt className="font-semibold text-fg">Why it matters</dt>
            <dd className="mt-1 text-fg-2">{p.impact}</dd>
          </div>
        </dl>

        {p.results && (
          <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-4">
            {p.results.map((r) => (
              <div key={r.label} className="flex flex-col-reverse justify-end">
                <dt className="text-[0.76rem] leading-snug text-muted">{r.label}</dt>
                <dd className="font-display text-[1.35rem] font-semibold tracking-[-0.03em] text-fg">{r.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <p className="mt-5 text-[0.84rem] leading-relaxed text-muted">
          <span className="sr-only">Technologies: </span>
          {p.stack.join(" · ")}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <Link href={`/projects/${p.slug}/`} className="group inline-flex items-center gap-1.5 text-[0.93rem] font-semibold text-fg">
            <span className="link-line">Read the case study</span>
            <span className="sr-only">: {p.title}</span>
            <ArrowUpRight className="size-4 text-accent" aria-hidden />
          </Link>
          <ProjectLinks project={p} size="sm" />
        </div>
      </div>
    </article>
  );
}
