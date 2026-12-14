import { skillGroups } from "@/content/expertise";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="relative py-28 md:py-40">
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

        <dl className="mt-16 border-t border-line md:mt-24">
          {skillGroups.map((g, i) => (
            <Reveal key={g.id} className="group grid gap-x-10 gap-y-3 border-b border-line py-8 md:py-10 lg:grid-cols-12">
              <dt className="lg:col-span-4">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-3 block font-display text-[1.55rem] font-semibold leading-tight tracking-[-0.03em] text-fg md:text-[1.85rem]">
                  {g.title}
                </span>
                <span className="mt-1.5 block text-[0.9rem] text-muted">{g.blurb}</span>
              </dt>
              <dd className="lg:col-span-8 lg:pt-7">
                <ul className="flex flex-wrap gap-x-1 gap-y-2" aria-label={`${g.title} skills`}>
                  {g.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-line px-3.5 py-1.5 text-[0.9rem] text-fg-2 transition-colors duration-300 hover:border-accent hover:text-accent"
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
