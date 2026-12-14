import { ArrowRight, ArrowUpRight, CalendarDays, FileText } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "./reveal";

const hiring = [
  "3+ years shipping AI/ML to production — seKer AI (since 2023) and IT Loops",
  "Python, SQL, PyTorch, LangChain, FastAPI, Docker and CI/CD, every week",
  "Used to remote collaboration with international clients and engineering teams",
  "Open to remote roles and to relocation",
];

const clients = [
  "Document Q&A assistants and AI agents that answer from your own data, with sources",
  "Forecasting, scoring and predictive models you can plan around",
  "Analytics, dashboards and automations that remove manual work",
  "From loose requirements to a deployed, monitored API — explained in plain language",
];

/** Two routes, side by side: hiring teams on the left, clients on the right. */
export function Paths() {
  return (
    <section aria-labelledby="paths-title" className="relative border-y border-line bg-bg-2">
      <h2 id="paths-title" className="sr-only">
        Two ways to work with Hammad
      </h2>
      <div className="shell grid lg:grid-cols-2">
        <Route
          kicker="For recruiters & hiring managers"
          letter="A"
          title={
            <>
              Hire me for <span className="serif-accent text-accent">your team.</span>
            </>
          }
          sub="Remote Data Scientist · AI/ML Engineer · Generative AI Engineer"
          points={hiring}
          className="border-b border-line lg:border-b-0 lg:border-r lg:pr-14"
        >
          <a href={site.resume.href} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
            <FileText className="size-4" aria-hidden /> View résumé
          </a>
          <a href="#experience" className="btn btn-ghost">
            View experience
          </a>
          <a href="#contact" data-topic="Remote role" className="group inline-flex items-center gap-1.5 px-2 py-3 text-[0.93rem] font-medium text-fg-2 hover:text-accent">
            <span className="link-line">Talk about a role</span> <ArrowRight className="size-4" aria-hidden />
          </a>
        </Route>

        <Route
          kicker="For founders, businesses & startups"
          letter="B"
          title={
            <>
              Hire me for <span className="serif-accent text-accent">your project.</span>
            </>
          }
          sub="Freelance AI/ML builds, data science and technical consulting"
          points={clients}
          className="lg:pl-14"
        >
          <a href="#contact" data-topic="Freelance project" className="btn btn-primary group">
            Discuss your project <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>
          <a href={site.links.calendly} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <CalendarDays className="size-4" aria-hidden /> Book a 30-min call
          </a>
          <a
            href={site.links.upwork}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 px-2 py-3 text-[0.93rem] font-medium text-fg-2 hover:text-accent"
          >
            <span className="link-line">Hire on Upwork</span> <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </Route>
      </div>
    </section>
  );
}

function Route({
  kicker,
  letter,
  title,
  sub,
  points,
  className,
  children,
}: {
  kicker: string;
  letter: string;
  title: React.ReactNode;
  sub: string;
  points: string[];
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal className={`relative flex flex-col py-16 md:py-24 ${className}`}>
      <div className="flex items-center justify-between">
        <p className="label">{kicker}</p>
        <span aria-hidden className="font-display text-sm font-semibold text-faint">
          {letter}
        </span>
      </div>
      <h3 className="display mt-8 text-[clamp(2.3rem,4.4vw,3.9rem)] text-fg">{title}</h3>
      <p className="mt-4 text-[1rem] font-medium text-fg-2">{sub}</p>
      <ul className="mt-9 border-t border-line">
        {points.map((p, i) => (
          <li key={p} className="grid grid-cols-[2.25rem_1fr] border-b border-line py-3.5 text-[0.97rem] leading-relaxed text-muted">
            <span className="font-mono text-[0.72rem] leading-[1.9] text-accent">{String(i + 1).padStart(2, "0")}</span>
            {p}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">{children}</div>
    </Reveal>
  );
}
