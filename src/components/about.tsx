import { education } from "@/content/experience";
import { principles } from "@/content/expertise";
import { site } from "@/content/site";
import { Reveal } from "./reveal";

const facts = [
  { k: "Focus", v: "Agents, LLMs, RAG, ML", s: "Plus evaluation & AI safety" },
  { k: "Open to", v: "Roles, consulting, research", s: "Remote, or relocation" },
  { k: "Education", v: education[0].degree, s: education[0].institution },
  { k: "Based in", v: site.location, s: "Working remotely, worldwide" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative section">
      <div className="shell">
        <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="flex items-center gap-3">
              <span className="label-num">(01)</span>
              <span className="label">About</span>
            </p>
            <h2 id="about-title" className="display mt-3 max-w-[20ch] text-[clamp(2.1rem,4vw,3.35rem)] !leading-[1.02] text-fg">
              I turn complex business requirements into <span className="serif-accent text-accent">practical AI.</span>
            </h2>
            <div className="mt-6 max-w-[42rem] space-y-4 text-[1.03rem] leading-[1.7] text-fg-2">
              <p>
                I own projects from the first look at the data to a monitored service in production. Since 2023 I’ve worked
                remotely with international clients at seKer AI, building LLM agents, RAG systems and machine-learning models,
                and delivered predictive models and LLM automations for enterprise clients at IT Loops.
              </p>
              <p className="text-muted">
                One question runs through my client work and my research: how do you know an AI system is right, and what does it
                do when it isn’t? So I measure before I claim, design systems that can decline to answer, and explain the
                trade-offs in plain language.
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:self-end">
            <dl className="panel grid grid-cols-2 gap-x-6 gap-y-6 p-6 md:p-7">
              {facts.map((f) => (
                <div key={f.k}>
                  <dt className="label">{f.k}</dt>
                  <dd className="mt-1 font-display text-[1.08rem] font-semibold leading-snug tracking-[-0.02em] text-fg">{f.v}</dd>
                  <dd className="mt-0.5 text-[0.82rem] leading-snug text-muted">{f.s}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal className="mt-10 border-t border-line pt-8 md:mt-12">
          <h3 className="sr-only">How I work</h3>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
            {principles.map((p) => (
              <li key={p.title}>
                <h4 className="font-display text-[1.12rem] font-semibold leading-tight tracking-[-0.02em] text-fg">{p.title}</h4>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
