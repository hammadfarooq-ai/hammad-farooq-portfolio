import { skillGroups } from "@/content/expertise";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="relative border-t border-line section">
      <div className="shell">
        <SectionHead
          num="07"
          label="Skills"
          id="expertise-title"
          title={
            <>
              The full stack of <span className="serif-accent text-accent">applied AI.</span>
            </>
          }
          intro="Tools I use in client work, competitions and the projects above, grouped by discipline."
        />

        <ul className="swipe-2 mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((g) => (
            <li key={g.id}>
              <Reveal className="panel h-full p-5">
                <h3 className="font-display text-[1.08rem] font-semibold leading-tight tracking-[-0.02em] text-fg">{g.title}</h3>
                <ul className="mt-3.5 flex flex-wrap gap-1.5" aria-label={`${g.title} skills`}>
                  {g.skills.map((s) => (
                    <li key={s} className="rounded-md bg-bg-2 px-2 py-0.5 text-[0.78rem] leading-5 text-fg-2">
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
