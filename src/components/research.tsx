import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { interests, research } from "@/content/research";
import { ArcChart, GuardrailChart } from "./research-charts";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

const charts: Record<string, () => ReactNode> = { "guardrail-robustness": GuardrailChart, "arc-agi-3": ArcChart };

/** Two lead experiments with their data; the rest link to /research. */
export function Research() {
  const lead = research.filter((r) => charts[r.slug]);
  const rest = research.filter((r) => !charts[r.slug]);
  return (
    <section id="research" aria-labelledby="research-title" className="section relative border-t border-line bg-bg-2">
      <div className="shell">
        <SectionHead
          num="04"
          label="Research · AGI, superintelligence & AI safety"
          id="research-title"
          title={
            <>
              Exploring the <span className="serif-accent text-accent">future of intelligence.</span>
            </>
          }
          intro="Independent experiments on how AI systems reason, and how they fail. The code is public and the limits are stated."
        />

        <ul className="swipe swipe-lg mt-9 grid gap-4 lg:grid-cols-2">
          {lead.map((r) => {
            const Chart = charts[r.slug];
            return (
              <li key={r.slug}>
                <Reveal className="h-full">
                  <article className="panel flex h-full flex-col p-5 md:p-7">
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.8rem] text-muted">
                      <span className="rounded-full border border-line-strong px-2.5 py-0.5 font-medium text-fg-2">{r.status}</span>
                      {r.theme}
                    </p>
                    <h3 className="mt-3 font-display text-[clamp(1.35rem,2vw,1.7rem)] font-semibold leading-tight tracking-[-0.03em] text-fg">
                      {r.title}
                    </h3>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{r.finding}</p>
                    <div className="mb-5 mt-5 border-t border-line pt-5">
                      <Chart />
                    </div>
                    {r.href && (
                      <a
                        href={r.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-auto inline-flex items-center gap-1.5 self-start text-[0.93rem] font-semibold text-fg"
                      >
                        <span className="link-line">{r.linkLabel}</span>
                        <span className="sr-only">: {r.title} (opens in a new tab)</span>
                        <ArrowUpRight className="size-4 text-accent" aria-hidden />
                      </a>
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <ul className="mt-6 divide-y divide-line border-y border-line">
          {rest.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/research/#${r.slug}`}
                className="group grid items-center gap-x-6 gap-y-1 py-4 md:grid-cols-[1fr_auto_1.25rem]"
              >
                <span className="font-display text-[1.08rem] font-semibold leading-snug tracking-[-0.02em] text-fg group-hover:text-accent">
                  {r.title}
                </span>
                <span className="text-[0.82rem] text-muted">
                  {r.status} · {r.date}
                </span>
                <ArrowRight className="hidden size-4 text-accent transition-transform group-hover:translate-x-0.5 md:block" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <p className="text-[0.92rem] text-muted">
            <span className="font-medium text-fg">Questions I follow: </span>
            {interests.map((i) => i.title.toLowerCase()).join(", ")}.
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/research/" className="btn btn-primary group">
              All research <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <a href="#contact" data-topic="Research collaboration" className="btn btn-ghost">
              Collaborate
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
