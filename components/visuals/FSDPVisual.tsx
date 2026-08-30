"use client";
import { useState, useEffect } from "react";

export default function FSDPVisual() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setStep((v) => (v + 1) % 4), 900);
    return () => clearInterval(t);
  }, []);

  const gpus = [0, 1, 2, 3];

  return (
    <svg viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="fsdp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--grid)" strokeWidth="1" />
        </pattern>
        <linearGradient id="fsdp-ring" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="600" height="260" fill="url(#fsdp-grid)" />

      <text x="20" y="26" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent)">
        FSDP TRAINING · LLAMA-3.2-3B · 4×GPU · 85% EFFICIENCY
      </text>

      {/* 4 GPU cards */}
      {gpus.map((i) => {
        const x = 20 + i * 140;
        const activeShard = step === i;
        return (
          <g key={i} transform={`translate(${x}, 50)`}>
            <rect
              width="128"
              height="128"
              rx="10"
              fill="var(--bg-card)"
              stroke={activeShard ? "var(--accent)" : "var(--border)"}
              strokeWidth={activeShard ? 1.5 : 1}
            />
            <text x="12" y="18" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)">
              GPU {i}
            </text>
            <text x="120" y="18" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-faint)" textAnchor="end">
              A100
            </text>

            {/* Shard bar showing 1/4 of params */}
            <text x="12" y="34" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-mute)">
              param shard
            </text>
            <rect x="12" y="38" width="104" height="8" rx="2" fill="var(--bg-elev)" stroke="var(--border)" />
            <rect x="12" y="38" width="26" height="8" rx="2" fill="var(--accent)" opacity="0.85" />

            {/* activation checkpoints */}
            <text x="12" y="58" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-mute)">
              activation ckpt
            </text>
            {[0, 1, 2, 3, 4, 5].map((c) => (
              <rect
                key={c}
                x={12 + c * 16}
                y="62"
                width="12"
                height="8"
                rx="1"
                fill={(step + c) % 3 === 0 ? "var(--accent)" : "var(--bg-elev)"}
                stroke="var(--border)"
                opacity="0.85"
              />
            ))}

            {/* memory bar */}
            <text x="12" y="88" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-mute)">
              peak mem
            </text>
            <rect x="12" y="92" width="104" height="8" rx="2" fill="var(--bg-elev)" stroke="var(--border)" />
            <rect x="12" y="92" width="60" height="8" rx="2" fill="var(--accent)" opacity="0.7" />
            <text x="118" y="99" fontFamily="var(--font-mono)" fontSize="7" fill="var(--accent)" textAnchor="end">
              −40%
            </text>

            {/* bf16 tag */}
            <rect x="12" y="108" width="30" height="14" rx="3" fill="var(--bg-elev)" stroke="var(--border)" />
            <text x="27" y="118" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-mute)" textAnchor="middle">
              bf16
            </text>
            <rect x="46" y="108" width="46" height="14" rx="3" fill="var(--bg-elev)" stroke="var(--border)" />
            <text x="69" y="118" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-mute)" textAnchor="middle">
              offload
            </text>
          </g>
        );
      })}

      {/* All-reduce ring */}
      <g transform="translate(300, 210)">
        <ellipse cx="0" cy="0" rx="270" ry="14" fill="none" stroke="var(--border)" strokeWidth="1" />
        <ellipse cx="0" cy="0" rx="270" ry="14" fill="none" stroke="url(#fsdp-ring)" strokeWidth="2" strokeDasharray="30 500">
          <animate attributeName="stroke-dashoffset" from="0" to="-530" dur="1.6s" repeatCount="indefinite" />
        </ellipse>
        <text x="0" y="4" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)" textAnchor="middle">
          NCCL all-reduce · 30% of step
        </text>
      </g>

      {/* metric strip */}
      <g transform="translate(20, 232)">
        <text fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-faint)">
          FSDP full-shard · gradient ckpt · activation offload · 85% scaling efficiency vs 1-GPU baseline
        </text>
      </g>
    </svg>
  );
}
