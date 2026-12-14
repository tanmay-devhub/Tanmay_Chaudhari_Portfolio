"use client";
import { useEffect, useRef } from "react";

/**
 * Kinetic custom cursor: an instant dot + a smooth-trailing ring that
 * grows when hovering interactive elements. Hidden on touch / reduced-motion.
 */
export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    // hide the native pointer only once we know the custom cursor is running
    document.documentElement.classList.add("kn-cursor-on");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let visible = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      if (!visible) {
        visible = true;
        ring.classList.add("visible");
        dot.classList.add("visible");
      }
      const interactive = (e.target as HTMLElement)?.closest(
        "a, button, input, textarea, [role='button'], .project-card, .skill-pill"
      );
      ring.classList.toggle("hovering", !!interactive);
    };

    const onLeave = () => {
      visible = false;
      ring.classList.remove("visible");
      dot.classList.remove("visible");
    };

    const loop = () => {
      // ease the ring toward the pointer for a trailing feel
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("kn-cursor-on");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="kn-cursor" aria-hidden="true" />
      <div ref={dotRef} className="kn-cursor-dot" aria-hidden="true" />
    </>
  );
}
