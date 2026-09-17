const FOCUS = [
  "Distributed systems & high-throughput services",
  "LLM training & inference infrastructure (FSDP, vLLM, CUDA)",
  "Agentic AI & LLM application engineering",
  "Multimodal & graph-based RAG systems",
  "Backend & distributed API design (Go, gRPC, Redis)",
  "Cloud-native infrastructure (AWS, K8s, Docker)",
  "Full-stack product development",
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-marker">// 01 · about</div>
        <h2 id="about-heading" className="section-title">
          Building at the intersection of<br />
          AI, infra, and product.
        </h2>
        <p className="section-sub">A short story about what I work on and what I care about.</p>
        <div className="about-grid">
          <div className="about-prose">
            <p>
              I&apos;m a builder at heart. I gravitate toward problems that sit at the intersection of{" "}
              <strong>AI systems</strong>, <strong>backend infrastructure</strong>, and{" "}
              <strong>product engineering</strong>. The deeper the stack, the more interested I am.
            </p>
            <p>
              My recent work spans <strong>distributed systems</strong>, like a Go + gRPC rate limiter sustaining 25K RPS
              at 6.8ms p99 across a 3-node Redis cluster; <strong>LLM training infrastructure</strong>, scaling
              Llama-3.2-3B to 4 GPUs at 85% efficiency with PyTorch FSDP; and a{" "}
              <strong>local multimodal inference platform</strong> exposing 143+ HuggingFace model families through an
              OpenAI-compatible API and MCP server. Alongside that, I&apos;ve built{" "}
              <strong>LLM-driven data tooling</strong> (OptimusDB, up to 47.4× TPC-H speedup),{" "}
              <strong>autonomous agentic AI</strong> (Prometheus), <strong>multimodal RAG</strong> with vision models
              and graph knowledge stores, and a <strong>distributed browser isolation platform</strong> on Go and
              Kubernetes. I care about reliability, observability, and code that holds up in production.
            </p>
            <p>
              MS Computer Science at CSUF (May &apos;26), concentrating in Intelligent Data Infrastructure &amp; Systems Optimization.
              Coursework in Advanced Algorithms, Web Back-End Engineering, and Software Architecture. Current research is on
              reliable and secure tool-using AI agents through stateful orchestration and failure recovery. I ship side
              projects, dig into systems design, and stay current with the fast-moving AI tooling landscape.
            </p>
          </div>
          <div className="about-card">
            <h4>// focus areas</h4>
            <ul className="focus-list" aria-label="Focus areas">
              {FOCUS.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
