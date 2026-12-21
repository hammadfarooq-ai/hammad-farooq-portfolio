import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { achievements } from "@/content/achievements";
import { archive, certificates, totalCredentials } from "@/content/credentials";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

const PREVIEW = 4;
const thumb = (src: string) => src.replace(/\.webp$/, "-thumb.webp");

/** Recognition and certificates together; the full certificate gallery lives on /certifications. */
export function Credentials() {
  return (
    <section id="credentials" aria-labelledby="credentials-title" className="section relative border-t border-line bg-bg-2">
      <div className="shell">
        <SectionHead
          num="08"
          label="Recognition & certifications"
          id="credentials-title"
          title={
            <>
              Tested in public, <span className="serif-accent text-accent">on the record.</span>
            </>
          }
          intro="Competitions, invitations and professional certificates, linked to the evidence behind them."
        />

        <ul id="achievements" className="swipe mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {achievements.map((a) => (
            <li key={a.id}>
              <Reveal className="panel flex h-full flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[0.8rem] font-medium text-accent">
                      {a.kicker}
                      {a.date && <span className="text-muted"> · {a.date}</span>}
                    </p>
                    {a.metric && (
                      <p className="mt-2">
                        <span className="display block text-[1.9rem] text-fg">{a.metric.value}</span>
                        <span className="mt-1 block text-[0.8rem] text-muted">{a.metric.label}</span>
                      </p>
                    )}
                  </div>
                  {a.image && (
                    <Image
                      src={thumb(a.image.src)}
                      alt={a.image.alt}
                      width={92}
                      height={65}
                      loading="lazy"
                      className="shrink-0 rounded-[3px] shadow-[var(--shadow-card)]"
                    />
                  )}
                </div>
                <h3 className="mt-4 font-display text-[1.08rem] font-semibold leading-tight tracking-[-0.02em] text-fg">{a.title}</h3>
                <p className="mt-1.5 text-[0.86rem] leading-relaxed text-muted">{a.body}</p>
                {a.links?.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-auto inline-flex items-center gap-1 self-start pt-4 text-[0.86rem] font-semibold text-fg"
                  >
                    <span className="link-line">{l.label}</span>
                    <span className="sr-only">: {a.title}</span>
                    <ArrowUpRight className="size-3.5 text-accent" aria-hidden />
                  </a>
                ))}
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h3 className="font-display text-[1.5rem] font-semibold tracking-[-0.03em] text-fg">
              {totalCredentials} certificates since 2023
            </h3>
            <p className="mt-1 text-[0.9rem] text-muted">
              {certificates.length} featured and {archive.length} further courses are listed, most with an issuer verification link.
            </p>
          </div>
          <Link href="/certifications/" className="btn btn-primary group self-start md:self-auto">
            View all certifications
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>

        <ul className="swipe-2 mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {certificates.slice(0, PREVIEW).map((c) => (
            <li key={c.slug}>
              <a
                href={c.verifyUrl ?? c.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center gap-4 rounded-xl border border-line p-3 transition-colors hover:border-line-strong"
              >
                <Image
                  src={thumb(c.image)}
                  alt=""
                  width={88}
                  height={68}
                  loading="lazy"
                  className="shrink-0 rounded-[3px] shadow-[var(--shadow-card)]"
                />
                <span>
                  <span className="block text-[0.92rem] font-semibold leading-snug text-fg group-hover:text-accent">{c.title}</span>
                  <span className="mt-0.5 block text-[0.8rem] text-muted">
                    {c.kind} · {c.date}
                  </span>
                  <span className="sr-only">, verify with the issuer (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
