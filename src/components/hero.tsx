"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { site } from "@/content/site";

const ease = [0.16, 1, 0.3, 1] as const;

const proof = [
  { value: "3+ yrs", label: "Production AI & ML, remote, since 2023" },
  { value: "32 / 2,673", label: "Kaggle silver medal — Deep Past Challenge" },
  { value: "Speaker", label: "AI Technologies Summer School 2026" },
];

const specialisms = [
  "Generative AI",
  "RAG systems",
  "LLM agents",
  "Machine learning",
  "Forecasting",
  "Data science",
  "Analytics",
  "Intelligent automation",
  "MLOps",
];

export function Hero() {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -50]);
  const archY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 30]);

  const rise = (delay: number, y = 32) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: 1.1, delay, ease } };
  const line = (delay: number) =>
    reduce ? {} : { initial: { y: "105%" }, animate: { y: "0%" }, transition: { duration: 1.2, delay, ease } };

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[25%] -top-[20%] -z-10 aspect-square w-[80rem] max-w-[160vw] rounded-full opacity-80 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-accent-soft), transparent 62%)" }}
      />

      <div className="shell grid gap-x-12 gap-y-12 pb-20 pt-28 md:pt-32 lg:min-h-[100svh] lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:content-end lg:gap-y-7 lg:pt-32">
        {/* ——— Identity (name) ——— */}
        <div className="relative z-10 lg:col-span-7 lg:row-start-1 lg:self-end">
          <motion.div {...rise(0.05, 16)} className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-surface/60 py-1.5 pl-2.5 pr-4 text-[0.8rem] font-medium text-fg backdrop-blur">
              <span className="relative grid size-2 place-items-center">
                <span className="absolute size-2 animate-ping rounded-full bg-accent/60 motion-reduce:hidden" />
                <span className="size-2 rounded-full bg-accent" />
              </span>
              {site.availability}
            </span>
            <span className="text-[0.8rem] text-muted">{site.location} · works worldwide (UTC+5)</span>
          </motion.div>

          <h1 id="hero-title" className="mt-8 md:mt-10">
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span {...line(0.12)} className="display block text-[clamp(4.2rem,10.4vw,9.4rem)] leading-[0.88]">
                Hammad
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                {...line(0.22)}
                className="display flex items-end gap-[0.2em] text-[clamp(4.2rem,10.4vw,9.4rem)] leading-[0.88]"
              >
                Farooq
                <span aria-hidden className="serif-accent mb-[0.2em] hidden text-[0.22em] leading-none text-accent sm:inline">
                  (AI/ML)
                </span>
              </motion.span>
            </span>
            <span className="sr-only"> — Data Scientist, AI/ML and Generative AI Engineer</span>
          </h1>
        </div>

        {/* ——— Portrait stage ——— */}
        <div ref={stage} className="relative pb-8 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center lg:pb-0">
          <figure className="relative mx-auto aspect-[5/6] w-full max-w-[30rem] lg:max-w-[min(100%,58svh)]">
            {/* Arch window */}
            <motion.div
              style={{ y: archY, background: "linear-gradient(170deg, var(--disc-from), var(--disc-to) 88%)" }}
              initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 1.3, delay: 0.15, ease }}
              className="absolute inset-x-[5%] bottom-0 top-[17%] overflow-hidden rounded-t-[999px] shadow-[var(--shadow-lift)]"
            >
              <svg
                aria-hidden
                viewBox="0 0 400 480"
                className="absolute inset-0 size-full opacity-25"
                preserveAspectRatio="xMidYMid slice"
              >
                {[70, 120, 170, 220, 270, 320].map((r) => (
                  <circle key={r} cx="200" cy="210" r={r} fill="none" stroke="white" strokeWidth="0.75" />
                ))}
              </svg>
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/30 to-transparent" />
            </motion.div>

            {/* Portrait — head rises out of the arch */}
            <motion.div
              style={{ y: portraitY }}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.3, delay: 0.35, ease }}
              className="absolute inset-x-0 bottom-0"
            >
              <Image
                src="/brand/portrait-chest.webp"
                alt="Hammad Farooq, Data Scientist and AI/ML Engineer"
                width={1000}
                height={1000}
                priority
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="h-auto w-full select-none"
                draggable={false}
              />
            </motion.div>

            {/* Annotations */}
            <motion.div {...rise(0.9, 12)} aria-hidden className="absolute left-0 top-[34%] hidden items-center gap-2 sm:flex lg:-translate-x-[14%]">
              <span className="rounded-full border border-line-strong bg-surface/90 px-3 py-1.5 text-[0.75rem] font-medium text-fg shadow-[var(--shadow-card)] backdrop-blur">
                Data Scientist
              </span>
              <span className="h-px w-8 bg-line-strong" />
            </motion.div>
            <motion.div {...rise(1, 12)} aria-hidden className="absolute right-0 top-[50%] hidden items-center gap-2 sm:flex lg:translate-x-[10%]">
              <span className="h-px w-8 bg-line-strong" />
              <span className="rounded-full border border-line-strong bg-surface/90 px-3 py-1.5 text-[0.75rem] font-medium text-fg shadow-[var(--shadow-card)] backdrop-blur">
                Generative AI
              </span>
            </motion.div>

            {/* Availability card */}
            <motion.div
              {...rise(1.1, 16)}
              className="panel absolute -bottom-8 left-1/2 w-[min(17.5rem,88%)] -translate-x-1/2 p-4 sm:left-auto sm:right-[-3%] sm:translate-x-0"
            >
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">Currently open to</p>
              <ul className="mt-2.5 space-y-2 text-[0.88rem] font-medium text-fg">
                <li className="flex items-center justify-between gap-3">
                  Remote roles <span className="text-[0.74rem] font-normal text-accent">Data · AI/ML · GenAI</span>
                </li>
                <li className="flex items-center justify-between gap-3">
                  Freelance projects <span className="text-[0.74rem] font-normal text-accent">Worldwide</span>
                </li>
              </ul>
              <a
                href={site.links.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-1 border-t border-line pt-3 text-[0.78rem] text-muted hover:text-fg"
              >
                Also hire me on Upwork <ArrowUpRight className="size-3" aria-hidden />
              </a>
            </motion.div>
          </figure>
        </div>

        {/* ——— Pitch ——— */}
        <div className="relative z-10 lg:col-span-7 lg:row-start-2">
          <motion.p
            {...rise(0.42)}
            className="max-w-[34rem] font-display text-[1.5rem] font-medium leading-[1.18] tracking-[-0.03em] text-fg md:text-[1.9rem]"
          >
            Data scientist &amp; AI/ML engineer. I build AI systems businesses can trust{" "}
            <span className="serif-accent text-[1.12em] text-accent">— and teams can ship.</span>
          </motion.p>

          <motion.p {...rise(0.5)} className="lead mt-5 max-w-[36rem]">
            RAG assistants, LLM agents, predictive models and analytics — delivered remotely for international clients in
            finance, real estate, legal-tech and healthcare. Bring me onto your remote team, or hand me your project and
            I’ll take it from requirements to a deployed, monitored system.
          </motion.p>

          <motion.div {...rise(0.58)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#contact" data-topic="Remote role" className="btn btn-primary group">
              Hire me <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a href="#contact" data-topic="Freelance project" className="btn btn-ghost">
              Start a project
            </a>
            <a
              href={site.resume.href}
              target="_blank" rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-2 py-3 text-[0.93rem] font-medium text-fg-2 hover:text-accent"
            >
              <FileText className="size-4" aria-hidden />
              <span className="link-line">View résumé</span>
            </a>
          </motion.div>

          <motion.dl {...rise(0.68)} className="mt-10 grid max-w-[40rem] grid-cols-3 border-t border-line pt-6">
            {proof.map((p, i) => (
              <div key={p.value} className={i ? "border-l border-line pl-4 md:pl-6" : "pr-4"}>
                <dt className="sr-only">{p.label}</dt>
                <dd className="font-display text-[1.3rem] font-semibold tracking-[-0.03em] text-fg md:text-[1.7rem]">{p.value}</dd>
                <dd className="mt-1 text-[0.74rem] leading-snug text-muted md:text-[0.8rem]">{p.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

      </div>

      {/* Specialisms ticker */}
      <div className="relative overflow-hidden border-y border-line bg-bg-2/70 py-4 md:py-5">
        <p className="sr-only">Specialisms: {specialisms.join(", ")}</p>
        <div aria-hidden className="flex w-max animate-marquee motion-reduce:animate-none">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 items-center">
              {specialisms.map((s) => (
                <li
                  key={s}
                  className="flex items-center whitespace-nowrap font-display text-[1.25rem] font-medium tracking-[-0.03em] text-fg md:text-[1.6rem]"
                >
                  <span className="px-6 md:px-9">{s}</span>
                  <span className="serif-accent text-accent">✳</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
