import { ArrowRight, CalendarDays } from "lucide-react";
import { engagement, services } from "@/content/services";
import { site } from "@/content/site";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative section">
      <div className="shell">
        <SectionHead
          num="02"
          label="Services"
          id="services-title"
          title={
            <>
              What I can build <span className="serif-accent text-accent">for your business.</span>
            </>
          }
          intro="Practical AI and data work, delivered end to end — each service backed by a real project you can read about further down."
        />

        <ol className="mt-10 border-t border-line md:mt-14">
          {services.map((s, i) => (
            <li key={s.title} className="group relative list-none border-b border-line">
              <span
                aria-hidden
                className="absolute inset-0 origin-bottom scale-y-0 bg-accent-soft transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100"
              />
              <Reveal className="relative grid gap-x-10 gap-y-4 py-7 md:py-8 lg:grid-cols-12">
                <span className="font-mono text-xs text-accent lg:col-span-1 lg:pt-3">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display text-[clamp(1.85rem,3.1vw,2.75rem)] !leading-[1] text-fg transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-2 lg:col-span-4">
                  {s.title}
                </h3>
                <div className="lg:col-span-4">
                  <p className="text-[1.02rem] leading-relaxed text-fg-2">{s.outcome}</p>
                  <p className="mt-3 text-[0.8rem] text-muted">
                    <span className="sr-only">Related work: </span>↳ {s.proof}
                  </p>
                </div>
                <ul className="hidden flex-wrap content-start gap-1.5 sm:flex lg:col-span-3 lg:flex-col lg:items-end lg:gap-1" aria-label="Deliverables">
                  {s.deliverables.map((d) => (
                    <li key={d} className="tag lg:border-0 lg:px-0 lg:py-0.5 lg:whitespace-normal lg:text-right lg:text-[0.82rem] lg:text-muted">
                      {d}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Engagement process */}
        <div className="mt-14 grid gap-x-10 gap-y-12 md:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="label">How we’d work together</p>
            <h3 className="display mt-5 text-[clamp(2rem,3.4vw,3rem)] text-fg">
              Clear steps, <span className="serif-accent text-accent">no black boxes.</span>
            </h3>
            <p className="mt-5 max-w-sm text-[0.98rem] leading-relaxed text-muted">
              Remote-friendly, with written updates and decisions explained in plain language.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" data-topic="AI/ML solution" className="btn btn-primary group">
                Request an AI/ML solution <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </a>
              <a href={site.links.calendly} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <CalendarDays className="size-4" aria-hidden /> Book a consultation
              </a>
            </div>
          </Reveal>

          <ol className="relative grid grid-cols-2 gap-x-5 gap-y-8 lg:col-span-8 lg:grid-cols-4 lg:gap-6">
            <span aria-hidden className="absolute left-0 right-0 top-[1.15rem] hidden h-px bg-line-strong lg:block" />
            {engagement.map((e, i) => (
              <li key={e.step} className="relative list-none">
                <Reveal delay={i * 0.08}>
                  <span className="relative z-10 grid size-[2.3rem] place-items-center rounded-full border border-line-strong bg-bg font-mono text-xs text-fg">
                    {i + 1}
                  </span>
                  <h4 className="mt-6 font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-fg">{e.step}</h4>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{e.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
