import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { clientProjects } from "@/content/projects";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

/** Business systems as before → after. Full case studies live on the project pages. */
export function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-title" className="section relative border-t border-line bg-bg-2">
      <div className="shell">
        <SectionHead
          num="02"
          label="Business impact · case studies"
          id="impact-title"
          title={
            <>
              From daily bottleneck <span className="serif-accent text-accent">to working system.</span>
            </>
          }
          intro="How three systems change the work they were built for. I show documented facts only, so where a result was never measured, the case study says so."
        />

        <ul className="swipe swipe-lg mt-9 grid gap-4 lg:grid-cols-3">
          {clientProjects.map((p) => {
            const c = p.caseStudy!;
            return (
              <li key={p.slug}>
                <Reveal className="h-full">
                  <article aria-labelledby={`impact-${p.slug}`} className="panel flex h-full flex-col p-5 md:p-6">
                    <p className="label">{c.industry}</p>
                    <h3
                      id={`impact-${p.slug}`}
                      className="mt-1.5 font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.03em] text-fg"
                    >
                      {p.title}
                    </h3>

                    <dl className="mt-5 text-[0.93rem] leading-relaxed">
                      <div className="rounded-xl border border-dashed border-line-strong p-4">
                        <dt className="font-mono text-[0.72rem] text-muted">Before</dt>
                        <dd className="mt-1 text-muted">{c.before}</dd>
                      </div>
                      <div aria-hidden className="flex justify-center py-1.5 text-accent">
                        <ArrowDown className="size-4" />
                      </div>
                      <div className="rounded-xl border border-accent/40 bg-accent-soft p-4">
                        <dt className="font-mono text-[0.72rem] text-accent">After</dt>
                        <dd className="mt-1 text-fg-2">{c.transformation}</dd>
                      </div>
                    </dl>

                    <dl className="mt-5 grid grid-cols-2 gap-x-5">
                      {c.evidence.map((e) => (
                        <div key={e.label} className="flex flex-col-reverse justify-end">
                          <dt className="text-[0.78rem] leading-snug text-muted">{e.label}</dt>
                          <dd className="font-display text-[1.45rem] font-semibold tracking-[-0.03em] text-fg">{e.value}</dd>
                        </div>
                      ))}
                    </dl>

                    <Link
                      href={`/projects/${p.slug}/`}
                      className="group mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-[0.93rem] font-semibold text-fg"
                    >
                      <span className="link-line">Read the case study</span>
                      <span className="sr-only">: {p.title}</span>
                      <ArrowUpRight className="size-4 text-accent" aria-hidden />
                    </Link>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <a href="#contact" data-topic="AI consulting" className="btn btn-ink group mt-6">
          Describe your bottleneck
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </a>
      </div>
    </section>
  );
}
