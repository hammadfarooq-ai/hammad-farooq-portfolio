import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { archive, certificates, totalCredentials } from "@/content/credentials";
import { SectionHead } from "./section-head";
import { Reveal } from "./reveal";

const PREVIEW = 4;

/** Home-page preview of the credentials; the full gallery lives on /certifications. */
export function Credentials() {
  const preview = certificates.slice(0, PREVIEW);

  return (
    <section id="credentials" aria-labelledby="credentials-title" className="section relative border-t border-line">
      <div className="shell">
        <SectionHead
          num="07"
          label="Certifications"
          id="credentials-title"
          title={
            <>
              Learning, <span className="serif-accent text-accent">verified.</span>
            </>
          }
          intro="IBM, Google and Microsoft professional certificates in AI engineering and data science — each one verifiable with the issuer."
          aside={
            <p className="flex shrink-0 items-baseline gap-3">
              <span className="display text-[3.5rem] text-fg md:text-[4.5rem]">{totalCredentials}</span>
              <span className="max-w-[8rem] text-[0.82rem] leading-snug text-muted">certificates earned since 2023</span>
            </p>
          }
        />

        {/* One row: swipeable on phones, four across on desktop. */}
        <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:-mx-10 md:px-10 md:mt-14 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0">
          {preview.map((c) => (
            <li key={c.slug} className="w-[72%] shrink-0 snap-start list-none sm:w-[44%] lg:w-auto">
              <Link href="/certifications/" className="group block">
                <span className="dots relative block aspect-[4/3] overflow-hidden rounded-[1.25rem] border border-line bg-bg-2 transition-colors duration-500 group-hover:border-line-strong">
                  <Image
                    src={c.image.replace(/\.webp$/, "-thumb.webp")}
                    alt={`${c.title} certificate issued by ${c.issuer} to Hammad Farooq`}
                    width={640}
                    height={495}
                    loading="lazy"
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 44vw, 72vw"
                    className="absolute left-1/2 top-1/2 w-[80%] -translate-x-1/2 -translate-y-1/2 rotate-[-2deg] rounded-[4px] shadow-[var(--shadow-lift)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-0 group-hover:scale-[1.05]"
                  />
                </span>
                <span className="mt-3 block text-[0.72rem] font-medium uppercase tracking-[0.12em] text-faint">{c.kind}</span>
                <span className="mt-1 block text-[0.98rem] font-semibold leading-snug text-fg group-hover:text-accent">{c.title}</span>
                <span className="mt-0.5 block text-[0.85rem] text-muted">
                  {c.issuer} · {c.date}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-[0.92rem] text-muted">
            <BadgeCheck className="size-4 shrink-0 text-accent" aria-hidden />
            {certificates.length} featured certificates and {archive.length} further courses, each with the original PDF and a
            verification link.
          </p>
          <Link href="/certifications/" className="btn btn-primary group shrink-0 self-start sm:self-auto">
            View all certifications
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
