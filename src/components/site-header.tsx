"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import { nav, site } from "@/content/site";
import { Avatar } from "./avatar";
import { SocialIcons } from "./social-icons";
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
      <div className="shell flex h-16 items-center justify-between gap-3 sm:gap-6">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} — home`} onClick={() => setOpen(false)}>
          <Avatar size={38} priority />
          <span className="leading-none">
            <span className="block whitespace-nowrap font-display text-[1.05rem] font-semibold tracking-[-0.03em] text-fg">
              Hammad Farooq
            </span>
            <span className="mt-1 hidden whitespace-nowrap text-[0.72rem] text-muted min-[400px]:block">AI/ML Engineer · Agentic AI</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-7">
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
                      <span aria-hidden
                        className="absolute -bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent"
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
          <a href={href("#contact")} data-topic="Remote role" className="btn btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            Let’s talk
          </a>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative flex h-10 items-center gap-2.5 rounded-full border border-line-strong px-3 min-[400px]:pl-4 min-[400px]:pr-3.5 text-[0.85rem] font-medium text-fg lg:hidden"
          >
            <span className="max-[399.98px]:sr-only">{open ? "Close" : "Menu"}</span>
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

      {open && (
        <div id="mobile-menu" className="rise h-[calc(100dvh-4rem)] overflow-y-auto bg-bg lg:hidden">
          <nav aria-label="Mobile" className="shell flex min-h-full flex-col justify-between gap-8 pb-8 pt-4">
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={href(n.href)}
                    onClick={(e) => goTo(e, n.href)}
                    className="display block border-b border-line py-3.5 text-[1.6rem] text-fg transition-colors hover:text-accent"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-3">
                <a href={href("#contact")} data-topic="Remote role" onClick={(e) => goTo(e, "#contact")} className="btn btn-primary">
                  Hire me
                </a>
                <a href={site.resume.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <FileText className="size-4" aria-hidden /> Résumé
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                <a href={`mailto:${site.email}`} className="text-sm font-medium text-fg">
                  {site.email}
                </a>
                <SocialIcons />
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
