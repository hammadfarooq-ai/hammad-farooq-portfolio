"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { reviews, type Review } from "@/content/reviews";
import { LinkedinIcon } from "./brand-icons";
import { SectionHead } from "./section-head";

/** Quotes longer than this start clamped, with a button to read the rest. */
const LONG = 240;

const initials = (name: string) => {
  const parts = name.split(" ");
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return `${parts[0][0]}${last}`.toUpperCase();
};

export function Reviews() {
  const row = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = row.current;
    const card = el?.firstElementChild;
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.clientWidth + 16), behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "grid size-11 place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-accent hover:text-accent";

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="relative border-t border-line section">
      <div className="shell">
        <SectionHead
          num="09"
          label="Reviews"
          id="reviews-title"
          title={
            <>
              In their <span className="serif-accent text-accent">own words.</span>
            </>
          }
          intro="What clients and colleagues say about working with me."
          aside={
            <div className="flex gap-2">
              <button type="button" onClick={() => scroll(-1)} aria-label="Previous reviews" className={arrow}>
                <ArrowLeft className="size-4" aria-hidden />
              </button>
              <button type="button" onClick={() => scroll(1)} aria-label="Next reviews" className={arrow}>
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </div>
          }
        />

        <ul
          ref={row}
          tabIndex={0}
          aria-label="Reviews, scrolls sideways"
          className="no-scrollbar relative -mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 items-start gap-4 overflow-x-auto px-5 py-1 md:mx-0 md:scroll-px-0 md:px-0"
        >
          {reviews.map((r) => (
            <li key={r.name} className="w-[86%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/2.6)]">
              <ReviewCard review={r} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ReviewCard({ review: r }: { review: Review }) {
  const [open, setOpen] = useState(false);
  const long = r.quote.join(" ").length > LONG;

  return (
    <figure className="panel flex min-h-[19.5rem] flex-col p-5 md:p-6">
      {r.rating && (
        <p className="mb-3 flex gap-0.5 text-accent">
          {Array.from({ length: r.rating }, (_, i) => (
            <Star key={i} className="size-4 fill-current" aria-hidden />
          ))}
          <span className="sr-only">Rated {r.rating} out of 5</span>
        </p>
      )}
      <blockquote className={`space-y-3 text-[0.96rem] leading-relaxed text-fg-2 ${long && !open ? "line-clamp-5" : ""}`}>
        {r.quote.map((p, i) => (
          <p key={p}>
            {i === 0 && "“"}
            {p}
            {i === r.quote.length - 1 && "”"}
          </p>
        ))}
      </blockquote>
      {long && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-2 self-start py-1 text-[0.86rem] font-semibold text-fg hover:text-accent"
        >
          {open ? "Show less" : "Read full review"}
          <span className="sr-only"> from {r.name}</span>
        </button>
      )}
      <figcaption className="mt-auto flex items-start gap-3.5 pt-5">
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft font-display text-[0.9rem] font-semibold text-accent"
        >
          {initials(r.name)}
        </span>
        <span className="min-w-0">
          <span className="block font-display text-[1.05rem] font-semibold leading-tight tracking-[-0.02em] text-fg">{r.name}</span>
          {r.title && <span className="mt-1 block text-[0.83rem] leading-snug text-fg-2">{r.title}</span>}
          <span className="mt-0.5 block text-[0.8rem] text-muted">{[r.relationship, r.date].filter(Boolean).join(" · ")}</span>
        </span>
        {r.source === "LinkedIn" && (
          <span className="ml-auto shrink-0 pt-0.5 text-faint" title="LinkedIn recommendation">
            <LinkedinIcon className="size-4" />
            <span className="sr-only">LinkedIn recommendation</span>
          </span>
        )}
      </figcaption>
    </figure>
  );
}
