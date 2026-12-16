import { skillGroups } from "@/content/expertise";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="relative section">
      <div className="shell">
        <SectionHead
          num="05"
          label="Technical expertise"
          id="expertise-title"
          title={
            <>
              The full stack of <span className="serif-accent text-accent">applied AI.</span>
            </>
          }
          intro="Tools I use in client work, competitions and the projects above, grouped by discipline, so you can check the fit with your stack at a glance."
        />

        <dl className="mt-10 grid border-t border-line md:mt-14 lg:grid-cols-2 lg:gap-x-14">
          {skillGroups.map((g, i) => (
            <Reveal key={g.id} delay={(i % 2) * 0.06} className="group border-b border-line py-7 md:py-8">
              <dt>
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.03em] text-fg md:text-[1.5rem]">
                    {g.title}
                  </span>
                </span>
                <span className="mt-1 block text-[0.88rem] text-muted">{g.blurb}</span>
              </dt>
              <dd className="mt-4">
                <ul className="flex flex-wrap gap-x-1 gap-y-2" aria-label={`${g.title} skills`}>
                  {g.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-line px-3 py-1 text-[0.85rem] text-fg-2 transition-colors duration-300 hover:border-accent hover:text-accent"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
