"use client";
import { useState, useEffect } from "react";

export default function VisionRAGVisual() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setStep((v) => (v + 1) % 5), 1600);
    return () => clearInterval(t);
  }, []);

  return (
    <svg viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="vr-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--grid)" strokeWidth="1" />
        </pattern>
        <marker id="vr-arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="var(--accent)" />
        </marker>
      </defs>
      <rect width="600" height="260" fill="url(#vr-grid)" />

      {/* Image input */}
      <g transform="translate(16, 70)">
        <rect width="100" height="80" rx="8" fill="var(--bg-card)" stroke={step === 0 ? "var(--accent)" : "var(--border)"} strokeWidth={step === 0 ? 1.5 : 1} />
        <rect x="12" y="12" width="76" height="40" rx="4" fill="var(--bg-elev)" stroke="var(--border)" />
        <circle cx="32" cy="28" r="6" fill="var(--accent-faint)" stroke="var(--accent)" strokeOpacity="0.5" />
        <path d="M24 44 l12 -10 l8 6 l10 -8 l14 12" fill="none" stroke="var(--accent)" strokeWidth="1.2" strokeOpacity="0.6" />
        <text x="12" y="68" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-faint)">IMAGE INPUT</text>
      </g>

      {/* Question */}
      <g transform="translate(16, 168)">
        <rect width="100" height="30" rx="6" fill="var(--bg-card)" stroke="var(--border)" />
        <text x="10" y="13" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-faint)">QUERY</text>
        <text x="10" y="24" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text)">What&apos;s here?</text>
      </g>

      {/* Arrow → Vision model */}
      <line x1="116" y1="130" x2="148" y2="130" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#vr-arrow)" />

      {/* Vision model */}
      <g transform="translate(152, 88)">
        <rect width="110" height="84" rx="8" fill="var(--bg-card)" stroke={step === 1 ? "var(--accent)" : "var(--border)"} strokeWidth={step === 1 ? 1.5 : 1} />
        <text x="10" y="16" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)">VISION MODEL</text>
        <rect x="10" y="26" width="90" height="14" rx="3" fill="var(--bg-elev)" stroke="var(--border)" />
        <text x="16" y="36" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-mute)">encode image</text>
        <rect x="10" y="46" width="90" height="14" rx="3" fill="var(--bg-elev)" stroke="var(--border)" />
        <text x="16" y="56" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-mute)">extract features</text>
        <rect x="10" y="66" width="90" height="14" rx="3" fill={step >= 1 ? "var(--accent-faint)" : "var(--bg-elev)"} stroke="var(--border)" />
        <text x="16" y="76" fontFamily="var(--font-mono)" fontSize="7" fill={step >= 1 ? "var(--accent)" : "var(--text-mute)"}>embeddings ✓</text>
      </g>

      {/* Arrow → ChromaDB */}
      <line x1="262" y1="130" x2="294" y2="130" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#vr-arrow)" />

      {/* ChromaDB */}
      <g transform="translate(298, 88)">
        <rect width="110" height="84" rx="8" fill="var(--bg-card)" stroke={step === 2 ? "var(--accent)" : "var(--border)"} strokeWidth={step === 2 ? 1.5 : 1} />
        <text x="10" y="16" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)">CHROMADB</text>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(10, ${26 + i * 14})`}>
            <rect width="90" height="11" rx="2" fill={step >= 2 && i < 2 ? "var(--accent-faint)" : "var(--bg-elev)"} stroke="var(--border)" />
            <text x="6" y="8" fontFamily="var(--font-mono)" fontSize="6" fill="var(--text-faint)">
              vec_{i} [{(0.82 - i * 0.15).toFixed(2)}]
            </text>
          </g>
        ))}
        <text x="10" y="78" fontFamily="var(--font-mono)" fontSize="7" fill="var(--text-faint)">semantic search</text>
      </g>

      {/* Arrow → Reranker + Response */}
      <line x1="408" y1="130" x2="440" y2="130" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#vr-arrow)" />

      {/* Cross-encoder reranker */}
      <g transform="translate(444, 75)">
        <rect width="140" height="40" rx="7" fill="var(--bg-card)" stroke={step === 3 ? "var(--accent)" : "var(--border)"} strokeWidth={step === 3 ? 1.5 : 1} />
        <text x="10" y="14" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)">CROSS-ENCODER</text>
        <text x="10" y="30" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text-mute)">rerank top-k results</text>
      </g>

      {/* LLM response */}
      <g transform="translate(444, 135)">
        <rect width="140" height="56" rx="7" fill={step === 4 ? "var(--accent-faint)" : "var(--bg-elev)"} stroke={step === 4 ? "var(--accent)" : "var(--border)"} strokeOpacity={step === 4 ? 0.8 : 1} />
        <text x="10" y="14" fontFamily="var(--font-mono)" fontSize="8" fill="var(--accent)">LLM RESPONSE</text>
        <text x="10" y="30" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text)">The image shows</text>
        <text x="10" y="44" fontFamily="var(--font-mono)" fontSize="8" fill="var(--text)">a diagram of...</text>
        <rect x="116" y="36" width="2" height="10" fill="var(--accent)">
          <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
        </rect>
      </g>

      {/* Pipeline label */}
      <g transform="translate(152, 215)">
        <text fontFamily="var(--font-mono)" fontSize="9" fill="var(--text-faint)">
          image → embed → search → rerank → answer
        </text>
      </g>
    </svg>
  );
}
