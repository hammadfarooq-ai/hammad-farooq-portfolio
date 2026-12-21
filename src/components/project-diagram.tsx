import type { Project } from "@/content/projects";

/**
 * A schematic of how each project actually works, drawn from its pipeline
 * stages. Used instead of stock imagery or mock screenshots.
 */

const W = 640;
const H = 400;
const CHAR = 7.4; // approx width of a 12px mono glyph

function Motif({ category }: { category: Project["category"] }) {
  switch (category) {
    case "Machine Learning":
      return (
        <g opacity="0.55">
          <polyline
            points="420,92 444,80 468,86 492,64 516,72 540,50 564,58 588,40"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
          />
          <polyline
            points="420,100 444,94 468,98 492,84 516,90 540,74 564,80 588,66"
            fill="none"
            stroke="var(--color-fg)"
            strokeOpacity="0.25"
            strokeDasharray="3 4"
          />
        </g>
      );
    case "Computer Vision":
      return (
        <g stroke="var(--color-accent)" strokeWidth="1.5" fill="none" opacity="0.6">
          <path d="M470 40 h-14 v14 M560 40 h14 v14 M470 104 h-14 v-14 M560 104 h14 v-14" />
          <text x="458" y="34" fontSize="9" fill="var(--color-accent)" stroke="none" fontFamily="var(--font-geist-mono)">
            object 0.94
          </text>
        </g>
      );
    case "Data Engineering":
      return (
        <g opacity="0.5">
          {Array.from({ length: 24 }).map((_, i) => (
            <rect
              key={i}
              x={444 + (i % 8) * 18}
              y={44 + Math.floor(i / 8) * 18}
              width="12"
              height="12"
              rx="2"
              fill={i % 5 === 0 ? "var(--color-accent)" : "var(--color-fg)"}
              fillOpacity={i % 5 === 0 ? 0.8 : 0.12}
            />
          ))}
        </g>
      );
    default:
      return (
        <g fontFamily="var(--font-geist-mono)" fontSize="10" opacity="0.7">
          <rect x="430" y="40" width="160" height="26" rx="13" fill="none" stroke="var(--color-line-strong)" />
          <text x="444" y="57" fill="var(--color-fg)" fillOpacity="0.5">
            ask → retrieve → cite
          </text>
          <rect x="470" y="76" width="120" height="26" rx="13" fill="var(--color-accent)" fillOpacity="0.12" stroke="var(--color-accent)" strokeOpacity="0.5" />
          <text x="484" y="93" fill="var(--color-accent)">
            [source: §3.2]
          </text>
        </g>
      );
  }
}

export function ProjectDiagram({ project, index, className = "" }: { project: Project; index: number; className?: string }) {
  const stages = project.pipeline;
  const perRow = Math.ceil(stages.length / 2);
  const rows = [stages.slice(0, perRow), stages.slice(perRow)];
  const rowY = [176, 296];
  const gap = W / (perRow + 1);

  const nodes = rows.flatMap((row, r) =>
    row.map((label, i) => {
      const col = r === 0 ? i : perRow - 1 - i;
      const x = gap * (col + 1);
      return { label, x, y: rowY[r], w: Math.max(64, label.length * CHAR + 28) };
    }),
  );

  // Build a path that snakes through the node centres.
  let d = `M ${nodes[0].x} ${nodes[0].y}`;
  for (let i = 1; i < nodes.length; i++) {
    const a = nodes[i - 1];
    const b = nodes[i];
    if (a.y === b.y) d += ` L ${b.x} ${b.y}`;
    else {
      const turnX = Math.max(a.x, b.x) + 70;
      d += ` C ${turnX} ${a.y}, ${turnX} ${b.y}, ${b.x} ${b.y}`;
    }
  }

  const id = `pd-${project.slug}`;
  // The "ask → retrieve → cite" motif only belongs on systems that actually do that.
  const showMotif = project.category !== "Agentic AI & LLMs" || stages.some((s) => /search|retriev|cite/i.test(s));

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Schematic of ${project.title}: ${stages.join(" → ")}`}
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id={`${id}-grid`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="var(--color-fg)" strokeOpacity="0.05" />
        </pattern>
        <radialGradient id={`${id}-glow`} cx="30%" cy="70%" r="70%">
          <stop offset="0" stopColor="var(--color-accent)" stopOpacity="0.10" />
          <stop offset="1" stopColor="var(--color-accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="var(--color-surface-2)" />
      <rect width={W} height={H} fill={`url(#${id}-grid)`} />
      <rect width={W} height={H} fill={`url(#${id}-glow)`} />

      <text x="40" y="58" fontFamily="var(--font-geist-mono)" fontSize="11" letterSpacing="1.5" fill="var(--color-fg)" fillOpacity="0.35">
        {`FIG. ${String(index + 1).padStart(2, "0")} — ${project.category.toUpperCase()}`}
      </text>
      <text x="40" y="96" fontFamily="var(--font-bricolage)" fontWeight="600" letterSpacing="-1" fontSize="30" fill="var(--color-fg)" fillOpacity="0.9">
        {`${stages.length}-stage pipeline`}
      </text>

      {showMotif && <Motif category={project.category} />}

      {/* Flow */}
      <path d={d} fill="none" stroke="var(--color-fg)" strokeOpacity="0.14" strokeWidth="1.5" />
      <path d={d} fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeDasharray="6 10" className="[animation:dash_2.4s_linear_infinite]" />

      {nodes.map((n, i) => {
        const last = i === nodes.length - 1;
        return (
          <g key={n.label + i}>
            <rect
              x={n.x - n.w / 2}
              y={n.y - 17}
              width={n.w}
              height="34"
              rx="17"
              fill={last ? "var(--color-accent)" : "var(--color-surface)"}
              stroke={last ? "var(--color-accent)" : "var(--color-line-strong)"}
            />
            <text
              x={n.x}
              y={n.y + 4}
              textAnchor="middle"
              fontFamily="var(--font-geist-mono)"
              fontSize="12"
              fill={last ? "var(--color-accent-ink)" : "var(--color-fg)"}
              fillOpacity={last ? 1 : 0.85}
            >
              {n.label}
            </text>
          </g>
        );
      })}

      <text x="40" y={H - 30} fontFamily="var(--font-geist-mono)" fontSize="10.5" fill="var(--color-fg)" fillOpacity="0.32">
        {project.stack.slice(0, 5).join("  ·  ")}
      </text>
    </svg>
  );
}
