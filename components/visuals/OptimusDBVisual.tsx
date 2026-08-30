"use client";
import { useState, useEffect } from "react";

export default function OptimusDBVisual() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setStage((v) => (v + 1) % 4), 1400);
    return () => clearInterval(t);
  }, []);

  return (
    <svg viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="odb-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--grid)" strokeWidth="1" />
        </pattern>
        <marker id="odb-arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect width="600" height="260" fill="url(#odb-grid)" />

      {/* Title */}
      <text x="20" y="26" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent)">
        OPTIMUSDB · AI SQL QUERY OPTIMIZER
      </text>

      {/* Slow query card */}
      <g transform="translate(20, 50)">
        <rect width="170" height="96" rx="8" fill="var(--bg-card)" stroke="var(--border)" />
        <text x="12" y="16" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-faint)">SLOW QUERY</text>
        <text x="12" y="34" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text)">SELECT * FROM orders</text>
        <text x="12" y="46" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text)">JOIN lineitem ON ...</text>
        <text x="12" y="58" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-mute)">WHERE date &gt; &apos;2024-01&apos;</text>
        <rect x="12" y="70" width="70" height="16" rx="4" fill="var(--bg-elev)" stroke="var(--border)" />
        <text x="20" y="81" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-faint)">seq scan</text>
        <text x="92" y="82" fontFamily="var(--font-mono)" fontSize="10" fill="var(--text)">4.7s</text>
      </g>

      {/* Arrow → analyzer */}
      <line x1="192" y1="98" x2="216" y2="98" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#odb-arrow)" />

      {/* Analyzer pipeline */}
      <g transform="translate(220, 50)">
        <rect width="180" height="96" rx="8" fill="var(--bg-card)" stroke="var(--accent)" strokeOpacity="0.5" />
        <text x="12" y="16" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)">ANALYZE</text>
        {[
          { t: "EXPLAIN ANALYZE parse", c: stage >= 0 },
          { t: "deterministic detect", c: stage >= 1 },
          { t: "LLM rewrite (Groq)", c: stage >= 2 },
          { t: "benchmark + cleanup", c: stage >= 3 },
        ].map((row, i) => (
          <g key={i} transform={`translate(12, ${30 + i * 15})`}>
            <circle cx="4" cy="0" r="3" fill={row.c ? "var(--accent)" : "var(--text-faint)"}>
              {stage === i && (
                <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" />
              )}
            </circle>
            <text x="14" y="3" fontFamily="var(--font-mono)" fontSize="8" fill={row.c ? "var(--text)" : "var(--text-faint)"}>
              {row.t}
            </text>
          </g>
        ))}
      </g>

      {/* Arrow → optimized */}
      <line x1="402" y1="98" x2="426" y2="98" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#odb-arrow)" />

      {/* Optimized query card */}
      <g transform="translate(430, 50)">
        <rect
          width="150"
          height="96"
          rx="8"
          fill={stage === 3 ? "var(--accent-faint)" : "var(--bg-card)"}
          stroke={stage === 3 ? "var(--accent)" : "var(--border)"}
          strokeOpacity={stage === 3 ? 0.6 : 1}
        />
        <text x="12" y="16" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)">OPTIMIZED</text>
        <text x="12" y="32" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text)">+CREATE INDEX</text>
        <text x="12" y="44" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-mute)">  ON orders(date, id)</text>
        <text x="12" y="60" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-mute)">rewrite subquery</text>
        <rect x="12" y="70" width="60" height="16" rx="4" fill="var(--bg-elev)" stroke="var(--border)" />
        <text x="20" y="81" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)">idx scan</text>
        <text x="80" y="82" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent)">100ms</text>
      </g>

      {/* Speedup badge */}
      <g transform="translate(430, 156)">
        <rect
          width="150"
          height="30"
          rx="6"
          fill={stage === 3 ? "var(--accent)" : "var(--bg-elev)"}
          stroke="var(--accent)"
          strokeOpacity={stage === 3 ? 1 : 0.4}
        />
        <text
          x="75"
          y="20"
          fontFamily="var(--font-mono)"
          fontSize="12"
          fill={stage === 3 ? "var(--accent-text)" : "var(--accent)"}
          textAnchor="middle"
        >
          47.4× FASTER
        </text>
      </g>

      {/* Safety rail */}
      <g transform="translate(20, 200)">
        <rect width="560" height="40" rx="8" fill="var(--bg-elev)" stroke="var(--border)" />
        <text x="12" y="16" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-faint)">SAFETY</text>
        {[
          "UUID temp indexes",
          "auto cleanup + leak detect",
          "SQL allowlist parser",
          "8s / 60s timeouts",
        ].map((label, i) => (
          <g key={i} transform={`translate(${12 + i * 138}, 26)`}>
            <circle cx="4" cy="0" r="3" fill="var(--accent)" />
            <text x="12" y="3" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-mute)">
              {label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
