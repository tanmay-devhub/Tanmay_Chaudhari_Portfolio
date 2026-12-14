import Reveal from "./Reveal";
import { IconExternalLink } from "./Icons";

const RESEARCH = [
  {
    title: "Fault-Tolerant and Secure Agentic AI Workflows in Distributed Cloud Systems",
    period: "Jan 2026 – Apr 2026",
    description:
      "Engineered a checkpointed multi-agent testbed with idempotent retries and capability-scoped controls, measuring recovery latency through fault injection across distributed cloud workflows.",
    paper:
      "Reliable and Secure Tool-Using AI Agents through Stateful Orchestration and Failure Recovery",
    tags: ["Multi-Agent Systems", "Fault Tolerance", "Checkpointing", "Tool-Using Agents", "Distributed Systems"],
    highlight: "2026",
    highlightLabel: "active research",
  },
  {
    title: "Early Detection of Parkinson's Disease using 3D MRI Images",
    period: "Feb 2023 – May 2023",
    description:
      "Trained a 3D CNN on PPMI MRI using subject-level splits and multi-GPU execution to prevent patient leakage, cutting runtime 90% and achieving 92% accuracy on early-stage classification.",
    paper:
      "Enhancing Parkinson's Disease Diagnosis through Deep Learning-Based Classification of 3D MRI Images",
    tags: ["PyTorch", "3D CNN", "PPMI Dataset", "Multi-GPU", "Subject-Level Splits", "Medical Imaging"],
    highlight: "92%",
    highlightLabel: "classification accuracy",
  },
];

export default function Research() {
  return (
    <section id="research" aria-labelledby="research-heading">
      <div className="container">
        <div className="sec-head">
          <span className="sec-num" aria-hidden="true">05</span>
          <div className="sec-head-text">
            <div className="section-marker"><Reveal text="Research" /></div>
            <h2 id="research-heading" className="section-title"><Reveal text="Research." /></h2>
            <p className="section-sub">
              Applied research on reliable agentic AI systems and deep learning for medical imaging.
            </p>
          </div>
        </div>

        <div className="research-grid">
          {RESEARCH.map((r) => (
            <article key={r.title} className="research-card">
              <div className="research-top">
                <span className="research-period">{r.period}</span>
                <div>
                  <span className="research-highlight"><Reveal text={r.highlight} /></span>
                  <span className="research-highlight-label">{r.highlightLabel}</span>
                </div>
              </div>
              <h3 className="research-title"><Reveal text={r.title} /></h3>
              <p className="research-desc">{r.description}</p>
              <div className="research-paper">
                <IconExternalLink />
                &nbsp;&nbsp;{r.paper}
              </div>
              <div className="tag-row" role="list" aria-label="Research tags">
                {r.tags.map((t) => (
                  <span className="tag" key={t} role="listitem">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
