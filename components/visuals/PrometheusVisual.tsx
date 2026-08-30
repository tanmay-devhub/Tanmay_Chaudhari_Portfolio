"use client";
import { useState, useEffect } from "react";

export default function PrometheusVisual() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setStage((v) => (v + 1) % 6), 1200);
    return () => clearInterval(t);
  }, []);

  const steps = [
    { label: "describe problem", icon: "📝" },
    { label: "upload CSV", icon: "📄" },
    { label: "LLM designs pipeline", icon: "🧠" },
    { label: "E2B sandbox executes", icon: "⚡" },
    { label: "debug & retry loop", icon: "🔄" },
    { label: "deploy FastAPI + SHAP", icon: "🚀" },
  ];

  return (
    <svg viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="pm-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--grid)" strokeWidth="1" />
        </pattern>
        <linearGradient id="pm-flow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.8" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="600" height="260" fill="url(#pm-grid)" />

      {/* Title */}
      <text x="20" y="30" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent)">
        PROMETHEUS · AUTONOMOUS ML PIPELINE
      </text>

      {/* Pipeline steps */}
      {steps.map((s, i) => {
        const x = 20 + i * 96;
        const active = stage === i;
        const done = stage > i;
        return (
          <g key={i}>
            <g transform={`translate(${x}, 52)`}>
              <rect
                width="88"
                height="70"
                rx="8"
                fill="var(--bg-card)"
                stroke={active ? "var(--accent)" : done ? "var(--accent)" : "var(--border)"}
                strokeWidth={active ? 1.8 : 1}
                strokeOpacity={done && !active ? 0.5 : 1}
              />
              <text x="44" y="28" fontFamily="var(--font-sans)" fontSize="16" textAnchor="middle">
                {s.icon}
              </text>
              <text x="44" y="48" fontFamily="var(--font-mono)" fontSize="7" fill={active ? "var(--accent)" : "var(--text-mute)"} textAnchor="middle">
                {s.label.split(" ").slice(0, 2).join(" ")}
              </text>
              <text x="44" y="58" fontFamily="var(--font-mono)" fontSize="7" fill={active ? "var(--accent)" : "var(--text-mute)"} textAnchor="middle">
                {s.label.split(" ").slice(2).join(" ")}
              </text>
              {done && (
                <circle cx="78" cy="10" r="5" fill="var(--accent)">
                  <text x="78" y="13" fontSize="7" fill="var(--accent-text)" textAnchor="middle">✓</text>
                </circle>
              )}
              {active && (
                <circle cx="78" cy="10" r="4" fill="var(--accent)">
                  <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" />
                </circle>
              )}
            </g>
            {i < 5 && (
              <line
                x1={x + 88}
                y1={87}
                x2={x + 96}
                y2={87}
                stroke={stage > i ? "var(--accent)" : "var(--border)"}
                strokeWidth="1.5"
                strokeOpacity={stage > i ? 0.8 : 0.4}
              />
            )}
          </g>
        );
      })}

      {/* Agent loop visualization */}
      <g transform="translate(20, 146)">
        <rect width="260" height="90" rx="8" fill="var(--bg-card)" stroke="var(--border)" />
        <text x="12" y="18" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)">AGENT LOOP</text>
        {[
          { t: "LangChain → plan pipeline", c: stage >= 2 },
          { t: "E2B sandbox → run code", c: stage >= 3 },
          { t: "error? → debug & retry", c: stage >= 4 },
          { t: "success → deploy endpoint", c: stage >= 5 },
        ].map((row, i) => (
          <g key={i} transform={`translate(12, ${30 + i * 15})`}>
            <circle cx="4" cy="0" r="3" fill={row.c ? "var(--accent)" : "var(--text-faint)"} />
            <text x="14" y="3" fontFamily="var(--font-mono)" fontSize="8" fill={row.c ? "var(--text)" : "var(--text-faint)"}>
              {row.t}
            </text>
          </g>
        ))}
      </g>

      {/* Output */}
      <g transform="translate(300, 146)">
        <rect width="280" height="90" rx="8" fill={stage === 5 ? "var(--accent-faint)" : "var(--bg-card)"} stroke={stage === 5 ? "var(--accent)" : "var(--border)"} strokeOpacity={stage === 5 ? 0.6 : 1} />
        <text x="12" y="18" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)">OUTPUT</text>
        <text x="12" y="36" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-mute)">POST /predict</text>
        <text x="12" y="50" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-mute)">{'{'} &quot;prediction&quot;: 0.94, &quot;shap&quot;: [...] {'}'}</text>
        <rect x="12" y="60" width="100" height="20" rx="4" fill="var(--bg-elev)" stroke="var(--border)" />
        <text x="18" y="74" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-faint)">SHAP explanation</text>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={130 + i * 36} y={62} width={28} height={16} rx="3" fill="var(--bg-elev)" stroke="var(--border)">
            {stage === 5 && <animate attributeName="fill" values="var(--bg-elev);var(--accent-faint);var(--bg-elev)" dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />}
          </rect>
        ))}
      </g>
    </svg>
  );
}
