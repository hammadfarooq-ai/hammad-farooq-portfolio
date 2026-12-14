"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

/** A statement whose words ink in as it scrolls through the viewport. Words wrapped in *asterisks* get the accent. */
export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text.replaceAll("*", "")}</span>
      <span aria-hidden>
        {words.map((w, i) => {
          const accent = w.startsWith("*");
          const clean = w.replaceAll("*", "");
          return (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} reduce={!!reduce} accent={accent}>
              {clean}
            </Word>
          );
        })}
      </span>
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  reduce,
  accent,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  reduce: boolean;
  accent: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span style={{ opacity: reduce ? 1 : opacity }} className={accent ? "serif-accent text-[1.08em] text-accent" : undefined}>
        {children}
      </motion.span>{" "}
    </>
  );
}
