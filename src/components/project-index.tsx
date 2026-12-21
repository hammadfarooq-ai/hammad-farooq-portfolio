"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Lock } from "lucide-react";
import type { Project, ProjectCategory } from "@/content/projects";
import { GithubIcon } from "./brand-icons";

type IndexProject = Pick<Project, "slug" | "title" | "subtitle" | "category" | "impact" | "github" | "live" | "availability">;
type Filter = ProjectCategory | "All";

/** Cards shown under "All" before the visitor asks for the rest. */
const COLLAPSED = 3;

/** Compact, filterable grid of the remaining projects. Every link is in the HTML, even when collapsed. */
export function ProjectIndex({ projects }: { projects: IndexProject[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(false);
  const cats = Array.from(new Set(projects.map((p) => p.category)));
  const isShown = (p: IndexProject, i: number) => (filter === "All" ? expanded || i < COLLAPSED : p.category === filter);

  return (
    <div className="mt-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h3 className="font-display text-[1.5rem] font-semibold tracking-[-0.03em] text-fg">More projects</h3>
        <div role="group" aria-label="Filter projects" className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 py-1 md:mx-0 md:px-1">
          {(["All", ...cats] as Filter[]).map((c) => {
            const active = filter === c;
            const n = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c)}
                className={`shrink-0 rounded-full border px-3.5 py-2 text-[0.82rem] font-medium transition-colors ${
                  active ? "border-fg bg-fg text-bg" : "border-line-strong text-fg-2 hover:border-fg"
                }`}
              >
                {c} <span className={active ? "text-bg/70" : "text-faint"}>{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.slug} className={isShown(p, i) ? "" : "hidden"}>
            <article className="panel group flex h-full flex-col p-5 transition-colors hover:border-line-strong">
              <p className="label">{p.category}</p>
              <h4 className="mt-1.5 font-display text-[1.15rem] font-semibold leading-tight tracking-[-0.02em] text-fg">
                <Link href={`/projects/${p.slug}/`} className="after:absolute after:inset-0 after:rounded-[1.25rem] group-hover:text-accent">
                  {p.title}
                </Link>
              </h4>
              <p className="mt-1 text-[0.85rem] text-fg-2">{p.subtitle}</p>
              <p className="mt-2.5 text-[0.88rem] leading-relaxed text-muted">{p.impact}</p>
              <div className="relative z-10 mt-auto flex items-center gap-4 self-start pt-4 text-[0.82rem] font-medium">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-accent">
                    Live demo <ArrowUpRight className="size-3.5" aria-hidden />
                    <span className="sr-only">: {p.title}</span>
                  </a>
                )}
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-fg-2 hover:text-accent">
                    <GithubIcon className="size-3.5" /> Source code
                    <span className="sr-only">: {p.title}</span>
                  </a>
                )}
                {!p.github && p.availability && (
                  <span className="inline-flex items-center gap-1.5 font-normal text-muted">
                    <Lock className="size-3.5" aria-hidden /> {p.availability}
                  </span>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>

      {filter === "All" && (
        <button type="button" onClick={() => setExpanded((e) => !e)} aria-expanded={expanded} className="btn btn-ghost mt-5">
          {expanded ? "Show fewer" : `Show all ${projects.length} projects`}
          <ChevronDown className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden />
        </button>
      )}
    </div>
  );
}
