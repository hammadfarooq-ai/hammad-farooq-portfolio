import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav, site, socials } from "@/content/site";
import { BackToTop } from "./back-to-top";
import { Avatar } from "./avatar";

export function SiteFooter({ home = true }: { home?: boolean }) {
  const year = new Date().getFullYear();
  const href = (h: string) => (home ? h : `/${h}`);
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-2">
      <div className="shell grid gap-12 pb-10 pt-16 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-5">
          <div className="flex items-center gap-4">
            <Avatar size={56} />
            <div>
              <p className="font-display text-xl font-semibold tracking-[-0.03em] text-fg">{site.name}</p>
              <p className="text-sm text-muted">{site.role}</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-muted">
            Open to remote roles and freelance projects. RAG systems, LLM agents, predictive models and analytics — based
            in {site.location}, working worldwide.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="group mt-6 inline-flex items-center gap-2 font-display text-[1.35rem] font-medium tracking-[-0.02em] text-fg"
          >
            <span className="link-line">{site.email}</span>
            <ArrowUpRight className="size-4 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="label mb-4">Navigate</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.95rem]">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={href(n.href)} className="text-fg-2 hover:text-accent">
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/certifications/" className="text-fg-2 hover:text-accent">
                All certificates
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="label mb-4">Elsewhere</p>
          <ul className="space-y-2.5 text-[0.95rem]">
            {socials.map((s) => (
              <li key={s.key}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-fg-2 hover:text-accent">
                  {s.label} <ArrowUpRight className="size-3.5 opacity-50 group-hover:opacity-100" aria-hidden />
                </a>
              </li>
            ))}
            <li>
              <a href={site.resume.href} target="_blank" rel="noopener noreferrer" className="text-fg-2 hover:text-accent">
                View résumé
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden className="shell select-none">
        <p className="display translate-y-[0.18em] whitespace-nowrap text-center text-[clamp(4rem,15.5vw,15rem)] leading-[0.8] text-fg/[0.07]">
          Hammad Farooq
        </p>
      </div>

      <div className="relative border-t border-line">
        <div className="shell flex flex-col gap-3 py-6 text-[0.82rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-5">
            <Link href={home ? "#top" : "/"} className="hover:text-fg">
              {home ? "Home" : "Back to portfolio"}
            </Link>
            <BackToTop />
          </p>
        </div>
      </div>
    </footer>
  );
}
