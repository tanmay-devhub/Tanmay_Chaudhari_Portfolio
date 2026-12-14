"use client";
import { useState, useEffect, useRef } from "react";
import Reveal from "./Reveal";

const STATS = [
  { value: 9, suffix: "+", label: "Projects Shipped" },
  { value: 25, suffix: "K RPS", label: "Rate Limiter Throughput" },
  { value: 85, suffix: "%", label: "FSDP Scaling Efficiency" },
  { value: 2, suffix: "+", label: "Research Works" },
];

function Counter({
  target,
  suffix,
  running,
}: {
  target: number;
  suffix: string;
  running: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!running) return;
    const duration = 1500;
    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(ease * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, target]);

  return (
    <span className="stat-value">
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className={`stats-bar${started ? " stats-visible" : ""}`} ref={ref}>
      <div className="container stats-inner">
        {STATS.map((s, i) => (
          <div className="stat-item" key={s.label} style={{ transitionDelay: `${i * 0.1}s` }}>
            <Counter target={s.value} suffix={s.suffix} running={started} />
            <span className="stat-label"><Reveal text={s.label} /></span>
          </div>
        ))}
      </div>
    </div>
  );
}
