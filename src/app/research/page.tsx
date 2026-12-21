import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { interests, research } from "@/content/research";
import { shareImage, site } from "@/content/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArcChart, GuardrailChart } from "@/components/research-charts";

const title = "AGI, Reasoning & AI Safety Research";
const description =
  "Independent experiments by Hammad Farooq: guardrail robustness, ARC-AGI-3 agents and agent evaluation tasks, with public code, methods and limits.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/research/" },
  openGraph: { title: `${title} · ${site.name}`, description, url: "/research/", images: [shareImage] },
  twitter: { card: "summary_large_image", title: `${title} · ${site.name}`, description, images: [shareImage] },
};

export default function ResearchPage() {
  return (
    <>
      <SiteHeader home={false} />
      <main id="main" tabIndex={-1} className="outline-none">
        <div className="shell pb-16 pt-24 md:pb-24 md:pt-28">
          <nav aria-label="Breadcrumb">
            <Link href="/#research" className="group inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-fg">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden /> Back to portfolio
            </Link>
          </nav>

          <header className="mt-8 max-w-[48rem]">
            <h1 className="display text-[clamp(2.5rem,5.5vw,4.5rem)] !leading-[0.98] text-fg">
              Exploring the <span className="serif-accent text-accent">future of intelligence.</span>
            </h1>
            <p className="lead mt-5">
              Alongside building AI systems for businesses, I test how agents reason, how safety layers fail and how much of a
              score is noise. The experiments here are independent work, not peer-reviewed research, and each entry says what it
              does not show.
            </p>
          </header>

          <div className="mt-12 border-t border-line">
            {research.map((r) => (
              <article
                key={r.slug}
                id={r.slug}
                className="grid scroll-mt-20 gap-x-12 gap-y-6 border-b border-line py-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.8rem] text-muted">
                    <span className="rounded-full border border-line-strong px-2.5 py-0.5 font-medium text-fg-2">{r.status}</span>
                    {r.date}
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-fg">
                    {r.title}
                  </h2>
                  <p className="mt-1.5 text-[0.86rem] text-muted">{r.theme}</p>
                  <dl className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3">
                    {r.facts.map((f) => (
                      <div key={f.label} className="flex flex-col-reverse justify-end">
                        <dt className="text-[0.78rem] leading-snug text-muted">{f.label}</dt>
                        <dd className="font-display text-[1.35rem] font-semibold tracking-[-0.03em] text-fg">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                  {r.href && (
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6">
                      {r.linkLabel}
                      <span className="sr-only">: {r.title} (opens in a new tab)</span>
                      <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  )}
                </div>

                <div className="space-y-5 text-[0.98rem] leading-relaxed text-muted lg:col-span-7">
                  <p className="text-[1.12rem] leading-[1.55] text-fg-2">{r.question}</p>
                  <ul className="space-y-2.5">
                    {r.method.map((m) => (
                      <li key={m} className="grid grid-cols-[1.1rem_1fr]">
                        <span aria-hidden className="mt-[0.75em] h-px w-2.5 bg-accent" />
                        {m}
                      </li>
                    ))}
                  </ul>
                  <p>
                    <span className="font-semibold text-fg">Result. </span>
                    {r.finding}
                  </p>
                  {r.slug === "guardrail-robustness" && <GuardrailChart />}
                  {r.slug === "arc-agi-3" && <ArcChart />}
                  <p>
                    <span className="font-semibold text-fg">Limits. </span>
                    {r.limits}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <section aria-labelledby="interests-title" className="mt-14">
            <h2 id="interests-title" className="font-display text-[1.6rem] font-semibold tracking-[-0.03em] text-fg">
              Questions I follow
            </h2>
            <p className="mt-1.5 text-[0.95rem] text-muted">Areas of interest, not claims of results.</p>
            <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
              {interests.map((i) => (
                <li key={i.title}>
                  <h3 className="font-display text-[1.12rem] font-semibold tracking-[-0.02em] text-fg">{i.title}</h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{i.body}</p>
                </li>
              ))}
            </ul>
            <Link href="/#contact" className="btn btn-primary mt-9">
              Propose a collaboration
            </Link>
          </section>
        </div>
      </main>
      <SiteFooter home={false} />
    </>
  );
}
