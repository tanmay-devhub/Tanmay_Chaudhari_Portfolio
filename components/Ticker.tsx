import { IconSpark } from "./Icons";

const ITEMS = [
  "Distributed Systems",
  "LLM Training & Inference",
  "Backend Engineering",
  "AI / Agentic Systems",
  "Cloud Infrastructure",
  "Full-Stack Product Development",
];

const doubled = [...ITEMS, ...ITEMS];

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {doubled.map((t, i) => (
          <span className="ticker-item" key={i}>
            <span className="star">
              <IconSpark />
            </span>
            <span>{t}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
