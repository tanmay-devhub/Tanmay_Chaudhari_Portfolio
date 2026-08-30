"use client";
import { useState, useEffect } from "react";

export default function RateLimiterVisual() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick((v) => v + 1), 900);
    return () => clearInterval(t);
  }, []);

  const nodes = [0, 1, 2];
  const active = tick % 3;

  return (
    <svg viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="rl-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--grid)" strokeWidth="1" />
        </pattern>
        <marker id="rl-arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect width="600" height="260" fill="url(#rl-grid)" />

      <text x="20" y="26" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent)">
        DISTRIBUTED RATE LIMITER · 25K RPS · 6.8ms p99
      </text>

      {/* Client requests */}
      <g transform="translate(20, 60)">
        <rect width="120" height="140" rx="8" fill="var(--bg-card)" stroke="var(--border)" />
        <text x="12" y="18" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-faint)">CLIENTS</text>
        {[0, 1, 2, 3, 4].map((i) => {
          const allowed = (tick + i) % 4 !== 3;
          return (
            <g key={i} transform={`translate(12, ${32 + i * 20})`}>
              <circle cx="4" cy="0" r="3" fill={allowed ? "var(--accent)" : "var(--text-faint)"} />
              <text x="14" y="3" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-mute)">
                POST /api/{i + 1}
              </text>
              <text
                x="86"
                y="3"
                fontFamily="var(--font-mono)"
                fontSize="7"
                fill={allowed ? "var(--accent)" : "var(--text-faint)"}
              >
                {allowed ? "200" : "429"}
              </text>
            </g>
          );
        })}
      </g>

      {/* Arrow to gateway */}
      <line
        x1="142"
        y1="130"
        x2="176"
        y2="130"
        stroke="var(--accent)"
        strokeWidth="1.5"
        markerEnd="url(#rl-arrow)"
      />

      {/* gRPC gateway with token bucket */}
      <g transform="translate(180, 60)">
        <rect width="150" height="140" rx="8" fill="var(--bg-card)" stroke="var(--accent)" strokeOpacity="0.5" />
        <text x="12" y="18" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)">gRPC GATEWAY (Go)</text>
        <text x="12" y="36" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-mute)">token bucket</text>

        {/* Bucket bar */}
        <rect x="12" y="46" width="126" height="10" rx="3" fill="var(--bg-elev)" stroke="var(--border)" />
        <rect
          x="12"
          y="46"
          width={126 - (tick % 6) * 18}
          height="10"
          rx="3"
          fill="var(--accent)"
          opacity="0.8"
        />

        <text x="12" y="76" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-mute)">consistent hash</text>
        {nodes.map((i) => (
          <g key={i} transform={`translate(${12 + i * 42}, 86)`}>
            <rect
              width="34"
              height="20"
              rx="4"
              fill={active === i ? "var(--accent)" : "var(--bg-elev)"}
              stroke={active === i ? "var(--accent)" : "var(--border)"}
            />
            <text
              x="17"
              y="14"
              fontFamily="var(--font-mono)"
              fontSize="7"
              fill={active === i ? "var(--accent-text)" : "var(--text-mute)"}
              textAnchor="middle"
            >
              n{i}
            </text>
          </g>
        ))}
        <text x="12" y="122" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-faint)">
          LRU cache · 60% hit
        </text>
      </g>

      {/* Arrow to redis cluster */}
      <line
        x1="332"
        y1="130"
        x2="366"
        y2="130"
        stroke="var(--accent)"
        strokeWidth="1.5"
        markerEnd="url(#rl-arrow)"
      />

      {/* Redis cluster */}
      <g transform="translate(370, 60)">
        <rect width="210" height="140" rx="8" fill="var(--bg-card)" stroke="var(--border)" />
        <text x="12" y="18" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)">REDIS CLUSTER · 3 nodes</text>
        {nodes.map((i) => {
          const on = active === i;
          return (
            <g key={i} transform={`translate(${12 + i * 66}, 32)`}>
              <rect
                width="58"
                height="72"
                rx="6"
                fill={on ? "var(--accent-faint)" : "var(--bg-elev)"}
                stroke={on ? "var(--accent)" : "var(--border)"}
              />
              <circle cx="10" cy="12" r="3" fill={on ? "var(--accent)" : "var(--text-faint)"}>
                {on && <animate attributeName="opacity" values="1;0.3;1" dur="0.9s" repeatCount="indefinite" />}
              </circle>
              <text x="18" y="15" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-mute)">
                node-{i}
              </text>
              <text x="8" y="34" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-faint)">
                sliding
              </text>
              <text x="8" y="46" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-faint)">
                window
              </text>
              <text x="8" y="62" fontFamily="var(--font-mono)" fontSize="7" fill={on ? "var(--accent)" : "var(--text-faint)"}>
                LUA &lt;1ms
              </text>
            </g>
          );
        })}
        <text x="12" y="122" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-faint)">
          atomic ops · 500 goroutines · no races
        </text>
      </g>

      {/* Bottom metric strip */}
      <g transform="translate(20, 216)">
        <rect width="560" height="30" rx="6" fill="var(--bg-elev)" stroke="var(--border)" />
        {[
          { k: "RPS", v: "25K" },
          { k: "p99", v: "6.8ms" },
          { k: "hot-key cache", v: "60% fewer trips" },
          { k: "fallback", v: "graceful" },
        ].map((m, i) => (
          <g key={i} transform={`translate(${14 + i * 138}, 19)`}>
            <text fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-faint)">
              {m.k}:
            </text>
            <text x="60" fontFamily="var(--font-mono)" fontSize="9" fill="var(--accent)">
              {m.v}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
