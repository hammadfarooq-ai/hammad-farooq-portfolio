"use client";

import type { MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

/**
 * Light/dark switch. Holds no React state: the current theme lives on <html data-theme>,
 * set before paint by the inline script in the root layout, so server and client markup
 * are identical (no hydration mismatch). Icons and labels swap purely with CSS.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next: Theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    const apply = () => {
      root.setAttribute("data-theme", next);
      root.style.colorScheme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* storage unavailable (private mode) — theme still applies for this visit */
      }
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };

    // Circular reveal from the button where View Transitions are supported.
    if (doc.startViewTransition && !reduce) {
      const { clientX: x, clientY: y } = e;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const t = doc.startViewTransition(apply);
      t.ready
        .then(() => {
          root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
            { duration: 650, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
          );
        })
        .catch(() => {});
      return;
    }

    root.classList.add("theme-anim");
    apply();
    window.setTimeout(() => root.classList.remove("theme-anim"), 500);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`group relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border border-line-strong text-fg transition-colors hover:border-fg ${className}`}
    >
      <Sun
        aria-hidden
        className="size-[1.05rem] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-45 dark:hidden"
      />
      <Moon
        aria-hidden
        className="hidden size-[1.05rem] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-rotate-12 dark:block"
      />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </button>
  );
}
