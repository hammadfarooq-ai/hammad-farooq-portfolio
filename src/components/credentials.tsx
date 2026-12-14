"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, BadgeCheck, ChevronDown, ChevronLeft, ChevronRight, FileText, X } from "lucide-react";
import { archive, certCategories, certificates, totalCredentials, type CertCategory, type Certificate } from "@/content/credentials";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

type Filter = CertCategory | "All";

export function Credentials() {
  const [filter, setFilter] = useState<Filter>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const shown = filter === "All" ? certificates : certificates.filter((c) => c.category === filter);
  const current = openIndex !== null ? shown[openIndex] : null;

  const open = (i: number, el: HTMLElement) => {
    lastTrigger.current = el;
    setOpenIndex(i);
  };
  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setOpenIndex((i) => (i === null ? i : (i + dir + shown.length) % shown.length)),
    [shown.length],
  );

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (openIndex !== null && !d.open) d.showModal();
    if (openIndex === null && d.open) {
      d.close();
      lastTrigger.current?.focus();
    }
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, step]);

  return (
    <section id="credentials" aria-labelledby="credentials-title" className="relative border-t border-line py-28 md:py-40">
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
          intro="The certificates most relevant to AI and data work. Open any one to see the original and verify it with the issuer."
          aside={
            <p className="flex shrink-0 items-baseline gap-3">
              <span className="display text-[3.5rem] text-fg md:text-[4.5rem]">{totalCredentials}</span>
              <span className="max-w-[8rem] text-[0.82rem] leading-snug text-muted">certificates earned since 2023</span>
            </p>
          }
        />

        <div role="group" aria-label="Filter certifications" className="-mx-1 mt-14 flex gap-1.5 overflow-x-auto px-1 pb-1 md:mt-20">
          {(["All", ...certCategories] as Filter[]).map((c) => {
            const active = filter === c;
            const count = c === "All" ? certificates.length : certificates.filter((x) => x.category === c).length;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c)}
                className={`shrink-0 rounded-full border px-4 py-2 text-[0.85rem] font-medium transition-colors ${
                  active ? "border-fg bg-fg text-bg" : "border-line-strong text-fg-2 hover:border-fg"
                }`}
              >
                {c} <span className={active ? "text-bg/60" : "text-faint"}>{count}</span>
              </button>
            );
          })}
        </div>

        <motion.ul layout className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((c, i) => (
              <motion.li
                key={c.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="list-none"
              >
                <CertCard cert={c} onOpen={(el) => open(i, el)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal className="mt-16">
          <details className="group border-y border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-7 [&::-webkit-details-marker]:hidden">
              <span>
                <span className="block font-display text-[1.4rem] font-semibold tracking-[-0.02em] text-fg">More verified learning</span>
                <span className="mt-1 block text-[0.9rem] text-muted">
                  {archive.length} further courses from Microsoft, IBM, Google, DeepLearning.AI, Deloitte and others
                </span>
              </span>
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong text-fg transition-transform group-open:rotate-180">
                <ChevronDown className="size-4" aria-hidden />
              </span>
            </summary>
            <ul className="grid border-t border-line md:grid-cols-2">
              {archive.map((a) => (
                <li key={a.title} className="flex items-start justify-between gap-4 border-b border-line py-4 md:odd:border-r md:odd:pr-6 md:even:pl-6">
                  <div>
                    <p className="text-[0.92rem] text-fg">{a.title}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {a.issuer} · {a.date}
                      {a.credentialId && <span className="font-mono"> · ID {a.credentialId}</span>}
                    </p>
                  </div>
                  {a.verifyUrl && (
                    <a
                      href={a.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-fg-2 hover:text-accent"
                    >
                      Verify <ArrowUpRight className="size-3.5" aria-hidden />
                      <span className="sr-only">{a.title}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </details>
        </Reveal>
      </div>

      <dialog
        ref={dialog}
        onClose={close}
        onClick={(e) => e.target === dialog.current && close()}
        aria-labelledby="cert-dialog-title"
        className="m-auto max-h-[92dvh] w-[min(66rem,94vw)] overflow-hidden rounded-[1.75rem] border border-line-strong bg-surface p-0 text-fg shadow-[var(--shadow-lift)] backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        {current && (
          <CertDetail
            cert={current}
            onClose={close}
            onPrev={() => step(-1)}
            onNext={() => step(1)}
            position={`${(openIndex ?? 0) + 1} / ${shown.length}`}
          />
        )}
      </dialog>
    </section>
  );
}

function CertCard({ cert, onOpen }: { cert: Certificate; onOpen: (el: HTMLElement) => void }) {
  return (
    <article className="group flex h-full flex-col">
      <button
        type="button"
        onClick={(e) => onOpen(e.currentTarget)}
        className="dots relative block aspect-[4/3] overflow-hidden rounded-[1.25rem] border border-line bg-bg-2 text-left transition-colors duration-500 hover:border-line-strong"
        aria-label={`Preview certificate: ${cert.title}`}
      >
        <Image
          src={cert.image.replace(/\.webp$/, "-thumb.webp")}
          alt={`${cert.title} certificate issued by ${cert.issuer} to Hammad Farooq`}
          width={640}
          height={495}
          loading="lazy"
          sizes="(min-width: 1280px) 20vw, (min-width: 640px) 42vw, 88vw"
          className="absolute left-1/2 top-1/2 w-[80%] -translate-x-1/2 -translate-y-1/2 rotate-[-2deg] rounded-[4px] shadow-[var(--shadow-lift)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-0 group-hover:scale-[1.05]"
        />
        <span className="absolute bottom-3 right-3 rounded-full bg-fg px-3 py-1 text-[0.7rem] font-medium text-bg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          View
        </span>
      </button>
      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-faint">{cert.kind}</p>
        <h3 className="mt-1.5 text-[1rem] font-semibold leading-snug text-fg">{cert.title}</h3>
        <p className="mt-1 text-[0.85rem] text-muted">
          {cert.issuer} · {cert.date}
        </p>
        {cert.verifyUrl && (
          <a
            href={cert.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-1.5 self-start pt-3 text-[0.8rem] font-medium text-fg-2 hover:text-accent"
          >
            <BadgeCheck className="size-3.5 text-accent" aria-hidden /> Verify credential
            <span className="sr-only">: {cert.title}</span>
          </a>
        )}
        {!cert.verifyUrl && cert.credentialId && <p className="mt-auto pt-3 font-mono text-[0.7rem] text-faint">ID {cert.credentialId}</p>}
      </div>
    </article>
  );
}

function CertDetail({
  cert,
  onClose,
  onPrev,
  onNext,
  position,
}: {
  cert: Certificate;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  position: string;
}) {
  return (
    <div className="grid max-h-[92dvh] overflow-y-auto md:grid-cols-[1.6fr_1fr]">
      <div className="dots relative flex items-center bg-bg-2 p-5 md:p-8">
        <Image
          key={cert.slug}
          src={cert.image}
          alt={`${cert.title} certificate issued by ${cert.issuer} to Hammad Farooq`}
          width={1400}
          height={1082}
          sizes="(min-width: 768px) 60vw, 94vw"
          className="h-auto w-full rounded-[4px] shadow-[var(--shadow-lift)]"
          priority
        />
      </div>
      <div className="flex flex-col p-6 md:p-8">
        <div className="flex items-center justify-between">
          <p className="font-mono text-xs text-faint">{position}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="grid size-9 place-items-center rounded-full border border-line-strong text-fg hover:border-fg"
          >
            <X className="size-4" />
          </button>
        </div>
        <p className="mt-8 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-accent">{cert.kind}</p>
        <h3 id="cert-dialog-title" className="display mt-3 text-[1.9rem] !leading-[1.05] text-fg">
          {cert.title}
        </h3>
        <dl className="mt-8 space-y-4 text-sm">
          <Row label="Issued by" value={cert.issuer} />
          {cert.platform && cert.platform !== cert.issuer && <Row label="Platform" value={cert.platform} />}
          <Row label="Issued" value={cert.date} />
          {cert.courses && <Row label="Courses" value={`${cert.courses} courses`} />}
          {cert.credentialId && <Row label="Credential ID" value={cert.credentialId} mono />}
        </dl>
        <div className="mt-auto flex flex-col gap-2 pt-10">
          {cert.verifyUrl && (
            <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <BadgeCheck className="size-4" aria-hidden /> Verify with {cert.platform ?? cert.issuer}
            </a>
          )}
          <a href={cert.pdf} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <FileText className="size-4" aria-hidden /> Open original PDF
          </a>
          <div className="mt-4 flex justify-between">
            <button type="button" onClick={onPrev} className="inline-flex items-center gap-1 text-sm text-muted hover:text-fg">
              <ChevronLeft className="size-4" aria-hidden /> Previous
            </button>
            <button type="button" onClick={onNext} className="inline-flex items-center gap-1 text-sm text-muted hover:text-fg">
              Next <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between gap-6 border-b border-line pb-3">
      <dt className="text-muted">{label}</dt>
      <dd className={`text-right text-fg ${mono ? "break-all font-mono text-xs" : ""}`}>{value}</dd>
    </div>
  );
}
