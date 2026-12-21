import { CalendarDays } from "lucide-react";
import { engagement, services } from "@/content/services";
import { site } from "@/content/site";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative border-t border-line section">
      <div className="shell">
        <SectionHead
          num="05"
          label="Services"
          id="services-title"
          title={
            <>
              What I can build <span className="serif-accent text-accent">for you.</span>
            </>
          }
          intro="Practical AI and data work, delivered end to end. Each service is backed by a project on this site."
          aside={
            <a href={site.links.calendly} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
              <CalendarDays className="size-4" aria-hidden /> Book a 30-min call
            </a>
          }
        />

        <ul className="swipe mt-9 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.title} className="border-t border-line-strong pt-4">
              <h3 className="font-display text-[1.15rem] font-semibold leading-tight tracking-[-0.025em] text-fg">{s.title}</h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{s.outcome}</p>
              <p className="mt-2 text-[0.82rem] font-medium text-accent">
                <span className="sr-only">Related work: </span>
                {s.proof}
              </p>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10">
          <h3 className="label">How we’d work together</h3>
          <ol className="swipe mt-4 grid gap-x-8 gap-y-5 border-t border-line-strong pt-5 sm:grid-cols-2 lg:grid-cols-4">
            {engagement.map((e, i) => (
              <li key={e.step} className="grid grid-cols-[1.75rem_1fr]">
                <span aria-hidden className="pt-0.5 font-mono text-xs leading-6 text-accent">{i + 1}</span>
                <div>
                  <h4 className="font-display text-[1.08rem] font-semibold tracking-[-0.02em] text-fg">{e.step}</h4>
                  <p className="mt-1 text-[0.88rem] leading-relaxed text-muted">{e.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
