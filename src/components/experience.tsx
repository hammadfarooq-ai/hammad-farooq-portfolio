import { ChevronDown, FileText } from "lucide-react";
import { education, experience } from "@/content/experience";
import { site } from "@/content/site";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

/** Highlights shown per role before "more". */
const VISIBLE = 3;

function Highlights({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-3.5 ${className}`}>
      {items.map((h) => (
        <li key={h} className="grid grid-cols-[1.1rem_1fr] text-[0.95rem] leading-relaxed text-fg-2">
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
          num="04"
          label="Experience"
          id="experience-title"
          title={
            <>
              Three years, <span className="serif-accent text-accent">all in production.</span>
            </>
          }
          intro="Remote roles with international clients, plus competitive data science that keeps my methods sharp."
          aside={
            <a href={site.resume.href} target="_blank" rel="noopener noreferrer" className="btn btn-ink shrink-0">
              <FileText className="size-4" aria-hidden /> View résumé
            </a>
          }
        />

        <ol className="mt-10 md:mt-14">
          {experience.map((r, i) => (
            <li key={r.company} className="list-none border-t border-line">
              <Reveal className="grid gap-x-10 gap-y-6 py-9 md:py-11 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <p className="font-display text-[1.6rem] font-semibold leading-none tracking-[-0.03em] text-fg md:text-[2rem]">
                    {r.period.replace(" — ", " – ")}
                  </p>
                  <p className="mt-3 text-[0.85rem] text-muted">{r.type}</p>
                  {i === 0 && (
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-[0.75rem] font-medium text-accent">
                      <span className="size-1.5 rounded-full bg-accent" /> Current
                    </span>
                  )}
                </div>

                <div className="lg:col-span-5">
                  <h3 className="display text-[clamp(2rem,3.4vw,3rem)] text-fg">{r.company}</h3>
                  <p className="mt-2 text-[1.05rem] font-medium text-fg-2">{r.role}</p>
                  <p className="mt-5 text-[1rem] leading-relaxed text-muted">{r.summary}</p>
                  <p className="mt-6 text-[0.82rem] leading-relaxed text-faint">
                    <span className="sr-only">Stack: </span>
                    {r.stack.join("  /  ")}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <Highlights items={r.highlights.slice(0, VISIBLE)} />
                  {r.highlights.length > VISIBLE && (
                    <details className="group mt-3.5">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-[0.85rem] font-medium text-fg-2 hover:text-accent [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">{r.highlights.length - VISIBLE} more {r.highlights.length - VISIBLE === 1 ? "highlight" : "highlights"}</span>
                        <span className="hidden group-open:inline">Show fewer</span>
                        <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" aria-hidden />
                      </summary>
                      <Highlights items={r.highlights.slice(VISIBLE)} className="mt-3.5" />
                    </details>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="grid gap-x-10 gap-y-6 border-t border-line pt-12 lg:grid-cols-12">
          <p className="label lg:col-span-3">Education</p>
          <ul className="grid gap-8 sm:grid-cols-2 lg:col-span-9">
            {education.map((e) => (
              <li key={e.degree}>
                <p className="font-display text-[1.35rem] font-semibold tracking-[-0.02em] text-fg">{e.degree}</p>
                <p className="mt-1 text-[0.92rem] text-muted">{e.institution}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
