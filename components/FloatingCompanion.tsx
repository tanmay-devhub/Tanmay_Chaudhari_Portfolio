"use client";
import { useState, useEffect, useRef, useCallback } from "react";

const SECTIONS: { id: string; label: string }[] = [
  { id: "hero", label: "Welcome!" },
  { id: "about", label: "About me" },
  { id: "education", label: "Education" },
  { id: "projects", label: "My work" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Tech stack" },
  { id: "contact", label: "Say hi!" },
];

interface Pos {
  x: number;
  y: number;
}

export default function FloatingCompanion() {
  const [mounted, setMounted] = useState(false);
  const [section, setSection] = useState("hero");
  const [blink, setBlink] = useState(false);
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [pos, setPos] = useState<Pos>({ x: 0, y: 0 });
  const [tilt, setTilt] = useState(0);

  const targetRef = useRef<Pos>({ x: 0, y: 0 });
  const currentRef = useRef<Pos>({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const driftRef = useRef(0);

  const getTargetPos = useCallback(() => {
    const scrollPct =
      window.scrollY /
      Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const drift = Math.sin(driftRef.current) * (vw * 0.06);

    const side = Math.floor(scrollPct * 8) % 2 === 0 ? 1 : -1;
    const baseX = side === 1 ? vw - 90 : 30;

    const yMin = 100;
    const yMax = vh - 120;
    const yRange = yMax - yMin;
    const wave = Math.sin(scrollPct * Math.PI * 4) * 0.3 + 0.5;
    const baseY = yMin + wave * yRange;

    return { x: baseX + drift, y: baseY };
  }, []);

  useEffect(() => {
    setMounted(true);
    const initial = getTargetPos();
    currentRef.current = initial;
    targetRef.current = initial;
    setPos(initial);
  }, [getTargetPos]);

  useEffect(() => {
    if (!mounted) return;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      driftRef.current += dt * 0.5;
      targetRef.current = getTargetPos();

      const lerp = 1 - Math.pow(0.03, dt);
      currentRef.current = {
        x: currentRef.current.x + (targetRef.current.x - currentRef.current.x) * lerp,
        y: currentRef.current.y + (targetRef.current.y - currentRef.current.y) * lerp,
      };

      const scrollPct =
        window.scrollY /
        Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);

      setPos({ x: currentRef.current.x, y: currentRef.current.y });
      setTilt(Math.sin(scrollPct * Math.PI * 6) * 8);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [mounted, getTargetPos]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setSection(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 180);
    }, 3200 + Math.random() * 2000);
    return () => clearInterval(id);
  }, []);

  if (!mounted) return null;

  const label = SECTIONS.find((s) => s.id === section)?.label ?? "Hi!";

  return (
    <div
      className={`floating-companion${bubbleVisible ? " hovered" : ""}`}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px) rotate(${tilt}deg)`,
      }}
      onMouseEnter={() => setBubbleVisible(true)}
      onMouseLeave={() => setBubbleVisible(false)}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      role="button"
      tabIndex={-1}
      aria-label="Scroll to top"
    >
      <div className={`companion-bubble${bubbleVisible ? " show" : ""}`}>
        {label}
      </div>

      <svg viewBox="0 0 64 82" className="companion-svg">
        <defs>
          <radialGradient id="c-screen" cx="0.5" cy="0.3" r="0.6">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.05" />
          </radialGradient>
        </defs>

        {/* Antenna */}
        <line x1="32" y1="8" x2="32" y2="18" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="32" cy="6" r="3.5" fill="var(--accent)">
          <animate attributeName="opacity" values="1;0.35;1" dur="2s" repeatCount="indefinite" />
        </circle>

        {/* Head */}
        <rect x="12" y="18" width="40" height="28" rx="8" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="1.5" />

        {/* Eyes */}
        {blink ? (
          <>
            <line x1="19" y1="33" x2="29" y2="33" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="35" y1="33" x2="45" y2="33" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="24" cy="33" r="4.5" fill="var(--accent)">
              <animate attributeName="opacity" values="1;0.65;1" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="40" cy="33" r="4.5" fill="var(--accent)">
              <animate attributeName="opacity" values="1;0.65;1" dur="3s" begin="0.4s" repeatCount="indefinite" />
            </circle>
          </>
        )}

        {/* Body */}
        <rect x="16" y="50" width="32" height="22" rx="6" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.55" />

        {/* Screen */}
        <rect x="22" y="54" width="20" height="13" rx="3" fill="url(#c-screen)" stroke="var(--accent)" strokeWidth="0.8" strokeOpacity="0.4" />
        <circle cx="32" cy="60.5" r="2.5" fill="var(--accent)" fillOpacity="0.45" />

        {/* Arms */}
        <g>
          <line x1="14" y1="55" x2="7" y2="64" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.55" />
          <animateTransform attributeName="transform" type="rotate" values="0 14 55;-6 14 55;0 14 55" dur="3s" repeatCount="indefinite" />
        </g>
        <g>
          <line x1="50" y1="55" x2="57" y2="64" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.55" />
          <animateTransform attributeName="transform" type="rotate" values="0 50 55;6 50 55;0 50 55" dur="3s" begin="0.3s" repeatCount="indefinite" />
        </g>

        {/* Legs */}
        <line x1="26" y1="72" x2="26" y2="80" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.5" />
        <line x1="38" y1="72" x2="38" y2="80" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.5" />
      </svg>
    </div>
  );
}
