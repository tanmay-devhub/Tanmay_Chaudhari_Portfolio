"use client";
import { useEffect, useRef, useState } from "react";

export type RevealTrigger = "inview" | "mount" | "immediate";

/**
 * Returns [ref, playing]. `playing` flips to true once:
 *  - "mount": after hydration, or after the intro preloader finishes if it is showing
 *  - "immediate": right after hydration, never waiting for the intro (for the preloader itself)
 *  - "inview": when the element scrolls (nearly) into view
 * Reduced-motion users get `true` immediately (CSS also skips the animation).
 */
export function useRevealTrigger<T extends HTMLElement>(trigger: RevealTrigger = "inview") {
  const ref = useRef<T>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(true);
      return;
    }

    if (trigger === "immediate") {
      setPlaying(true);
      return;
    }

    if (trigger === "mount") {
      let cancelled = false;
      const go = () => !cancelled && setPlaying(true);
      // Preloader's effect may run after ours, so check on the next frame.
      const raf = requestAnimationFrame(() => {
        if (document.documentElement.dataset.intro === "playing") {
          window.addEventListener("intro:done", go, { once: true });
        } else {
          go();
        }
      });
      return () => {
        cancelled = true;
        cancelAnimationFrame(raf);
        window.removeEventListener("intro:done", go);
      };
    }

    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPlaying(true);
          obs.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [trigger]);

  return [ref, playing] as const;
}
