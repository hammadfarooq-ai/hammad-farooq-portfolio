"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Lock } from "lucide-react";
import type { Project, ProjectCategory } from "@/content/projects";
import { GithubIcon } from "./brand-icons";

type Filter = ProjectCategory | "All";

/** Rows shown under "All" before the visitor asks for the rest. */
const COLLAPSED = 5;

/** Magazine-style index of the remaining projects, filterable by discipline. */
export function ProjectIndex({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(false);
  const cats = Array.from(new Set(projects.map((p) => p.category)));
  const matching = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  // A chosen category always shows every match; "All" starts collapsed.
  const collapsed = filter === "All" && !expanded && matching.length > COLLAPSED;
  const shown = collapsed ? matching.slice(0, COLLAPSED) : matching;

  return (
    <div className="mt-12 md:mt-16">
      <div className="flex flex-col gap-6 border-t border-line pt-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="label">The index</p>
          <h3 className="display mt-4 text-[clamp(2rem,3.6vw,3.2rem)] text-fg">More projects</h3>
        </div>
        <div role="group" aria-label="Filter projects" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
          {(["All", ...cats] as Filter[]).map((c) => {
            const active = filter === c;
            const n = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c)}
                className={`shrink-0 rounded-full border px-4 py-2 text-[0.85rem] font-medium transition-colors ${
                  active ? "border-fg bg-fg text-bg" : "border-line-strong text-fg-2 hover:border-fg"
                }`}
              >
                {c} <span className={active ? "text-bg/60" : "text-faint"}>{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-8 border-t border-line">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="group relative list-none border-b border-line"
            >
              <div className="grid items-baseline gap-x-8 gap-y-2 py-7 md:grid-cols-12">
                <p className="font-mono text-xs text-faint md:col-span-1">
                  {String(projects.indexOf(p) + 5).padStart(2, "0")}
                </p>
                <div className="md:col-span-5">
                  <h4 className="font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.03em] text-fg md:text-[1.7rem]">
                    <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
                      {p.title}
                    </Link>
                  </h4>
                  <p className="mt-1 text-[0.92rem] text-muted">{p.subtitle}</p>
                </div>
                <p className="text-[0.95rem] leading-relaxed text-fg-2 md:col-span-4">{p.impact}</p>
                <div className="relative z-10 flex items-center gap-3 md:col-span-2 md:justify-end">
                  <span className="text-[0.78rem] text-muted md:hidden">{p.category}</span>
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="tag !border-accent !text-accent hover:!bg-accent-soft">
                      Live <ArrowUpRight className="ml-1 size-3" aria-hidden />
                      <span className="sr-only">: {p.title}</span>
                    </a>
                  )}
                  {p.github ? (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} source code on GitHub`}
                      className="grid size-9 place-items-center rounded-full border border-line-strong text-fg-2 transition-colors hover:border-fg hover:text-fg"
                    >
                      <GithubIcon className="size-4" />
                    </a>
                  ) : (
                    <span title={p.availability} className="grid size-9 place-items-center rounded-full border border-dashed border-line-strong text-faint">
                      <Lock className="size-3.5" aria-hidden />
                      <span className="sr-only">{p.availability}</span>
                    </span>
                  )}
                  <ArrowUpRight
                    aria-hidden
                    className="hidden size-5 text-faint transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent md:block"
                  />
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {filter === "All" && matching.length > COLLAPSED && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-[0.88rem] font-medium text-fg transition-colors hover:border-fg"
        >
          {expanded ? "Show fewer" : `Show all ${matching.length} projects`}
          <ChevronDown className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden />
        </button>
      )}
    </div>
  );
}
