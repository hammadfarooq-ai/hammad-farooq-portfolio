"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, ArrowUpRight, CalendarDays, Check, Copy, FileText, Loader2, Phone } from "lucide-react";
import { contactTopics, site, socials, type ContactTopic } from "@/content/site";
import { socialIcon } from "./brand-icons";
import { Reveal } from "./reveal";

/** PHP endpoint on Hostinger (public/api/contact.php) that sends the message through Resend. */
const CONTACT_ENDPOINT = "/api/contact.php";

type Status =
  | { kind: "idle" | "sending" | "sent" }
  | { kind: "error"; message: string; mailto?: string };

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [reason, setReason] = useState<ContactTopic>(contactTopics[1]);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  // Any CTA on the page with data-topic preselects the matching topic here.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-topic]");
      const topic = el?.dataset.topic as ContactTopic | undefined;
      if (topic && (contactTopics as readonly string[]).includes(topic)) setReason(topic);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const field = (k: string) => String(data.get(k) ?? "").trim();
    const name = field("name");
    const email = field("email");
    const company = field("company");
    const message = field("message");

    // Prefilled email, offered if the server can't send (e.g. on `npm run dev`, where PHP doesn't run).
    const subject = `${reason} — ${name}${company ? ` (${company})` : ""}`;
    const body = `${message}\n\n— ${name}${company ? `, ${company}` : ""}${email ? `\n${email}` : ""}`;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ topic: reason, name, email, company, message, website: field("website") }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (res.ok && json?.ok) {
        form.reset();
        setStatus({ kind: "sent" });
        return;
      }
      // 422/429 carry a message meant for the visitor; anything else is a server-side problem.
      const visitorFixable = res.status === 422 || res.status === 429;
      setStatus({
        kind: "error",
        message: visitorFixable && json?.error ? json.error : "Sorry, the message couldn’t be sent from here.",
        mailto: visitorFixable ? undefined : mailto,
      });
    } catch {
      setStatus({ kind: "error", message: "Sorry, the message couldn’t be sent from here.", mailto });
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line section">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-1/2 left-1/2 -z-10 aspect-square w-[70rem] max-w-[180vw] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-accent-soft), transparent 60%)" }}
      />
      <div className="shell">
        <Reveal>
          <p className="flex items-center gap-3">
            <span className="label-num">(08)</span>
            <span className="label">Contact</span>
          </p>
          <h2 id="contact-title" className="display mt-8 text-[clamp(3.6rem,11vw,10rem)] !leading-[0.86] text-fg">
            Let’s work
            <br />
            <span className="serif-accent text-accent">together.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.06} className="mt-12 flex flex-col gap-6 border-y border-line py-8 md:flex-row md:items-center md:justify-between">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex min-w-0 items-center gap-3 font-display text-[clamp(1.5rem,4.2vw,3.4rem)] font-semibold tracking-[-0.04em] text-fg"
          >
            <span className="link-line truncate">{site.email}</span>
            <ArrowUpRight
              className="size-[0.8em] shrink-0 text-accent transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
              aria-hidden
            />
          </a>
          <button type="button" onClick={copy} className="btn btn-ghost shrink-0 self-start md:self-auto" aria-live="polite">
            {copied ? <Check className="size-4 text-accent" aria-hidden /> : <Copy className="size-4" aria-hidden />}
            {copied ? "Copied" : "Copy email"}
          </button>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="lead max-w-md">
              Hiring for a remote Data Scientist or AI/ML Engineer role? Have a project that needs an AI assistant, agent,
              predictive model or analytics? Tell me a little about it and I’ll get back to you.
            </p>

            <ul className="mt-10 border-t border-line">
              <Item href={site.links.calendly} external icon={<CalendarDays className="size-4" aria-hidden />} k="Book a call" v="30-minute intro on Calendly" />
              <Item href={site.phoneHref} icon={<Phone className="size-4" aria-hidden />} k="Phone / WhatsApp" v={site.phone} />
              <Item
                href={site.resume.href}
                external
                icon={<FileText className="size-4" aria-hidden />}
                k="For recruiters"
                v="View résumé"
              />
            </ul>

            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Profiles">
              {socials.map((s) => {
                const Icon = socialIcon[s.key];
                return (
                  <li key={s.key}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-[0.85rem] font-medium text-fg-2 transition-colors hover:border-fg hover:text-fg"
                    >
                      <Icon className="size-4" /> {s.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form onSubmit={submit} className="panel relative p-6 md:p-10">
              <fieldset>
                <legend className="label">I’m getting in touch about</legend>
                <div className="mt-4 flex flex-wrap gap-2">
                  {contactTopics.map((r) => (
                    <label
                      key={r}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-[0.88rem] font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
                        reason === r ? "border-fg bg-fg text-bg" : "border-line-strong text-fg-2 hover:border-fg"
                      }`}
                    >
                      <input type="radio" name="reason" value={r} checked={reason === r} onChange={() => setReason(r)} className="sr-only" />
                      {r}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="label">Your name</span>
                  <input name="name" required maxLength={100} autoComplete="name" className="field" />
                </label>
                <label className="block">
                  <span className="label">Your email</span>
                  <input name="email" type="email" required maxLength={200} autoComplete="email" className="field" />
                </label>
              </div>
              <label className="mt-6 block">
                <span className="label">Company (optional)</span>
                <input name="company" maxLength={120} autoComplete="organization" className="field" />
              </label>
              {/* Honeypot: hidden from people and screen readers; bots that fill it are ignored. */}
              <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <label className="mt-6 block">
                <span className="label">Message</span>
                <textarea
                  name="message"
                  required
                  maxLength={5000}
                  rows={5}
                  className="field resize-none"
                  placeholder={
                    reason === "Remote role"
                      ? "The role, team and how you found me…"
                      : "What you’d like to build, your timeline and any data you already have…"
                  }
                />
              </label>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[0.8rem] text-muted">Your message goes straight to {site.email}.</p>
                <button type="submit" disabled={status.kind === "sending"} className="btn btn-primary group disabled:opacity-60">
                  {status.kind === "sending" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
                    </>
                  ) : (
                    <>
                      Send message <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </>
                  )}
                </button>
              </div>

              <div aria-live="polite" role="status">
                {status.kind === "sent" && (
                  <p className="mt-6 flex items-start gap-2.5 rounded-2xl bg-accent-soft p-4 text-[0.92rem] text-fg">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                    Thanks, your message is on its way. I’ll get back to you at the email you gave.
                  </p>
                )}
                {status.kind === "error" && (
                  <div className="mt-6 rounded-2xl border border-line-strong p-4 text-[0.92rem] text-fg">
                    <p className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                      {status.message}
                    </p>
                    {status.mailto && (
                      <a href={status.mailto} className="btn btn-ghost mt-4 !py-2.5">
                        Send it with your email app instead
                      </a>
                    )}
                  </div>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Item({
  href,
  icon,
  k,
  v,
  external,
  download,
}: {
  href: string;
  icon: React.ReactNode;
  k: string;
  v: string;
  external?: boolean;
  download?: string;
}) {
  return (
    <li className="border-b border-line">
      <a
        href={href}
        download={download}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex items-center justify-between gap-4 py-5"
      >
        <span className="flex items-center gap-4">
          <span className="grid size-10 place-items-center rounded-full border border-line-strong text-accent">{icon}</span>
          <span>
            <span className="label block">{k}</span>
            <span className="mt-0.5 block font-medium text-fg">{v}</span>
          </span>
        </span>
        <ArrowUpRight className="size-4 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden />
      </a>
    </li>
  );
}
