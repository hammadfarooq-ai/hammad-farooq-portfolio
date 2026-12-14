"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, FileText } from "lucide-react";
import { nav, site, socials } from "@/content/site";
import { socialIcon } from "./brand-icons";
import { Avatar } from "./avatar";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader({ home = true }: { home?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    if (!home) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const href = (h: string) => (home ? h : `/${h}`);

  // Close the menu first, then scroll once the body scroll-lock is released.
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, h: string) => {
    setOpen(false);
    if (!home) return;
    e.preventDefault();
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        document.getElementById(h.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", h);
      }),
    );
  };

  const desktopNav = nav.filter((n) => n.href !== "#contact");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="shell flex h-[4.25rem] items-center justify-between gap-6 md:h-20">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} — home`} onClick={() => setOpen(false)}>
          <Avatar size={40} priority />
          <span className="leading-none">
            <span className="block whitespace-nowrap font-display text-[1.05rem] font-semibold tracking-[-0.03em] text-fg">
              Hammad Farooq
            </span>
            <span className="mt-1 hidden whitespace-nowrap text-[0.72rem] text-muted min-[400px]:block">Data Scientist · AI/ML Engineer</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {desktopNav.map((n) => {
              const isActive = active === n.href.slice(1);
              return (
                <li key={n.href}>
                  <a
                    href={href(n.href)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative py-2 text-[0.88rem] font-medium transition-colors ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {n.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute -bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a href={href("#contact")} data-topic="Remote role" className="btn btn-primary hidden !px-5 !py-3 sm:inline-flex">
            Let’s talk
          </a>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative flex h-10 items-center gap-2.5 rounded-full border border-line-strong pl-4 pr-3.5 text-[0.85rem] font-medium text-fg lg:hidden"
          >
            {open ? "Close" : "Menu"}
            <span aria-hidden className="relative block h-2.5 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-all duration-500 ${open ? "top-1/2 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-all duration-500 ${open ? "top-1/2 -rotate-45" : "top-full"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="h-[calc(100dvh-4.25rem)] overflow-y-auto bg-bg md:h-[calc(100dvh-5rem)] lg:hidden"
          >
            <nav aria-label="Mobile" className="shell flex min-h-full flex-col justify-between gap-10 pb-8 pt-6">
              <ul>
                {nav.map((n, i) => (
                  <motion.li
                    key={n.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.045, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={href(n.href)}
                      onClick={(e) => goTo(e, n.href)}
                      className="group flex items-baseline justify-between border-b border-line py-3.5"
                    >
                      <span className="display text-[2.35rem] text-fg transition-colors group-hover:text-accent sm:text-5xl">
                        {n.label}
                      </span>
                      <span className="font-mono text-xs text-faint">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="space-y-5">
                <div className="grid grid-cols-2 gap-3">
                  <a href={href("#contact")} data-topic="Remote role" onClick={(e) => goTo(e, "#contact")} className="btn btn-primary">
                    Hire me
                  </a>
                  <a
                    href={href("#contact")}
                    data-topic="Freelance project"
                    onClick={(e) => goTo(e, "#contact")}
                    className="btn btn-ghost"
                  >
                    Start a project
                  </a>
                </div>
                <a href={site.resume.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full !font-medium">
                  <FileText className="size-4" aria-hidden /> View résumé
                </a>
                <div className="flex items-center justify-between gap-4 border-t border-line pt-5">
                  <a href={`mailto:${site.email}`} className="text-sm font-medium text-fg">
                    {site.email}
                  </a>
                  <div className="flex items-center gap-2 text-sm text-muted">
                    Theme <ThemeToggle />
                  </div>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {socials.map((s) => {
                    const Icon = socialIcon[s.key];
                    return (
                      <li key={s.key}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-[0.8rem] text-fg-2"
                        >
                          <Icon className="size-3.5" /> {s.label}
                          <ArrowUpRight className="size-3 text-faint" aria-hidden />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
