import { ArrowUpRight, Lock } from "lucide-react";
import type { Project } from "@/content/projects";
import { GithubIcon } from "./brand-icons";

export function ProjectLinks({ project, size = "md" }: { project: Project; size?: "sm" | "md" }) {
  const pad = size === "sm" ? "px-3.5 py-2 text-[0.8rem]" : "px-5 py-3 text-sm";
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-full bg-accent font-semibold text-accent-ink transition-transform hover:-translate-y-0.5 ${pad}`}
        >
          Live demo <ArrowUpRight className="size-3.5" aria-hidden />
          <span className="sr-only">(opens {project.title} in a new tab)</span>
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 rounded-full border border-line-strong font-medium text-fg transition-colors hover:border-fg ${pad}`}
        >
          <GithubIcon className="size-3.5" /> Source code
          <span className="sr-only">for {project.title} on GitHub</span>
        </a>
      )}
      {!project.github && project.availability && (
        <span className={`inline-flex items-center gap-1.5 rounded-full border border-dashed border-line-strong text-muted ${pad}`}>
          <Lock className="size-3.5" aria-hidden /> {project.availability}
        </span>
      )}
    </div>
  );
}
