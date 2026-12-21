import { ChevronDown, FileText } from "lucide-react";
import { education, experience } from "@/content/experience";
import { site } from "@/content/site";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

/** Highlights shown per role before "more". */
const VISIBLE = 2;

function Highlights({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid gap-x-8 gap-y-3 md:grid-cols-2 ${className}`}>
      {items.map((h) => (
        <li key={h} className="grid grid-cols-[1.1rem_1fr] text-[0.92rem] leading-relaxed text-muted">
          <span aria-hidden className="mt-[0.7em] h-px w-2.5 bg-accent" />
          {h}
        </li>
      ))}
    </ul>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative border-t border-line bg-bg-2 section">
      <div className="shell">
        <SectionHead
          num="06"
          label="Experience"
          id="experience-title"
          title={
            <>
              Three years, <span className="serif-accent text-accent">all in production.</span>
            </>
          }
          intro="Remote roles with international clients, plus competitive data science that keeps my methods sharp."
          aside={
            <a href={site.resume.href} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
              <FileText className="size-4" aria-hidden /> View résumé
            </a>
          }
        />

        <ol className="mt-9 border-l border-line-strong">
          {experience.map((r) => {
            const more = r.highlights.length - VISIBLE;
            return (
              <li key={r.company} className="relative pb-9 pl-6 last:pb-0 md:pl-9">
                <span
                  aria-hidden
                  className={`absolute -left-[5px] top-2 size-[9px] rounded-full ${r.end ? "border border-line-strong bg-bg-2" : "bg-accent"}`}
                />
                <Reveal className="grid gap-x-10 gap-y-3 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-[1.4rem] font-semibold leading-tight tracking-[-0.03em] text-fg">{r.company}</h3>
                    <p className="mt-1 font-medium text-fg-2">{r.role}</p>
                    <p className="mt-1 text-[0.86rem] text-muted">
                      {r.period.replace(" — ", " – ")} · {r.type}
                    </p>
                    <p className="mt-3 text-[0.82rem] leading-relaxed text-faint">
                      <span className="sr-only">Technologies: </span>
                      {r.stack.join(" · ")}
                    </p>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="leading-relaxed text-fg-2">{r.summary}</p>
                    <Highlights items={r.highlights.slice(0, VISIBLE)} className="mt-3.5" />
                    {more > 0 && (
                      <details className="group mt-3">
                        <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 py-1 text-[0.86rem] font-medium text-fg hover:text-accent [&::-webkit-details-marker]:hidden">
                          <span className="group-open:hidden">
                            {more} more {more === 1 ? "highlight" : "highlights"}
                          </span>
                          <span className="hidden group-open:inline">Show fewer</span>
                          <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" aria-hidden />
                        </summary>
                        <Highlights items={r.highlights.slice(VISIBLE)} className="mt-2" />
                      </details>
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <div className="mt-9 flex flex-col gap-x-12 gap-y-3 border-t border-line pt-6 md:flex-row md:items-baseline">
          <h3 className="label">Education</h3>
          <ul className="flex flex-col gap-x-12 gap-y-3 sm:flex-row">
            {education.map((e) => (
              <li key={e.degree}>
                <p className="font-display font-semibold tracking-[-0.02em] text-fg">{e.degree}</p>
                <p className="text-[0.86rem] text-muted">{e.institution}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
