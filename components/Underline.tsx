"use client";
import type { CSSProperties, ReactNode } from "react";
import { useRevealTrigger, type RevealTrigger } from "./useRevealTrigger";

interface UnderlineProps {
  children: ReactNode;
  trigger?: RevealTrigger;
  /** ms before the pen starts drawing (time it after the words have landed) */
  delay?: number;
  className?: string;
}

/**
 * A hand-drawn pen stroke under a word, drawn on when it enters view:
 * a margin note in a field notebook.
 */
export default function Underline({ children, trigger = "inview", delay = 500, className }: UnderlineProps) {
  const [ref, playing] = useRevealTrigger<HTMLSpanElement>(trigger);

  return (
    <span
      ref={ref}
      className={`ul${playing ? " play" : ""}${className ? " " + className : ""}`}
      style={{ "--ul-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
      <svg className="ul-svg" viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength={1} d="M3 10.5 C 38 6.5, 80 5.5, 118 7 S 178 9.5, 197 5.5" />
        <path pathLength={1} className="ul-second" d="M14 13.5 C 60 10.5, 120 10, 186 11" />
      </svg>
    </span>
  );
}
