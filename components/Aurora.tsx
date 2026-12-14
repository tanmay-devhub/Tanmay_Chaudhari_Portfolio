"use client";
import { useEffect, useRef } from "react";

/**
 * Aurora gradient mesh: slow-drifting sheets of pink/blue/violet light behind
 * the page. CSS-animated, with a subtle cursor parallax. Theme-adaptive.
 */
export default function Aurora() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let curSy = 0;
    let curScale = 1;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const loop = () => {
      // cursor parallax (desktop only)
      curX += (targetX - curX) * 0.04;
      curY += (targetY - curY) * 0.04;
      // scroll parallax: aurora sways + gently zooms as the page scrolls.
      // The sway is bounded (±8% of viewport height) so the oversized field
      // never slides far enough to expose its edges on long pages.
      const sy = window.scrollY || window.pageYOffset || 0;
      const targetSy = Math.sin(sy / 1400) * window.innerHeight * 0.08;
      const targetScale = 1 + Math.min(sy / 4000, 0.22);
      curSy += (targetSy - curSy) * 0.08;
      curScale += (targetScale - curScale) * 0.08;

      el.style.setProperty("--px", (curX * 26).toFixed(2) + "px");
      el.style.setProperty("--py", (curY * 26).toFixed(2) + "px");
      el.style.setProperty("--sy", curSy.toFixed(2) + "px");
      el.style.setProperty("--asc", curScale.toFixed(3));
      raf = requestAnimationFrame(loop);
    };

    if (fine) window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      if (fine) window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div ref={ref} className="aurora-bg" aria-hidden="true">
      <div className="aurora-field">
        <span className="aurora-layer a1" />
        <span className="aurora-layer a2" />
        <span className="aurora-layer a3" />
      </div>
      <span className="aurora-grain" />
    </div>
  );
}
