import type { ReactNode } from "react";

/** Fades and lifts children as they scroll into view. Pure CSS (.reveal in globals.css). */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
