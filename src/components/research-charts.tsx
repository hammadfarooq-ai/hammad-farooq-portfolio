import { arcChart, guardrailChart } from "@/content/research";

/** Plain HTML bars: every value is printed, so nothing depends on colour or hover. */
function Bar({ value, max, strong }: { value: number; max: number; strong?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <span aria-hidden className="block h-2.5 flex-1 overflow-hidden rounded-r-[4px] bg-line">
        <span
          className={`block h-full rounded-r-[4px] ${strong ? "bg-accent" : "bg-faint"}`}
          style={{ width: `${Math.max((value / max) * 100, 0.8)}%` }}
        />
      </span>
      <span className="w-11 text-right font-mono text-[0.76rem] text-fg">{value}</span>
    </span>
  );
}

const row = "grid items-center gap-x-4 gap-y-1 sm:grid-cols-[10.5rem_1fr]";

export function GuardrailChart() {
  return (
    <figure>
      <figcaption className="text-[0.86rem] leading-snug text-fg-2">
        Harmful prompts detected, out of 100 (larger model)
        <span className="mt-1.5 flex gap-4 text-[0.78rem] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-2.5 rounded-[2px] bg-accent" /> As received
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-2.5 rounded-[2px] bg-faint" /> After normalising
          </span>
        </span>
      </figcaption>
      <dl className="mt-3 space-y-3">
        {guardrailChart.map((r) => (
          <div key={r.form} className={row}>
            <dt className="text-[0.82rem] text-muted">{r.form}</dt>
            <dd className="space-y-0.5">
              <span className="sr-only">As received: </span>
              <Bar value={r.raw} max={100} strong />
              <span className="sr-only">After normalising: </span>
              <Bar value={r.normalised} max={100} />
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export function ArcChart() {
  return (
    <figure>
      <figcaption className="text-[0.86rem] leading-snug text-fg-2">
        Offline score by agent variant
        <span className="mt-1.5 block text-[0.78rem] text-muted">
          4 passes × 25 games. Two runs can differ by about 3.2 points by chance.
        </span>
      </figcaption>
      <dl className="mt-3 space-y-3">
        {arcChart.map((r) => (
          <div key={r.variant} className={row}>
            <dt className="text-[0.82rem] text-muted">{r.variant}</dt>
            <dd>
              <Bar value={r.score} max={60} strong={r.best} />
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
