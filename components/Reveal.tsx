"use client";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { useRevealTrigger, type RevealTrigger } from "./useRevealTrigger";

interface RevealProps {
  text: string;
  /** "inview" (default) starts when scrolled into view; "mount" on load, after the intro; "immediate" on load, never waiting */
  trigger?: RevealTrigger;
  /** ms before the first word moves */
  startDelay?: number;
  /** stagger offset, so several <Reveal>s in one sentence read as one continuous wave */
  from?: number;
  /** ms between words */
  stagger?: number;
  /** extra content appended inside the last word, so it rides in with it (e.g. an accent-coloured ".") */
  tail?: ReactNode;
  className?: string;
}

/**
 * Editorial line-mask reveal: each word slides up from behind an invisible edge.
 * Text is fully readable without JS and with reduced motion (see .rv in globals.css).
 */
export default function Reveal({
  text,
  trigger = "inview",
  startDelay = 0,
  from = 0,
  stagger = 55,
  tail,
  className,
}: RevealProps) {
  const [ref, playing] = useRevealTrigger<HTMLSpanElement>(trigger);
  const words = text.split(" ");

  return (
    <span
      ref={ref}
      className={`rv${playing ? " play" : ""}${className ? " " + className : ""}`}
      style={{ "--rv-delay": `${startDelay}ms`, "--rv-stagger": `${stagger}ms` } as CSSProperties}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          {i > 0 ? " " : null}
          <span className="rv-mask">
            <span className="rv-word" style={{ "--i": from + i } as CSSProperties}>
              {w}
              {i === words.length - 1 ? tail : null}
            </span>
          </span>
        </Fragment>
      ))}
    </span>
  );
}
