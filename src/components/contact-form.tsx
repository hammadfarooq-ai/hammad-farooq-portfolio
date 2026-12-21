"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, ArrowRight, Check, Loader2 } from "lucide-react";
import { contactTopics, site } from "@/content/site";
import { cleanContact, contactFields, contactLimits, validateContact, type ContactErrors, type ContactField } from "@/lib/contact";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string; mailto?: string };

const FAILED = "Sorry, your message wasn’t sent. Please try again, or use one of the options below.";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const sending = useRef(false);
  // One id per message: retrying the same text can't produce a second email. Cleared on edit.
  const requestId = useRef<string | null>(null);

  // Any link on the page with data-topic fills in the subject, unless the visitor wrote their own.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const topic = (e.target as Element | null)?.closest<HTMLElement>("[data-topic]")?.dataset.topic;
      const subject = formRef.current?.elements.namedItem("subject") as HTMLInputElement | null;
      if (!topic || !subject) return;
      if (!subject.value || (contactTopics as readonly string[]).includes(subject.value)) {
        subject.value = topic;
        requestId.current = null;
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const showErrors = (form: HTMLFormElement, next: ContactErrors) => {
    setErrors(next);
    const first = contactFields.find((k) => next[k]);
    if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending.current) return;
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form));
    const input = cleanContact(raw);
    const invalid = validateContact(input);
    showErrors(form, invalid);
    if (Object.keys(invalid).length) {
      setStatus({ kind: "idle" });
      return;
    }

    sending.current = true;
    setStatus({ kind: "sending" });
    requestId.current ??= crypto.randomUUID?.() ?? null;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(input.subject)}&body=${encodeURIComponent(`${input.message}\n\n${input.name}`)}`;

    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...input, website: raw.website, requestId: requestId.current }),
        signal: AbortSignal.timeout(20_000),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string; errors?: ContactErrors } | null;
      if (res.ok && json?.ok === true) {
        form.reset();
        requestId.current = null;
        setStatus({ kind: "sent" });
      } else if (res.status === 422 && json?.errors) {
        showErrors(form, json.errors);
        setStatus({ kind: "error", message: json.error ?? "Please check the highlighted fields." });
      } else {
        setStatus({ kind: "error", message: res.status === 429 && json?.error ? json.error : FAILED, mailto });
      }
    } catch {
      setStatus({ kind: "error", message: FAILED, mailto });
    } finally {
      sending.current = false;
    }
  };

  const onChange = (e: FormEvent<HTMLFormElement>) => {
    requestId.current = null;
    const name = (e.target as HTMLInputElement).name as ContactField;
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status.kind === "sent") setStatus({ kind: "idle" });
  };

  const busy = status.kind === "sending";

  const field = (name: ContactField) => ({
    id: `contact-${name}`,
    name,
    required: true,
    readOnly: busy,
    maxLength: contactLimits[name],
    className: "field",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <form ref={formRef} onSubmit={submit} onChange={onChange} noValidate aria-label="Contact form" className="panel p-5 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Name" error={errors.name}>
          <input {...field("name")} autoComplete="name" placeholder="Your full name" />
        </Field>
        <Field name="email" label="Email" error={errors.email}>
          <input {...field("email")} type="email" autoComplete="email" placeholder="you@company.com" />
        </Field>
        <Field name="subject" label="Subject" error={errors.subject} className="sm:col-span-2">
          <input {...field("subject")} list="contact-topics" autoComplete="off" placeholder="Remote role, freelance project, consulting…" />
          <datalist id="contact-topics">
            {contactTopics.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </Field>
        <Field name="message" label="Message" error={errors.message} className="sm:col-span-2">
          <textarea {...field("message")} rows={6} placeholder="The role or project, your timeline and any data you already have" />
        </Field>
      </div>

      {/* Honeypot: hidden from people and screen readers; submissions that fill it are rejected. */}
      <div aria-hidden className="absolute size-px overflow-hidden [clip-path:inset(50%)]">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.84rem] text-muted">All fields are required. I’ll reply to the email you give.</p>
        <button type="submit" disabled={busy} className="btn btn-primary group shrink-0 disabled:pointer-events-none disabled:opacity-60">
          {busy ? (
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

      <div role="status">
        {status.kind === "sent" && (
          <p className="mt-5 flex items-start gap-2.5 rounded-xl bg-accent-soft p-4 text-[0.92rem] text-fg">
            <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
            Thanks, your message has been sent. I’ll reply to the email address you gave.
          </p>
        )}
        {status.kind === "error" && (
          <div className="mt-5 rounded-xl border border-accent p-4 text-[0.92rem] text-fg">
            <p className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              {status.message}
            </p>
            {status.mailto && (
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={status.mailto} className="btn btn-ghost !py-2.5">
                  Open in your email app
                </a>
                <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !py-2.5">
                  WhatsApp
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  error,
  className = "",
  children,
}: {
  name: ContactField;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={`contact-${name}`} className="text-[0.88rem] font-medium text-fg">
        {label}
      </label>
      {children}
      {error && (
        <p id={`contact-${name}-error`} className="mt-1.5 text-[0.84rem] text-accent">
          {error}
        </p>
      )}
    </div>
  );
}
