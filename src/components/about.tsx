import Image from "next/image";
import { education } from "@/content/experience";
import { principles } from "@/content/expertise";
import { site } from "@/content/site";
import photo from "@/assets/hammad-farooq.webp";
import { Reveal } from "./reveal";
import { ScrollWords } from "./scroll-words";

const facts = [
  { k: "Experience", v: "3+ years in production AI & ML", s: "Since May 2023" },
  { k: "Based in", v: site.location, s: "Working remotely, worldwide" },
  { k: "Education", v: education[0].degree, s: education[0].institution },
  { k: "Focus", v: "GenAI · RAG · Agents · ML", s: "Plus data science & analytics" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative section">
      <div className="shell">
        <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="flex items-center gap-3 pt-3">
              <span className="label-num">(01)</span>
              <span className="label">About</span>
            </p>
            <h2 id="about-title" className="sr-only">
              About Hammad Farooq
            </h2>
          </Reveal>
          <div className="lg:col-span-9">
            <ScrollWords
              className="display text-[clamp(1.9rem,4.1vw,3.75rem)] !font-medium !leading-[1.08] !tracking-[-0.035em] text-fg"
              text="I turn complex business requirements into *practical* AI — RAG assistants that cite their sources, agents that know when to stop, and models that forecast what matters. Three years of shipping for international clients, *remotely.*"
            />
          </div>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-14 md:mt-16 lg:grid-cols-12">
          {/* Portrait plate */}
          <Reveal className="w-full max-w-[20rem] sm:max-w-[24rem] lg:col-span-4 lg:max-w-none">
            <figure className="relative">
              <div className="relative overflow-hidden rounded-[1.75rem] bg-bg-2 shadow-[var(--shadow-lift)]">
                <Image
                  src={photo}
                  alt="Hammad Farooq"
                  placeholder="blur"
                  sizes="(min-width: 1024px) 28vw, (min-width: 640px) 60vw, 92vw"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-[0.8rem] text-muted">
                <span>{site.fullName}</span>
                <span>{site.location}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal className="space-y-5 text-[1.07rem] leading-[1.75] text-fg-2">
              <p>
                <span className="font-semibold text-fg">I’m a data scientist and AI/ML engineer</span> who owns projects
                from the first look at the data to a monitored service in production. Since 2023 I’ve worked remotely with
                international clients at seKer AI, building LLM agents, RAG systems and machine-learning models for finance,
                real estate, legal-tech and healthcare — and built predictive models and LLM automations for enterprise
                clients at IT Loops.
              </p>
              <p className="text-muted">
                Remote work is how I’ve always worked: I take a loose requirement, ask the right questions, agree a measurable
                goal and keep clients and engineering teams up to date in clear writing. Outside client work I compete on
                Kaggle — including a silver medal, 32nd of 2,673 teams — and bring what works back into production.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-line pt-8">
                {facts.map((f) => (
                  <div key={f.k}>
                    <dt className="label">{f.k}</dt>
                    <dd className="mt-2 font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.02em] text-fg md:text-[1.3rem]">
                      {f.v}
                    </dd>
                    <dd className="mt-1 text-[0.85rem] text-muted">{f.s}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        {/* Principles */}
        <div className="mt-14 md:mt-20">
          <Reveal>
            <p className="label mb-8">How I work</p>
          </Reveal>
          <ol className="grid border-t border-line md:grid-cols-2 xl:grid-cols-4">
            {principles.map((p, i) => (
              <li
                key={p.title}
                className="list-none border-b border-line py-8 md:px-8 md:odd:border-r xl:border-b-0 xl:border-r xl:first:pl-0 xl:last:border-r-0 md:[&:nth-child(odd)]:pl-0"
              >
                <Reveal delay={i * 0.06}>
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-5 font-display text-[1.4rem] font-semibold leading-tight tracking-[-0.03em] text-fg">{p.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{p.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
