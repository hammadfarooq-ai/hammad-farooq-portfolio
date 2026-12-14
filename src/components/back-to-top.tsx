"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const toTop = () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  document.getElementById("main")?.focus({ preventScroll: true });
};

/** Inline footer link plus a floating button that appears after scrolling. */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 1.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <button type="button" onClick={toTop} className="inline-flex items-center gap-1.5 hover:text-fg">
        Back to top <ArrowUp className="size-3.5" aria-hidden />
      </button>
      <button
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        tabIndex={show ? 0 : -1}
        className={`fixed bottom-5 right-5 z-40 grid size-11 place-items-center rounded-full border border-line-strong bg-surface/90 text-fg shadow-[var(--shadow-card)] backdrop-blur transition-all duration-500 hover:border-accent hover:text-accent md:bottom-8 md:right-8 ${
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="size-4" />
      </button>
    </>
  );
}
