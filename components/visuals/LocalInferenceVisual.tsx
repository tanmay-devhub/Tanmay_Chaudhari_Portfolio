"use client";
import { useState, useEffect } from "react";

export default function LocalInferenceVisual() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setStage((v) => (v + 1) % 4), 1200);
    return () => clearInterval(t);
  }, []);

  return (
    <svg viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="li-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--grid)" strokeWidth="1" />
        </pattern>
        <linearGradient id="li-glow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="600" height="260" fill="url(#li-grid)" />

      <text x="20" y="26" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent)">
        LOCAL MULTIMODAL INFERENCE · 143+ HF FAMILIES · &lt;2s SWAP
      </text>

      {/* Electron UI */}
      <g transform="translate(20, 50)">
        <rect width="170" height="150" rx="10" fill="var(--bg-card)" stroke="var(--border-strong)" />
        {/* window chrome */}
        <circle cx="14" cy="14" r="3" fill="var(--text-faint)" />
        <circle cx="24" cy="14" r="3" fill="var(--text-faint)" />
        <circle cx="34" cy="14" r="3" fill="var(--text-faint)" />
        <text x="90" y="17" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-mute)" textAnchor="middle">
          Electron / React
        </text>
        {/* model picker */}
        <rect x="12" y="30" width="146" height="20" rx="4" fill="var(--bg-elev)" stroke="var(--border)" />
        <text x="20" y="43" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text)">
          llama-3.2-vision ▾
        </text>
        {/* chat bubbles */}
        <rect x="12" y="60" width="120" height="18" rx="6" fill="var(--bg-elev)" />
        <text x="20" y="72" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-mute)">
          describe this image
        </text>
        <rect x="38" y="84" width="120" height="26" rx="6" fill="var(--accent-faint)" stroke="var(--accent)" strokeOpacity="0.4" />
        <text x="46" y="96" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text)">
          a sunset over
        </text>
        <text x="46" y="106" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text)">
          mountains, with...
        </text>
        {/* privacy badge */}
        <rect x="12" y="120" width="66" height="18" rx="9" fill="var(--bg-elev)" stroke="var(--accent)" strokeOpacity="0.5" />
        <text x="45" y="132" fontFamily="var(--font-mono)" fontSize="7" fill="var(--accent)" textAnchor="middle">
          🔒 local
        </text>
      </g>

      {/* IPC pipe */}
      <g>
        <line x1="192" y1="120" x2="238" y2="120" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="192" y1="120" x2="238" y2="120" stroke="url(#li-glow)" strokeWidth="2" strokeDasharray="8 40">
          <animate attributeName="stroke-dashoffset" from="0" to="-48" dur="1.2s" repeatCount="indefinite" />
        </line>
        <text
          x="215"
          y="112"
          fontFamily="var(--font-mono)"
          fontSize="7"
          fill="var(--text-faint)"
          textAnchor="middle"
        >
          NDJSON IPC
        </text>
      </g>

      {/* Python runtime with warm model cache */}
      <g transform="translate(240, 50)">
        <rect width="170" height="150" rx="10" fill="var(--bg-card)" stroke="var(--accent)" strokeOpacity="0.5" />
        <text x="12" y="18" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)">PYTHON RUNTIME</text>
        <text x="12" y="32" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-faint)">
          isolated envs · warm cache
        </text>
        {[
          { name: "llama-3.2-vision", warm: true },
          { name: "qwen2.5-vl", warm: stage >= 1 },
          { name: "whisper-large", warm: stage >= 2 },
          { name: "phi-3.5-mini", warm: stage >= 3 },
        ].map((m, i) => (
          <g key={m.name} transform={`translate(12, ${44 + i * 22})`}>
            <rect
              width="146"
              height="18"
              rx="4"
              fill={m.warm ? "var(--accent-faint)" : "var(--bg-elev)"}
              stroke={m.warm ? "var(--accent)" : "var(--border)"}
              strokeOpacity={m.warm ? 0.5 : 1}
            />
            <circle cx="10" cy="9" r="3" fill={m.warm ? "var(--accent)" : "var(--text-faint)"}>
              {m.warm && stage === i && (
                <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" />
              )}
            </circle>
            <text x="20" y="12" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text)">
              {m.name}
            </text>
            <text
              x="138"
              y="12"
              fontFamily="var(--font-mono)"
              fontSize="7"
              fill={m.warm ? "var(--accent)" : "var(--text-faint)"}
              textAnchor="end"
            >
              {m.warm ? "warm" : "cold"}
            </text>
          </g>
        ))}
        <text x="12" y="140" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-faint)">
          swap: &lt;2s
        </text>
      </g>

      {/* API surface */}
      <g transform="translate(420, 50)">
        <rect width="160" height="150" rx="10" fill="var(--bg-card)" stroke="var(--border)" />
        <text x="12" y="18" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)">API SURFACE</text>
        {[
          "POST /v1/chat/completions",
          "POST /v1/embeddings",
          "POST /v1/audio/transcriptions",
          "POST /v1/images/generations",
          "GET  /v1/models",
        ].map((ep, i) => (
          <g key={ep} transform={`translate(12, ${34 + i * 16})`}>
            <text fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-mute)">
              {ep}
            </text>
          </g>
        ))}
        <rect x="12" y="116" width="136" height="24" rx="4" fill="var(--bg-elev)" stroke="var(--accent)" strokeOpacity="0.4" />
        <text x="20" y="130" fontFamily="var(--font-mono)" fontSize="7" fill="var(--accent)">
          MCP server · agent-ready
        </text>
      </g>

      {/* bottom badge */}
      <g transform="translate(20, 216)">
        <rect width="560" height="30" rx="6" fill="var(--bg-elev)" stroke="var(--border)" />
        {[
          { k: "families", v: "143+" },
          { k: "swap", v: "<2s" },
          { k: "endpoints", v: "10+" },
          { k: "OpenAI-compat", v: "✓" },
        ].map((m, i) => (
          <g key={i} transform={`translate(${14 + i * 138}, 19)`}>
            <text fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-faint)">
              {m.k}:
            </text>
            <text x="72" fontFamily="var(--font-mono)" fontSize="9" fill="var(--accent)">
              {m.v}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
