import type { ReactNode } from "react";
import { Reveal } from "./reveal";

/**
 * Editorial section opener: a small numbered label on the left rail,
 * a large display headline and optional standfirst on the right.
 */
export function SectionHead({
  num,
  label,
  title,
  intro,
  id,
  aside,
}: {
  num: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  id: string;
  aside?: ReactNode;
}) {
  return (
    <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
      <Reveal className="lg:col-span-3">
        <p className="flex items-center gap-3 pt-2">
          <span className="label-num">({num})</span>
          <span className="label">{label}</span>
        </p>
      </Reveal>
      <div className="lg:col-span-9">
        <Reveal>
          <h2 id={id} className="display max-w-[16ch] text-[clamp(2.6rem,6.2vw,5.6rem)] text-fg">
            {title}
          </h2>
        </Reveal>
        {(intro || aside) && (
          <Reveal delay={0.08} className="mt-7 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            {intro && <p className="lead max-w-[38rem]">{intro}</p>}
            {aside}
          </Reveal>
        )}
      </div>
    </div>
  );
}
