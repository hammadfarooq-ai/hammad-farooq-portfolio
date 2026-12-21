import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";
import { site } from "@/content/site";
import { SocialIcons } from "./social-icons";

const pillars = [
  {
    href: "#work",
    title: "I build advanced AI systems",
    body: "LLM agents, multi-agent and RAG applications, and machine-learning models, taken from first data to production.",
  },
  {
    href: "#impact",
    title: "I solve real business problems",
    body: "Client intake, document review, forecasting and demand, for clients in law, real estate, finance and healthcare.",
  },
  {
    href: "#research",
    title: "I explore the future of intelligence",
    body: "Public experiments on AGI benchmarks, reasoning agents and whether AI safety layers hold up.",
  },
];

const delay = (s: number) => ({ animationDelay: `${s}s` });

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[20%] -top-[30%] -z-10 aspect-square w-[64rem] max-w-[160vw] rounded-full"
        style={{ background: "radial-gradient(circle, var(--color-accent-soft), transparent 65%)" }}
      />

      <div className="shell grid items-center gap-x-12 gap-y-10 pt-24 lg:grid-cols-12 lg:pt-28">
        <div className="lg:col-span-7">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.85rem]">
            <span className="inline-flex items-center gap-2.5 font-medium text-fg">
              <span aria-hidden className="size-2 rounded-full bg-accent" />
              {site.availability}
            </span>
            <span className="text-muted">{site.location} · works worldwide (UTC+5)</span>
          </p>

          <h1 id="hero-title" className="display mt-5 text-[clamp(3rem,7.2vw,6.25rem)] !leading-[0.92] text-fg">
            Hammad Farooq
            <span className="sr-only">: AI/ML Engineer, Agentic AI and AGI Research</span>
          </h1>

          <p className="mt-5 max-w-[36rem] font-display text-[clamp(1.35rem,2.3vw,1.9rem)] font-medium leading-[1.2] tracking-[-0.03em] text-fg">
            AI/ML engineer building agentic systems businesses can trust,{" "}
            <span className="serif-accent text-[1.12em] text-accent">and testing where AI breaks.</span>
          </p>

          <p className="lead mt-4 max-w-[36rem]">
            I design LLM agents, multi-agent workflows and RAG systems, and ship them with evaluation, guardrails and human
            approval built in. My independent research covers AI safety and abstract reasoning.
          </p>

          <div className="rise mt-7 flex flex-wrap items-center gap-3" style={delay(0.1)}>
            <a href="#contact" data-topic="Remote role" className="btn btn-primary group">
              Hire me <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a href="#contact" data-topic="Freelance project" className="btn btn-ghost">
              Start a project
            </a>
            <a href={site.resume.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <FileText className="size-4" aria-hidden /> View résumé
            </a>
          </div>
          <SocialIcons className="mt-5 lg:mb-10" />
        </div>

        <figure className="relative mx-auto aspect-[1/1.02] w-full max-w-[17rem] sm:max-w-[21rem] lg:col-span-5 lg:max-w-[27rem]">
          <div
            aria-hidden
            className="absolute inset-x-[6%] bottom-0 top-[8%] rounded-t-full"
            style={{ background: "linear-gradient(170deg, var(--disc-from), var(--disc-to) 88%)" }}
          />
          <Image
            src="/brand/portrait-800.webp"
            alt="Hammad Farooq, AI/ML Engineer and Data Scientist"
            width={800}
            height={800}
            priority
            className="absolute inset-x-0 bottom-0 h-auto w-full select-none"
            draggable={false}
          />
        </figure>
      </div>

      <div className="border-y border-line bg-bg-2/60">
        <ul className="shell grid gap-x-10 py-3 md:grid-cols-3 md:py-6">
          {pillars.map((p) => (
            <li key={p.href} className="border-b border-line last:border-0 md:border-0">
              <a href={p.href} className="group block py-3.5 md:py-0">
                <span className="flex items-center gap-2 font-display text-[1.15rem] font-semibold leading-tight tracking-[-0.025em] text-fg group-hover:text-accent">
                  {p.title}
                  <ArrowRight className="size-4 shrink-0 text-accent transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
                <span className="mt-1.5 block text-[0.9rem] leading-relaxed text-muted">{p.body}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
