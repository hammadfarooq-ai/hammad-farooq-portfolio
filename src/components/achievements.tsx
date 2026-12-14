import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { achievements } from "@/content/achievements";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

export function Achievements() {
  const featured = achievements.filter((a) => a.image);
  const rest = achievements.filter((a) => !a.image);

  return (
    <section id="achievements" aria-labelledby="achievements-title" className="relative border-t border-line bg-bg-2 py-28 md:py-40">
      <div className="shell">
        <SectionHead
          num="06"
          label="Recognition"
          id="achievements-title"
          title={
            <>
              Tested in public, <span className="serif-accent text-accent">on the record.</span>
            </>
          }
          intro="Competitions and invitations with independent results — each one linked to the certificate or code behind it."
        />

        <div className="mt-16 space-y-6 md:mt-24">
          {featured.map((a, i) => (
            <Reveal key={a.id} className="panel grid overflow-hidden lg:grid-cols-12">
              <div className={`relative flex items-center justify-center bg-bg p-8 dots md:p-12 lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                {a.image && (
                  <a
                    href={a.links?.[0]?.href ?? a.image.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open certificate: ${a.title}`}
                    className="group block w-full max-w-[34rem]"
                  >
                    <Image
                      src={a.image.src}
                      alt={a.image.alt}
                      width={a.image.width}
                      height={a.image.height}
                      sizes="(min-width: 1024px) 40vw, 90vw"
                      className={`h-auto w-full rounded-md shadow-[var(--shadow-lift)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-0 group-hover:scale-[1.02] ${
                        i % 2 ? "rotate-[1.5deg]" : "-rotate-[1.5deg]"
                      }`}
                    />
                  </a>
                )}
              </div>
              <div className="flex flex-col justify-center p-8 md:p-12 lg:col-span-6">
                <p className="text-[0.8rem] font-medium text-accent">
                  {a.kicker}
                  {a.date ? <span className="text-muted"> · {a.date}</span> : null}
                </p>
                {a.metric && (
                  <p className="mt-6">
                    <span className="display block text-[clamp(3.4rem,7vw,6rem)] text-fg">{a.metric.value}</span>
                    <span className="mt-2 block text-[0.92rem] text-muted">{a.metric.label}</span>
                  </p>
                )}
                <h3 className="mt-8 font-display text-[1.5rem] font-semibold leading-tight tracking-[-0.03em] text-fg md:text-[1.8rem]">{a.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{a.body}</p>
                {a.links && (
                  <div className="mt-7 flex flex-wrap gap-4">
                    {a.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-[0.92rem] font-semibold text-fg"
                      >
                        <span className="link-line">{l.label}</span>
                        <ArrowUpRight className="size-4 text-accent" aria-hidden />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((a, i) => (
            <li key={a.id} className="list-none">
              <Reveal delay={i * 0.06} className="panel flex h-full flex-col p-8 md:p-10">
                <p className="text-[0.8rem] font-medium text-accent">{a.kicker}</p>
                {a.metric && (
                  <p className="mt-5">
                    <span className="display block text-[clamp(2.6rem,4.6vw,4rem)] text-fg">{a.metric.value}</span>
                    <span className="mt-1.5 block text-[0.88rem] text-muted">{a.metric.label}</span>
                  </p>
                )}
                <h3 className="mt-6 font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.03em] text-fg">{a.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{a.body}</p>
                {a.links && (
                  <div className="mt-auto flex flex-wrap gap-4 pt-6">
                    {a.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-[0.92rem] font-semibold text-fg"
                      >
                        <span className="link-line">{l.label}</span>
                        <ArrowUpRight className="size-4 text-accent" aria-hidden />
                      </a>
                    ))}
                  </div>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
