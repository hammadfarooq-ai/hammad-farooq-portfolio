import type { ReactNode } from "react";
import { Reveal } from "./reveal";

/** Section opener: numbered label and headline, with the intro (and optional extra) alongside on wide screens. */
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
    <Reveal className="grid items-end gap-x-10 gap-y-4 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <p className="flex items-center gap-3">
          <span className="label-num">({num})</span>
          <span className="label">{label}</span>
        </p>
        <h2 id={id} className="display mt-3 text-[clamp(2.1rem,4vw,3.35rem)] !leading-[1.02] text-fg">
          {title}
        </h2>
      </div>
      {(intro || aside) && (
        <div className="flex flex-col items-start gap-4 lg:col-span-6 lg:items-end">
          {intro && <p className="max-w-[34rem] leading-relaxed text-muted lg:text-right">{intro}</p>}
          {aside}
        </div>
      )}
    </Reveal>
  );
}
